import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { spawn } from 'child_process';
import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);

interface ExportJob {
  id: string;
  dir: string;
  fps: number;
  width: number;
  height: number;
  hasAudio: boolean;
  createdAt: number;
  totalFrames?: number;
}

const exportJobs = new Map<string, ExportJob>();

// Periodic cleanup of stale temp export directories (> 30 min)
setInterval(() => {
  const now = Date.now();
  for (const [id, job] of exportJobs.entries()) {
    if (now - job.createdAt > 30 * 60 * 1000) {
      fs.rmSync(job.dir, { recursive: true, force: true });
      exportJobs.delete(id);
    }
  }
}, 5 * 60 * 1000);

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'Chave GEMINI_API_KEY não configurada. Configure sua chave no painel Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '5mb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // =========================================================================
  // YOUTUBE KIDS SEO GENERATOR (Gemini API)
  // =========================================================================
  app.post('/api/seo/generate', async (req, res) => {
    try {
      const {
        catCount,
        animalMode = 'cats',
        catNames,
        catColors,
        scenarioLabel,
        animationLabel,
        overlayMode,
        durationSec,
        targetLanguage = 'pt-BR',
        channelFocus = 'entretenimento educativo e musical infantil',
      } = req.body ?? {};

      const ai = getGeminiClient();

      const langLabel =
        targetLanguage === 'en'
          ? 'Inglês (US/Global Kids)'
          : targetLanguage === 'es'
            ? 'Espanhol (Latinoamérica/España Kids)'
            : 'Português do Brasil (YouTube Kids BR)';

      const overlayDesc =
        overlayMode === 'counting'
          ? 'com contagem educativa de números na tela'
          : overlayMode === 'colors'
            ? 'ensinando o nome das cores de cada bichinho'
            : overlayMode === 'names'
              ? 'mostrando o nome fofo de cada bichinho'
              : 'foco puramente visual e musical';

      const animalDesc =
        animalMode === 'dogs'
          ? 'cachorrinhos de papel (Corgi, Pug, Husky, Dálmata e Caramelo)'
          : animalMode === 'mixed'
            ? 'gatinhos e cachorrinhos de papel misturados'
            : 'gatinhos de papel animados';

      const prompt = `Você é um especialista em crescimento de canais infantis e algoritmo do YouTube Kids (COPPA compliant, seguro para crianças, alto CTR para pais e crianças).
Gere um pacote completo de SEO e ideias de Thumbnail para um vídeo infantil gerado com as seguintes características exatas:
- Idioma do SEO: ${langLabel}
- Quantidade e tipo de bichinhos no vídeo: ${catCount} ${animalDesc}
- Nomes dos bichinhos: ${Array.isArray(catNames) ? catNames.join(', ') : 'Toby, Paçoca, Thor'}
- Cores principais presentes: ${Array.isArray(catColors) ? catColors.join(', ') : 'Laranja, Bege, Cinza'}
- Cenário do vídeo: ${scenarioLabel}
- Estilo de animação: ${animationLabel}
- Modo educativo: ${overlayDesc}
- Duração do vídeo: ${durationSec} segundos
- Foco do canal: ${channelFocus}

Requisitos importantes:
1. Crie 3 opções de Título altamente atrativas e seguras para YouTube Kids (entre 45 e 75 caracteres, usando palavras de curiosidade, diversão, cores/números se aplicável, sem clickbait enganoso).
2. Crie uma Descrição otimizada para YouTube Kids com resumo acolhedor para pais e crianças, palavras-chave naturais, convite para curtir e se inscrever, e capítulos curtos baseados na duração de ${durationSec}s.
3. Gere 18 Tags de cauda curta e longa relevantes para busca no YouTube Kids.
4. Gere 5 Hashtags populares e seguras.
5. Gere 3 ideias de texto curto para Thumbnail (2 a 4 palavras em CAIXA ALTA que geram clique imediato, ex: "10 GATINHOS FOFOS!"), com uma badge curta (ex: "NOVO!", "CORES", "CONTAR"), uma cor hex vibrante para a badge, e uma dica visual.
6. Gere 4 dicas práticas para aumentar o alcance e retenção deste vídeo no YouTube Kids.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              titles: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    text: { type: Type.STRING },
                    angle: { type: Type.STRING },
                    reason: { type: Type.STRING },
                  },
                  required: ['text', 'angle', 'reason'],
                },
              },
              description: { type: Type.STRING },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              hashtags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              thumbnailHooks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    headline: { type: Type.STRING },
                    badge: { type: Type.STRING },
                    accentColor: { type: Type.STRING },
                    tip: { type: Type.STRING },
                  },
                  required: ['headline', 'badge', 'accentColor', 'tip'],
                },
              },
              engagementTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: [
              'titles',
              'description',
              'tags',
              'hashtags',
              'thumbnailHooks',
              'engagementTips',
            ],
          },
        },
      });

      const raw = (response.text ?? '{}').trim();
      const parsed = JSON.parse(raw);
      res.json(parsed);
    } catch (err) {
      console.error('SEO generation error:', err);
      const message =
        err instanceof Error ? err.message : 'Erro inesperado ao gerar SEO com Gemini.';
      res.status(500).json({ error: message });
    }
  });

  // =========================================================================
  // 1920x1080 MP4 EXPORT PIPELINE (FFmpeg H.264 + AAC)
  // =========================================================================
  app.post('/api/export/start', (req, res) => {
    try {
      const { fps = 30, width = 1920, height = 1080, totalFrames = 450, hasAudio = true } =
        req.body ?? {};
      const jobId = crypto.randomUUID();
      const dir = path.join(os.tmpdir(), `wobble-mp4-${jobId}`);
      fs.mkdirSync(dir, { recursive: true });

      exportJobs.set(jobId, {
        id: jobId,
        dir,
        fps: Number(fps),
        width: Number(width),
        height: Number(height),
        hasAudio: Boolean(hasAudio),
        createdAt: Date.now(),
        totalFrames: Number(totalFrames),
      });

      res.json({ jobId });
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Erro ao criar job de exportação.',
      });
    }
  });

  app.post('/api/export/cancel/:jobId', (req, res) => {
    const job = exportJobs.get(req.params.jobId);
    if (job) {
      fs.rmSync(job.dir, { recursive: true, force: true });
      exportJobs.delete(job.id);
    }
    res.json({ ok: true });
  });

  app.post(
    '/api/export/audio/:jobId',
    express.raw({ type: 'application/octet-stream', limit: '80mb' }),
    (req, res) => {
      const job = exportJobs.get(req.params.jobId);
      if (!job) {
        res.status(404).json({ error: 'Job de exportação não encontrado.' });
        return;
      }
      try {
        const wavPath = path.join(job.dir, 'audio.wav');
        fs.writeFileSync(wavPath, req.body as Buffer);
        res.json({ ok: true });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Erro ao gravar áudio.',
        });
      }
    }
  );

  app.post(
    '/api/export/frames/:jobId',
    express.raw({ type: 'application/octet-stream', limit: '80mb' }),
    (req, res) => {
      const job = exportJobs.get(req.params.jobId);
      if (!job) {
        res.status(404).json({ error: 'Job de exportação não encontrado.' });
        return;
      }
      try {
        const startIdx = Number(req.query.start ?? 0);
        const buf = req.body as Buffer;
        if (!Buffer.isBuffer(buf) || buf.length < 4) {
          res.status(400).json({ error: 'Payload de quadros inválido.' });
          return;
        }

        const count = buf.readUInt32LE(0);
        let offset = 4;
        for (let i = 0; i < count; i++) {
          const len = buf.readUInt32LE(offset);
          offset += 4;
          const frameSlice = buf.subarray(offset, offset + len);
          offset += len;
          const frameNum = String(startIdx + i).padStart(6, '0');
          fs.writeFileSync(path.join(job.dir, `frame_${frameNum}.jpg`), frameSlice);
        }

        res.json({ ok: true, count });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Erro ao salvar quadros.',
        });
      }
    }
  );

  app.post('/api/export/finish/:jobId', (req, res) => {
    req.setTimeout(0);
    res.setTimeout(0);

    const job = exportJobs.get(req.params.jobId);
    if (!job) {
      res.status(404).json({ error: 'Job de exportação não encontrado.' });
      return;
    }

    const inputPattern = path.join(job.dir, 'frame_%06d.jpg');
    const wavPath = path.join(job.dir, 'audio.wav');
    const outputMp4 = path.join(job.dir, 'wobble_cats_1080p.mp4');
    const hasAudioFile = job.hasAudio && fs.existsSync(wavPath);
    const preset = (job.totalFrames ?? 0) > 1500 ? 'ultrafast' : 'veryfast';

    const args: string[] = [
      '-y',
      '-framerate',
      String(job.fps),
      '-start_number',
      '0',
      '-i',
      inputPattern,
    ];

    if (hasAudioFile) {
      args.push('-i', wavPath);
    }

    args.push(
      '-vf',
      `scale=${job.width}:${job.height}`,
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-preset',
      preset,
      '-crf',
      '21'
    );

    if (hasAudioFile) {
      args.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
    }

    args.push('-movflags', '+faststart', outputMp4);

    const ff = spawn('ffmpeg', args);
    let stderr = '';
    ff.stderr.on('data', (chunk) => {
      stderr += String(chunk);
    });

    ff.on('close', (code) => {
      if (code !== 0 || !fs.existsSync(outputMp4)) {
        console.error('FFmpeg failed:', stderr);
        fs.rmSync(job.dir, { recursive: true, force: true });
        exportJobs.delete(job.id);
        res.status(500).json({ error: 'FFmpeg falhou ao gerar o vídeo MP4.' });
        return;
      }

      res.setHeader('Content-Type', 'video/mp4');
      res.setHeader('Content-Disposition', 'attachment; filename="wobble-cats-1920x1080.mp4"');
      const stream = fs.createReadStream(outputMp4);
      stream.pipe(res);
      stream.on('close', () => {
        fs.rmSync(job.dir, { recursive: true, force: true });
        exportJobs.delete(job.id);
      });
    });
  });

  // =========================================================================
  // VITE DEV MIDDLEWARE OR STATIC PROD SERVING
  // =========================================================================
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Wobble Cats Kids Studio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
