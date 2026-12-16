import { AnimalPackMode, getMusicBeatSec, MusicStyle, VideoConfig } from '../types/studio';

const SAMPLE_RATE = 44100;

function writeString(view: DataView, offset: number, str: string) {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

export function audioBufferToWavBlob(buffer: AudioBuffer): Blob {
  const numChannels = buffer.numberOfChannels;
  const length = buffer.length * numChannels * 2;
  const arrayBuffer = new ArrayBuffer(44 + length);
  const view = new DataView(arrayBuffer);

  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + length, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, numChannels, true);
  view.setUint32(24, buffer.sampleRate, true);
  view.setUint32(28, buffer.sampleRate * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, 'data');
  view.setUint32(40, length, true);

  const channels: Float32Array[] = [];
  for (let c = 0; c < numChannels; c++) {
    channels.push(buffer.getChannelData(c));
  }

  let offset = 44;
  for (let i = 0; i < buffer.length; i++) {
    for (let c = 0; c < numChannels; c++) {
      const sample = Math.max(-1, Math.min(1, channels[c][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([arrayBuffer], { type: 'audio/wav' });
}

function scheduleNote(
  ctx: BaseAudioContext,
  dest: AudioNode,
  freq: number,
  startTime: number,
  duration: number,
  gainPeak: number,
  type: OscillatorType = 'triangle'
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(gainPeak, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

function scheduleMeow(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(560 * pitchScale, startTime);
  osc.frequency.exponentialRampToValueAtTime(840 * pitchScale, startTime + 0.11);
  osc.frequency.exponentialRampToValueAtTime(490 * pitchScale, startTime + 0.34);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(0.14, startTime + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.36);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + 0.38);
}

function scheduleBark(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  // Playful double puppy "arf-arf!"
  for (const offset of [0, 0.15]) {
    const t0 = startTime + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340 * pitchScale, t0);
    osc.frequency.exponentialRampToValueAtTime(510 * pitchScale, t0 + 0.035);
    osc.frequency.exponentialRampToValueAtTime(220 * pitchScale, t0 + 0.12);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(0.16, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.13);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(t0);
    osc.stop(t0 + 0.14);
  }
}

function scheduleCluck(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  // Playful "pó-pó-pó!" chicken cluck triplet
  for (const offset of [0, 0.11, 0.22]) {
    const t0 = startTime + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(450 * pitchScale, t0);
    osc.frequency.exponentialRampToValueAtTime(740 * pitchScale, t0 + 0.03);
    osc.frequency.exponentialRampToValueAtTime(360 * pitchScale, t0 + 0.085);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(0.15, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(t0);
    osc.stop(t0 + 0.1);
  }
}

function scheduleSqueak(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  // Cute toddler-friendly "qui-qui-qui!" mouse squeak triplet
  for (const offset of [0, 0.1, 0.2]) {
    const t0 = startTime + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1120 * pitchScale, t0);
    osc.frequency.exponentialRampToValueAtTime(1680 * pitchScale, t0 + 0.03);
    osc.frequency.exponentialRampToValueAtTime(1240 * pitchScale, t0 + 0.075);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(0.11, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.08);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(t0);
    osc.stop(t0 + 0.09);
  }
}

function scheduleRoar(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  // Friendly warm lion cub "raaa-ur!" softened via lowpass filter
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(210 * pitchScale, startTime);
  osc.frequency.exponentialRampToValueAtTime(265 * pitchScale, startTime + 0.08);
  osc.frequency.exponentialRampToValueAtTime(125 * pitchScale, startTime + 0.42);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(750, startTime);
  filter.frequency.exponentialRampToValueAtTime(380, startTime + 0.42);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(0.16, startTime + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.44);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + 0.46);
}

function scheduleHippoSound(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  // Playful warm bubbly hippo "hum-hum!"
  for (const [offset, baseFreq] of [
    [0, 185],
    [0.18, 155],
  ] as const) {
    const t0 = startTime + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq * pitchScale, t0);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.28 * pitchScale, t0 + 0.05);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.78 * pitchScale, t0 + 0.15);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(0.18, t0 + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(t0);
    osc.stop(t0 + 0.17);
  }
}

function schedulePeacockSound(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  // Bright cheerful peacock fanfare call "pi-áá!"
  for (const [offset, fStart, fPeak, fEnd, dur] of [
    [0, 680, 920, 740, 0.14],
    [0.14, 820, 1180, 760, 0.24],
  ] as const) {
    const t0 = startTime + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(fStart * pitchScale, t0);
    osc.frequency.exponentialRampToValueAtTime(fPeak * pitchScale, t0 + dur * 0.35);
    osc.frequency.exponentialRampToValueAtTime(fEnd * pitchScale, t0 + dur);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(0.16, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(t0);
    osc.stop(t0 + dur + 0.01);
  }
}

function scheduleBeeSound(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  // Playful warm honeybee buzz + bright chime "bzzzz-pim!"
  const buzz = ctx.createOscillator();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  buzz.type = 'sawtooth';
  buzz.frequency.setValueAtTime(215 * pitchScale, startTime);
  buzz.frequency.linearRampToValueAtTime(255 * pitchScale, startTime + 0.14);
  buzz.frequency.linearRampToValueAtTime(220 * pitchScale, startTime + 0.3);

  lfo.type = 'sine';
  lfo.frequency.setValueAtTime(24, startTime);
  lfoGain.gain.setValueAtTime(14, startTime);
  lfo.connect(lfoGain);
  lfoGain.connect(buzz.frequency);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(780, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(0.11, startTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.31);

  buzz.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  buzz.start(startTime);
  lfo.start(startTime);
  buzz.stop(startTime + 0.32);
  lfo.stop(startTime + 0.32);

  // Cheerful sparkle chime at the end
  scheduleNote(ctx, dest, 1046.5 * pitchScale, startTime + 0.24, 0.14, 0.1, 'sine');
}

function scheduleChameleonSound(
  ctx: BaseAudioContext,
  dest: AudioNode,
  startTime: number,
  pitchScale = 1
) {
  // Playful chameleon tongue "zup-bloop!" + bright sparkle marimba note
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(340 * pitchScale, startTime);
  osc.frequency.exponentialRampToValueAtTime(1180 * pitchScale, startTime + 0.09);
  osc.frequency.exponentialRampToValueAtTime(620 * pitchScale, startTime + 0.19);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(0.15, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.21);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + 0.22);

  scheduleNote(ctx, dest, 880 * pitchScale, startTime + 0.17, 0.14, 0.12, 'triangle');
}

function scheduleGiraffeSound(
  ctx: BaseAudioContext,
  dest: AudioNode,
  startTime: number,
  pitchScale = 1
) {
  // Warm cheerful tall giraffe marimba "hum-nham!" gentle melodic notes
  for (const [offset, freq, peakFreq, dur] of [
    [0, 392, 493.88, 0.15],
    [0.14, 523.25, 659.25, 0.2],
  ] as const) {
    const t0 = startTime + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * pitchScale, t0);
    osc.frequency.exponentialRampToValueAtTime(peakFreq * pitchScale, t0 + dur * 0.6);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(0.15, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(t0);
    osc.stop(t0 + dur + 0.01);
  }
}

function scheduleManedWolfSound(
  ctx: BaseAudioContext,
  dest: AudioNode,
  startTime: number,
  pitchScale = 1
) {
  // Friendly warm melodic wolf howl "au-uuuu!" softened with lowpass filter
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(310 * pitchScale, startTime);
  osc.frequency.exponentialRampToValueAtTime(520 * pitchScale, startTime + 0.14);
  osc.frequency.exponentialRampToValueAtTime(465 * pitchScale, startTime + 0.34);
  osc.frequency.exponentialRampToValueAtTime(340 * pitchScale, startTime + 0.46);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1150, startTime);
  filter.frequency.exponentialRampToValueAtTime(680, startTime + 0.46);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(0.16, startTime + 0.05);
  gain.gain.linearRampToValueAtTime(0.14, startTime + 0.28);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.48);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + 0.5);
}

