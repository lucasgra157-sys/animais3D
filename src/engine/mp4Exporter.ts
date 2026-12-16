import { VideoConfig } from '../types/studio';
import { renderSoundtrackWav } from './audioSynth';
import { renderVideoFrame } from './canvasRenderer';

export interface ExportProgress {
  phase: 'audio' | 'frames' | 'encoding' | 'done';
  currentFrame: number;
  totalFrames: number;
  percent: number;
  message: string;
}

const WIDTH = 1920;
const HEIGHT = 1080;

function canvasToJpegBytes(canvas: HTMLCanvasElement, quality = 0.9): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          reject(new Error('Falha ao gerar frame da imagem.'));
          return;
        }
        const buf = await blob.arrayBuffer();
        resolve(new Uint8Array(buf));
      },
      'image/jpeg',
      quality
    );
  });
}

function packFrameBatch(frames: Uint8Array[]): ArrayBuffer {
  let totalBytes = 4;
  for (const f of frames) {
    totalBytes += 4 + f.byteLength;
  }
  const out = new Uint8Array(totalBytes);
  const view = new DataView(out.buffer);
  view.setUint32(0, frames.length, true);
  let offset = 4;
  for (const f of frames) {
    view.setUint32(offset, f.byteLength, true);
    offset += 4;
    out.set(f, offset);
    offset += f.byteLength;
  }
  return out.buffer;
}

export async function exportVideoMp4(
  config: VideoConfig,
  onProgress: (p: ExportProgress) => void,
  signal?: AbortSignal
): Promise<Blob> {
  // Use 24fps for >= 60s (up to 3 min) to keep 1920x1080 exports fast & smooth; 30fps for shorter clips
  const fps = config.durationSec >= 60 ? 24 : 30;
  const jpegQuality = config.durationSec >= 90 ? 0.88 : 0.92;
  const batchSize = config.durationSec >= 90 ? 24 : 15;
  const totalFrames = Math.round(config.durationSec * fps);

  const checkAbort = async (jobId?: string) => {
    if (signal?.aborted) {
      if (jobId) {
        await fetch(`/api/export/cancel/${jobId}`, { method: 'POST' }).catch(() => undefined);
      }
      throw new DOMException('Exportação cancelada pelo usuário.', 'AbortError');
    }
  };

  await checkAbort();

  // 1. Synthesize kids soundtrack WAV
  onProgress({
    phase: 'audio',
    currentFrame: 0,
    totalFrames,
    percent: 4,
    message: `Sintetizando trilha infantil (${config.durationSec}s)...`,
  });

  const wavBlob = await renderSoundtrackWav(config);
  await checkAbort();

  // 2. Start server ffmpeg export job
  const startRes = await fetch('/api/export/start', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      fps,
      width: WIDTH,
      height: HEIGHT,
      totalFrames,
      hasAudio: config.musicStyle !== 'none',
    }),
  });

  if (!startRes.ok) {
    const errText = await startRes.text();
    throw new Error(`Erro ao iniciar exportação: ${errText}`);
  }

  const { jobId } = (await startRes.json()) as { jobId: string };

  try {
    // Upload WAV audio if enabled
    if (config.musicStyle !== 'none') {
      const audioRes = await fetch(`/api/export/audio/${jobId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/octet-stream' },
        signal,
        body: await wavBlob.arrayBuffer(),
      });
      if (!audioRes.ok) {
        throw new Error('Falha ao enviar áudio para codificação MP4.');
      }
    }

    // 3. Render 1920x1080 frames deterministically & upload in batches
    const canvas = document.createElement('canvas');
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D indisponível neste navegador.');

    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    let batch: Uint8Array[] = [];
    let batchStartIndex = 0;

    for (let frameIdx = 0; frameIdx < totalFrames; frameIdx++) {
      await checkAbort(jobId);

      const t = frameIdx / fps;
      renderVideoFrame(ctx, config, t, WIDTH, HEIGHT);
      const bytes = await canvasToJpegBytes(canvas, jpegQuality);
      batch.push(bytes);

      if (batch.length >= batchSize || frameIdx === totalFrames - 1) {
        const payload = packFrameBatch(batch);
        const res = await fetch(`/api/export/frames/${jobId}?start=${batchStartIndex}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/octet-stream' },
          signal,
          body: payload,
        });
        if (!res.ok) {
          const msg = await res.text();
          throw new Error(`Erro ao enviar quadros: ${msg}`);
        }
        batchStartIndex = frameIdx + 1;
        batch = [];
      }

      const pct = 8 + Math.round(((frameIdx + 1) / totalFrames) * 76);
      onProgress({
        phase: 'frames',
        currentFrame: frameIdx + 1,
        totalFrames,
        percent: pct,
        message: `Renderizando quadros 1920×1080 (${frameIdx + 1}/${totalFrames})...`,
      });

      if (frameIdx % 4 === 0) {
        await new Promise((r) => setTimeout(r, 0));
      }
    }

    await checkAbort(jobId);

    // 4. Trigger ffmpeg MP4 encode and download blob
    onProgress({
      phase: 'encoding',
      currentFrame: totalFrames,
      totalFrames,
      percent: 88,
      message: 'Codificando vídeo MP4 Full HD (H.264 + AAC)...',
    });

    const finishRes = await fetch(`/api/export/finish/${jobId}`, {
      method: 'POST',
      signal,
    });

    if (!finishRes.ok) {
      const errText = await finishRes.text();
      throw new Error(`Falha na codificação MP4: ${errText}`);
    }

    const mp4Blob = await finishRes.blob();
    onProgress({
      phase: 'done',
      currentFrame: totalFrames,
      totalFrames,
      percent: 100,
      message: 'MP4 1920×1080 pronto!',
    });

    return mp4Blob;
  } catch (err) {
    await fetch(`/api/export/cancel/${jobId}`, { method: 'POST' }).catch(() => undefined);
    throw err;
  }
}