function scheduleButterflySound(
  ctx: BaseAudioContext,
  dest: AudioNode,
  startTime: number,
  pitchScale = 1
) {
  // Light, sparkling fairy-flutter chime arpeggio for butterflies
  const notes = [783.99, 987.77, 1174.66, 1567.98];
  notes.forEach((freq, idx) => {
    const t0 = startTime + idx * 0.065;
    scheduleNote(ctx, dest, freq * pitchScale, t0, 0.18, idx === 3 ? 0.13 : 0.095, 'sine');
    if (idx % 2 === 1) {
      scheduleNote(ctx, dest, freq * 1.5 * pitchScale, t0 + 0.01, 0.12, 0.045, 'triangle');
    }
  });
}

function scheduleElephantTrumpet(
  ctx: BaseAudioContext,
  dest: AudioNode,
  startTime: number,
  pitchScale = 1
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  const f = ctx.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.setValueAtTime(1100, startTime);
  osc.frequency.setValueAtTime(220 * pitchScale, startTime);
  osc.frequency.exponentialRampToValueAtTime(520 * pitchScale, startTime + 0.14);
  osc.frequency.exponentialRampToValueAtTime(340 * pitchScale, startTime + 0.36);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(0.14, startTime + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.38);
  osc.connect(f);
  f.connect(gain);
  gain.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + 0.4);
}

function scheduleCowMoo(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  const osc = ctx.createOscillator();
  const f = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(140 * pitchScale, startTime);
  osc.frequency.linearRampToValueAtTime(175 * pitchScale, startTime + 0.16);
  osc.frequency.linearRampToValueAtTime(132 * pitchScale, startTime + 0.44);
  f.type = 'lowpass';
  f.frequency.setValueAtTime(480, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(0.15, startTime + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.46);
  osc.connect(f);
  f.connect(gain);
  gain.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + 0.48);
}

function schedulePigOink(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  for (const offset of [0, 0.13]) {
    const t0 = startTime + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190 * pitchScale, t0);
    osc.frequency.exponentialRampToValueAtTime(310 * pitchScale, t0 + 0.06);
    osc.frequency.exponentialRampToValueAtTime(170 * pitchScale, t0 + 0.11);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(0.16, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.11);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(t0);
    osc.stop(t0 + 0.12);
  }
}

function scheduleSheepBaa(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  const osc = ctx.createOscillator();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(290 * pitchScale, startTime);
  lfo.frequency.setValueAtTime(16, startTime);
  lfoGain.gain.setValueAtTime(18, startTime);
  lfo.connect(lfoGain);
  lfoGain.connect(osc.frequency);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(0.15, startTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.34);
  osc.connect(gain);
  gain.connect(dest);
  osc.start(startTime);
  lfo.start(startTime);
  osc.stop(startTime + 0.36);
  lfo.stop(startTime + 0.36);
}

function scheduleOwlHoot(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  scheduleNote(ctx, dest, 440 * pitchScale, startTime, 0.12, 0.14, 'sine');
  scheduleNote(ctx, dest, 370 * pitchScale, startTime + 0.16, 0.24, 0.15, 'sine');
}

function scheduleTropicalBird(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  for (const [offset, f1, f2] of [
    [0, 620, 1120],
    [0.14, 740, 1280],
  ] as const) {
    const t0 = startTime + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(f1 * pitchScale, t0);
    osc.frequency.exponentialRampToValueAtTime(f2 * pitchScale, t0 + 0.05);
    osc.frequency.exponentialRampToValueAtTime(f1 * 0.85 * pitchScale, t0 + 0.12);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(0.15, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.13);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(t0);
    osc.stop(t0 + 0.14);
  }
}

function scheduleMonkeyChatter(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  for (const offset of [0, 0.09, 0.18]) {
    const t0 = startTime + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520 * pitchScale, t0);
    osc.frequency.exponentialRampToValueAtTime(980 * pitchScale, t0 + 0.045);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(0.14, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.075);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(t0);
    osc.stop(t0 + 0.08);
  }
}

function scheduleWaterBubble(ctx: BaseAudioContext, dest: AudioNode, startTime: number, pitchScale = 1) {
  for (const [offset, base] of [
    [0, 380],
    [0.1, 520],
  ] as const) {
    const t0 = startTime + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base * pitchScale, t0);
    osc.frequency.exponentialRampToValueAtTime(base * 2.1 * pitchScale, t0 + 0.08);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(0.14, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.095);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(t0);
    osc.stop(t0 + 0.1);
  }
}

function scheduleAnimalSoundByKind(
  ctx: BaseAudioContext,
  dest: AudioNode,
  kind: string,
  startTime: number,
  pitch = 1
) {
  switch (kind) {
    case 'dog':
      scheduleBark(ctx, dest, startTime, pitch);
      break;
    case 'chicken':
      scheduleCluck(ctx, dest, startTime, pitch);
      break;
    case 'mouse':
    case 'bunny':
    case 'capybara':
    case 'coati':
    case 'armadillo':
    case 'anteater':
    case 'sloth':
      scheduleSqueak(ctx, dest, startTime, kind === 'capybara' ? pitch * 0.72 : pitch);
      break;
    case 'lion':
    case 'jaguar':
    case 'polarBear':
    case 'alligator':
      scheduleRoar(ctx, dest, startTime, kind === 'polarBear' ? pitch * 0.88 : pitch);
      break;
    case 'hippo':
      scheduleHippoSound(ctx, dest, startTime, pitch);
      break;
    case 'peacock':
      schedulePeacockSound(ctx, dest, startTime, pitch);
      break;
    case 'bee':
      scheduleBeeSound(ctx, dest, startTime, pitch);
      break;
    case 'chameleon':
      scheduleChameleonSound(ctx, dest, startTime, pitch);
      break;
    case 'giraffe':
    case 'zebra':
      scheduleGiraffeSound(ctx, dest, startTime, pitch);
      break;
    case 'manedWolf':
    case 'fox':
      scheduleManedWolfSound(ctx, dest, startTime, kind === 'fox' ? pitch * 1.2 : pitch);
      break;
    case 'butterfly':
      scheduleButterflySound(ctx, dest, startTime, pitch);
      break;
    case 'elephant':
      scheduleElephantTrumpet(ctx, dest, startTime, pitch);
      break;
    case 'cow':
      scheduleCowMoo(ctx, dest, startTime, pitch);
      break;
    case 'piggy':
      schedulePigOink(ctx, dest, startTime, pitch);
      break;
    case 'sheep':
      scheduleSheepBaa(ctx, dest, startTime, pitch);
      break;
    case 'owl':
      scheduleOwlHoot(ctx, dest, startTime, pitch);
      break;
    case 'toucan':
    case 'blueMacaw':
    case 'parrot':
    case 'penguin':
      scheduleTropicalBird(ctx, dest, startTime, kind === 'penguin' ? pitch * 1.15 : pitch);
      break;
    case 'monkey':
    case 'goldenLionTamarin':
      scheduleMonkeyChatter(ctx, dest, startTime, pitch);
      break;
    case 'pinkDolphin':
    case 'turtle':
      scheduleWaterBubble(ctx, dest, startTime, pitch);
      break;
    default:
      scheduleMeow(ctx, dest, startTime, pitch);
      break;
  }
}

const MODE_SOUND_SLOT: Partial<Record<AnimalPackMode, string>> = {
  dogs: 'dog',
  chickens: 'chicken',
  mice: 'mouse',
  lions: 'lion',
  hippos: 'hippo',
  peacocks: 'peacock',
  bees: 'bee',
  chameleons: 'chameleon',
  giraffes: 'giraffe',
  manedWolves: 'manedWolf',
  butterflies: 'butterfly',
  capybaras: 'capybara',
  jaguars: 'jaguar',
  toucans: 'toucan',
  blueMacaws: 'blueMacaw',
  alligators: 'alligator',
  coatis: 'coati',
  anteaters: 'anteater',
  sloths: 'sloth',
  tamarins: 'goldenLionTamarin',
  parrots: 'parrot',
  pinkDolphins: 'pinkDolphin',
  armadillos: 'armadillo',
  elephants: 'elephant',
  penguins: 'penguin',
  polarBears: 'polarBear',
  zebras: 'zebra',
  monkeys: 'monkey',
  bunnies: 'bunny',
  piggies: 'piggy',
  cows: 'cow',
  sheep: 'sheep',
  foxes: 'fox',
  owls: 'owl',
  turtles: 'turtle',
};

const BRAZILIAN_SOUND_CYCLE = [
  'capybara',
  'jaguar',
  'toucan',
  'blueMacaw',
  'alligator',
  'goldenLionTamarin',
  'parrot',
  'pinkDolphin',
  'manedWolf',
];

const MIXED_SOUND_CYCLE = [
  'cat',
  'dog',
  'capybara',
  'toucan',
  'elephant',
  'cow',
  'piggy',
  'sheep',
  'owl',
  'monkey',
  'pinkDolphin',
  'lion',
];

function scheduleKidsSoundtrack(
  ctx: BaseAudioContext,
  dest: AudioNode,
  style: MusicStyle,
  durationSec: number,
  catCount: number,
  animSpeed: VideoConfig['animSpeed'],
  animalMode: VideoConfig['animalMode'] = 'cats',
  startOffset = 0
) {
  if (style === 'none') return;

  // Cheerful C-major pentatonic / kids nursery frequencies
  const melodyPlayful = [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33];
  const melodyLullaby = [523.25, 659.25, 587.33, 493.88, 523.25, 659.25, 783.99, 659.25];
  const melodyParty = [523.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 880.0, 1046.5];
  const bassNotes = [261.63, 261.63, 196.0, 196.0, 220.0, 220.0, 196.0, 196.0];

  const stepSec = getMusicBeatSec(style, animSpeed);

  const melody =
    style === 'lullaby' ? melodyLullaby : style === 'party' ? melodyParty : melodyPlayful;

  const totalSteps = Math.floor(durationSec / stepSec);
  for (let i = 0; i < totalSteps; i++) {
    const t = startOffset + i * stepSec;
    const note = melody[i % melody.length];
    const bass = bassNotes[i % bassNotes.length];

    scheduleNote(
      ctx,
      dest,
      note,
      t,
      stepSec * (style === 'lullaby' ? 1.3 : 0.9),
      style === 'lullaby' ? 0.14 : 0.16,
      style === 'party' ? 'sine' : 'triangle'
    );

    if (i % 2 === 0) {
      scheduleNote(ctx, dest, bass, t, stepSec * 1.4, 0.11, 'sine');
    }

    // Playful animal sound periodically
    if (i > 0 && i % 12 === 0) {
      const pitch = 0.9 + ((i + catCount) % 4) * 0.12;
      if (animalMode === 'brazilian') {
        const slot = Math.floor(i / 12) % BRAZILIAN_SOUND_CYCLE.length;
        scheduleAnimalSoundByKind(ctx, dest, BRAZILIAN_SOUND_CYCLE[slot], t + 0.05, pitch);
      } else if (animalMode === 'mixed') {
        const slot = Math.floor(i / 12) % MIXED_SOUND_CYCLE.length;
        scheduleAnimalSoundByKind(ctx, dest, MIXED_SOUND_CYCLE[slot], t + 0.05, pitch);
      } else {
        scheduleAnimalSoundByKind(
          ctx,
          dest,
          MODE_SOUND_SLOT[animalMode] ?? 'cat',
          t + 0.05,
          pitch
        );
      }
    }
  }
}

export async function renderSoundtrackBuffer(config: VideoConfig): Promise<AudioBuffer> {
  const frameCount = Math.ceil(config.durationSec * SAMPLE_RATE);
  const offline = new OfflineAudioContext(2, frameCount, SAMPLE_RATE);

  const master = offline.createGain();
  master.gain.value = 0.85;
  master.connect(offline.destination);

  scheduleKidsSoundtrack(
    offline,
    master,
    config.musicStyle,
    config.durationSec,
    config.catCount,
    config.animSpeed ?? 'gentle',
    config.animalMode ?? 'cats',
    0
  );

  return offline.startRendering();
}

export async function renderSoundtrackWav(config: VideoConfig): Promise<Blob> {
  const buffer = await renderSoundtrackBuffer(config);
  return audioBufferToWavBlob(buffer);
}

export class PreviewAudioController {
  private ctx: AudioContext | null = null;
  private source: AudioBufferSourceNode | null = null;
  private gainNode: GainNode | null = null;
  private muted = false;

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(muted ? 0 : 0.75, this.ctx.currentTime);
    }
  }

  public async playFrom(config: VideoConfig, offsetSec: number) {
    this.stop();
    if (config.musicStyle === 'none') return;

    try {
      if (!this.ctx) {
        this.ctx = new AudioContext();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      const buffer = await renderSoundtrackBuffer(config);
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      const gain = this.ctx.createGain();
      gain.gain.value = this.muted ? 0 : 0.75;

      src.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(0, offsetSec % config.durationSec);

      this.source = src;
      this.gainNode = gain;
    } catch {
      // Ignore Web Audio autoplay restriction errors gracefully
    }
  }

  public playPokeMeow(kind: string | boolean = 'cat', pitchMult = 1) {
    if (this.muted) return;
    try {
      if (!this.ctx) this.ctx = new AudioContext();
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      const g = this.ctx.createGain();
      g.gain.value = 0.55;
      g.connect(this.ctx.destination);
      const pitch = (0.95 + Math.random() * 0.22) * pitchMult;
      const normalized = kind === true ? 'dog' : kind === false ? 'cat' : kind;
      scheduleAnimalSoundByKind(this.ctx, g, normalized, this.ctx.currentTime, pitch);
    } catch {
      // ignore
    }
  }

  public stop() {
    if (this.source) {
      try {
        this.source.stop();
      } catch {
        // ignore
      }
      this.source.disconnect();
      this.source = null;
    }
  }
}
