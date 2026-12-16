import {
  AnimationFormatId,
  CatSoloAnimationId,
  getMusicBeatSec,
  ScenarioId,
  ThumbnailConfig,
  VideoConfig,
  WobbleCatConfig,
} from '../types/studio';
import {
  drawAnimalFaceDetails,
  drawGlassesAccessory,
  drawManedWolfLegs,
  INK,
  paintAnimalBoxFace,
  paintAnimalTailInsideClip,
  strokeManedWolfLegsSticker,
  traceHeadBasePath,
  traceLeftEarPath,
  traceRightEarPath,
  traceTailPath,
} from './animalPainter';
import { isDogSpecies } from './catGenerator';
import { drawHabitatScenario } from './habitatScenarios';
import { threeCatEngine } from './threeCatRenderer';

export interface CatMotion {
  xOffset: number;
  yOffset: number;
  headAngleDeg: number;
  tailAngleDeg: number;
  scaleX: number;
  scaleY: number;
  bodyRotationRad: number;
  headDropY: number; // for peekaboo
  opacity: number;
  blink: boolean;
  speechText?: string;
  sleepZzz?: boolean;
  rocketTrail?: boolean;
  highlighted?: boolean;
  waveAmount?: number;
  goldenSparkleT?: number;
}

export interface PokeImpulse {
  startTime: number;
  dir: number;
  power: number;
}

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function easeInOutCubic(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawAccessory(
  ctx: CanvasRenderingContext2D,
  accessory: WobbleCatConfig['accessory'],
  species: WobbleCatConfig['species'] = 'cat'
) {
  if (accessory === 'none' || accessory === 'wings') return;
  const isGiraffe = species === 'giraffe';
  const isManedWolf = species === 'manedWolf';
  const headTopY = isGiraffe ? 28 : isManedWolf ? 48 : 98;
  const neckY = isGiraffe ? 102 : isManedWolf ? 142 : 206;

  if (accessory === 'bow') {
    // 27. Laço gigante!
    ctx.save();
    ctx.translate(isGiraffe ? 156 : 164, isGiraffe ? 34 : isManedWolf ? 48 : 94);
    ctx.rotate(0.24);
    ctx.fillStyle = '#ff3d7f';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-28, -18);
    ctx.quadraticCurveTo(-36, 0, -28, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(28, -18);
    ctx.quadraticCurveTo(36, 0, 28, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd166';
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (accessory === 'bowtie') {
    // 28. Gravata borboleta
    ctx.save();
    ctx.translate(120, neckY);
    ctx.fillStyle = '#3b82f6';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-22, -12);
    ctx.quadraticCurveTo(-26, 0, -22, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(22, -12);
    ctx.quadraticCurveTo(26, 0, 22, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (accessory === 'scarf') {
    // 30. Cachecol de inverno
    ctx.save();
    ctx.translate(120, neckY);
    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    // Hanging scarf tail
    roundedRectPath(ctx, 12, 2, 18, 30, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.fillRect(13, 18, 16, 6);
    // Neck wrap
    ctx.fillStyle = '#ef4444';
    roundedRectPath(ctx, -46, -10, 92, 20, 10);
    ctx.fill();
    ctx.stroke();
    // Cozy knit stripes
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-26, -8, 10, 16);
    ctx.fillRect(14, -8, 10, 16);
    ctx.restore();
  } else if (accessory === 'santaHat') {
    // 31. Gorro de Natal
    ctx.save();
    ctx.translate(120, headTopY + 4);
    if (isGiraffe || isManedWolf) ctx.scale(0.84, 0.84);
    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-26, 4);
    ctx.quadraticCurveTo(-8, -36, 18, -38);
    ctx.quadraticCurveTo(32, -32, 34, -14);
    ctx.lineTo(24, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Fluffy white cuff
    ctx.fillStyle = '#ffffff';
    roundedRectPath(ctx, -30, -4, 60, 16, 8);
    ctx.fill();
    ctx.stroke();

    // Pom-pom
    ctx.beginPath();
    ctx.arc(34, -14, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (accessory === 'beeAntennae') {
    // 32. Anteninhas de abelha
    ctx.save();
    ctx.translate(120, headTopY + 6);
    if (isGiraffe || isManedWolf) ctx.scale(0.84, 0.84);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(dir * 16, 2);
      ctx.quadraticCurveTo(dir * 26, -24, dir * 32, -32);
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(dir * 32, -34, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  } else if (accessory === 'crown') {
    ctx.save();
    ctx.translate(120, headTopY);
    if (isGiraffe || isManedWolf) ctx.scale(0.84, 0.84);
    ctx.fillStyle = '#ffd43b';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-22, 8);
    ctx.lineTo(-26, -14);
    ctx.lineTo(-10, -2);
    ctx.lineTo(0, -20);
    ctx.lineTo(10, -2);
    ctx.lineTo(26, -14);
    ctx.lineTo(22, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f0527f';
    ctx.beginPath();
    ctx.arc(0, -1, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (accessory === 'partyHat') {
    ctx.save();
    ctx.translate(120, isGiraffe ? 31 : isManedWolf ? 52 : 102);
    if (isGiraffe || isManedWolf) ctx.scale(0.84, 0.84);
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-22, 6);
    ctx.lineTo(0, -34);
    ctx.lineTo(22, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-13, -10);
    ctx.lineTo(13, -10);
    ctx.stroke();

    ctx.fillStyle = '#f0527f';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, -36, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (accessory === 'glasses') {
    drawGlassesAccessory(ctx, species);
  } else if (accessory === 'starClip') {
    ctx.save();
    ctx.translate(isGiraffe ? 158 : 166, isGiraffe ? 36 : isManedWolf ? 48 : 98);
    ctx.fillStyle = '#fbbf24';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 12 : 5.5;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

function drawBehindWings(ctx: CanvasRenderingContext2D, flapDeg: number) {
  const flap = Math.sin(degToRad(flapDeg)) * 0.22;
  ctx.save();
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(120 + dir * 56, 174);
    ctx.rotate(dir * (0.28 + flap));
    ctx.fillStyle = '#e0f2fe';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(dir * 26, -6, 32, 18, dir * -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(dir * 20, 12, 22, 12, dir * 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawWavingPaw(
  ctx: CanvasRenderingContext2D,
  fillColor: string,
  wavePhase: number,
  isManedWolf: boolean
) {
  const waveAngle = -0.55 + Math.sin(wavePhase * 12) * 0.42;
  ctx.save();
  ctx.translate(178, isManedWolf ? 118 : 176);
  ctx.rotate(waveAngle);
  ctx.fillStyle = fillColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  roundedRectPath(ctx, -6, -34, 18, 36, 9);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(3, -34, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function drawWobbleCat(
  ctx: CanvasRenderingContext2D,
  cfg: WobbleCatConfig,
  cx: number,
  baseY: number,
  rawScale: number,
  motion: CatMotion,
  options?: { stickerOutline?: boolean; mysterySilhouette?: boolean }
) {
  const scale = cfg.isBaby ? rawScale * 0.68 : rawScale;
  ctx.save();
  ctx.globalAlpha = clamp(motion.opacity, 0, 1);

  ctx.translate(cx + motion.xOffset * scale, baseY + motion.yOffset * scale);

  // Floor shadow
  const liftFactor = clamp(1 - Math.abs(motion.yOffset) / 110, 0.3, 1);
  ctx.save();
  ctx.translate(0, -motion.yOffset * scale * 0.92);
  ctx.fillStyle = cfg.isGolden ? 'rgba(217, 119, 6, 0.28)' : 'rgba(45, 22, 18, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 6 * scale, 62 * scale * liftFactor, 12 * scale * liftFactor, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Golden special aura & sparkles behind golden surprise character!
  if (cfg.isGolden && !options?.mysterySilhouette) {
    const gt = motion.goldenSparkleT ?? 0;
    ctx.save();
    const aura = ctx.createRadialGradient(0, -85 * scale, 18 * scale, 0, -85 * scale, 125 * scale);
    aura.addColorStop(0, 'rgba(253, 224, 71, 0.52)');
    aura.addColorStop(0.65, 'rgba(251, 191, 36, 0.18)');
    aura.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -85 * scale, 125 * scale, 0, Math.PI * 2);
    ctx.fill();

    for (let k = 0; k < 5; k++) {
      const ang = gt * 2.2 + (k * Math.PI * 2) / 5;
      const sx = Math.cos(ang) * 76 * scale;
      const sy = -90 * scale + Math.sin(ang * 1.4) * 56 * scale;
      const r = (5 + 3 * Math.sin(gt * 6 + k)) * scale;
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Rocket star trail underneath when zooming up
  if (motion.rocketTrail) {
    ctx.save();
    const grad = ctx.createLinearGradient(0, 0, 0, 75 * scale);
    grad.addColorStop(0, 'rgba(251, 191, 36, 0.85)');
    grad.addColorStop(0.5, 'rgba(240, 82, 127, 0.55)');
    grad.addColorStop(1, 'rgba(240, 82, 127, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-26 * scale, 0);
    ctx.lineTo(26 * scale, 0);
    ctx.lineTo(0, 82 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Whole-body rotation around center of cat (for acrobat flips)
  if (motion.bodyRotationRad !== 0) {
    ctx.translate(0, -85 * scale);
    ctx.rotate(motion.bodyRotationRad);
    ctx.translate(0, 85 * scale);
  }

  ctx.scale(scale * motion.scaleX, scale * motion.scaleY);
  ctx.translate(-120, -220);

  if (cfg.accessory === 'wings' && !options?.mysterySilhouette) {
    drawBehindWings(ctx, motion.tailAngleDeg);
  }

  const species = cfg.species ?? 'cat';
  const isManedWolf = species === 'manedWolf';
  const tailPivotY = isManedWolf ? 108 : 158;
  const headPivotY = isManedWolf ? 148 : 212;
  const effectiveHeadDropY = isManedWolf ? motion.headDropY * 0.42 : motion.headDropY;
  const wingFlapScaleX =
    species === 'butterfly' ? 1 - Math.min(0.14, Math.abs(motion.tailAngleDeg) * 0.008) : 1;
  const safeOpacity = clamp(motion.opacity, 0, 1);

  if (options?.stickerOutline) {
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 18;

    ctx.save();
    ctx.translate(121, tailPivotY);
    ctx.rotate(degToRad(motion.tailAngleDeg));
    ctx.scale(wingFlapScaleX, 1);
    ctx.translate(-121, -tailPivotY);
    traceTailPath(ctx, species);
    ctx.stroke();
    ctx.restore();

    if (isManedWolf) {
      strokeManedWolfLegsSticker(ctx);
      roundedRectPath(ctx, 66, 82, 108, 70, 7);
    } else {
      roundedRectPath(ctx, 62, 140, 116, 80, 6);
    }
    ctx.stroke();

    ctx.save();
    ctx.translate(0, effectiveHeadDropY);
    ctx.translate(120, headPivotY);
    ctx.rotate(degToRad(motion.headAngleDeg));
    const hs = 1 - Math.abs(motion.headAngleDeg) * 0.004;
    ctx.scale(hs, 1);
    ctx.translate(-120, -headPivotY);
    traceLeftEarPath(ctx, species);
    ctx.stroke();
    traceRightEarPath(ctx, species);
    ctx.stroke();
    traceHeadBasePath(ctx, species);
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  // 1. TAIL
  ctx.save();
  ctx.translate(121, tailPivotY);
  ctx.rotate(degToRad(motion.tailAngleDeg));
  ctx.scale(wingFlapScaleX, 1);
  ctx.translate(-121, -tailPivotY);

  traceTailPath(ctx, species);
  ctx.fillStyle = options?.mysterySilhouette ? '#2a2235' : '#ffffff';
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.fill();

  if (!options?.mysterySilhouette) {
    ctx.save();
    traceTailPath(ctx, species);
    ctx.clip();
    paintAnimalTailInsideClip(ctx, cfg);
    ctx.restore();
  }

  traceTailPath(ctx, species);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();

  // 1b. LONG LEGS (for Maned Wolf / Lobo-Guará, anchored to ground y=220)
  if (isManedWolf) {
    drawManedWolfLegs(ctx, cfg, safeOpacity, options?.mysterySilhouette);
  }

  // 2. BOX BODY
  ctx.save();
  if (isManedWolf) {
    roundedRectPath(ctx, 66, 82, 108, 70, 7);
  } else {
    roundedRectPath(ctx, 62, 140, 116, 80, 6);
  }
  ctx.fillStyle = options?.mysterySilhouette ? '#2a2235' : '#ffffff';
  ctx.fill();

  if (!options?.mysterySilhouette) {
    ctx.save();
    if (isManedWolf) {
      roundedRectPath(ctx, 66, 82, 108, 70, 7);
    } else {
      roundedRectPath(ctx, 62, 140, 116, 80, 6);
    }
    ctx.clip();
    paintAnimalBoxFace(ctx, cfg, safeOpacity);
    ctx.restore();
  }

  if (isManedWolf) {
    roundedRectPath(ctx, 66, 82, 108, 70, 7);
  } else {
    roundedRectPath(ctx, 62, 140, 116, 80, 6);
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();

  // 3. HEAD + EARS + PAWS + FACE
  ctx.save();
  ctx.translate(0, effectiveHeadDropY);
  ctx.translate(120, headPivotY);
  ctx.rotate(degToRad(motion.headAngleDeg));
  const headScaleX = 1 - Math.abs(motion.headAngleDeg) * 0.004;
  ctx.scale(headScaleX, 1);
  ctx.translate(-120, -headPivotY);

  ctx.fillStyle = INK;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  traceLeftEarPath(ctx, species);
  ctx.fill();
  ctx.stroke();
  traceRightEarPath(ctx, species);
  ctx.fill();
  ctx.stroke();
  traceHeadBasePath(ctx, species);
  ctx.fill();
  ctx.stroke();

  if (options?.mysterySilhouette) {
    ctx.fillStyle = '#ffd43b';
    ctx.font = '700 72px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 120, species === 'giraffe' ? 84 : isManedWolf ? 100 : 162);
    ctx.restore();
    ctx.restore();
    return;
  }

  drawAnimalFaceDetails(ctx, cfg, safeOpacity, motion.blink);
  drawAccessory(ctx, cfg.accessory, species);

  if (motion.sleepZzz) {
    ctx.save();
    ctx.fillStyle = '#7c3aed';
    ctx.font = '700 20px "Fredoka", sans-serif';
    ctx.fillText('Zzz', 176, species === 'giraffe' ? 24 : isManedWolf ? 32 : 76);
    ctx.restore();
  }

  if (motion.speechText) {
    ctx.save();
    ctx.translate(188, species === 'giraffe' ? 24 : isManedWolf ? 32 : 66);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    roundedRectPath(ctx, -38, -22, 76, 36, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f0527f';
    ctx.font = '700 18px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(motion.speechText, 0, -4);
    ctx.restore();
  }

  ctx.restore();

  if (motion.waveAmount && motion.waveAmount > 0.02 && !options?.mysterySilhouette) {
    drawWavingPaw(
      ctx,
      cfg.isGolden ? '#fbbf24' : cfg.c1,
      (motion.goldenSparkleT ?? 0) + motion.waveAmount,
      isManedWolf
    );
  }

  ctx.restore();
}

// =========================================================================
// SCENARIO BACKGROUNDS
// =========================================================================

function drawCloud(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath();
  ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.arc(38, -10, 52, 0, Math.PI * 2);
  ctx.arc(82, -2, 40, 0, Math.PI * 2);
  ctx.arc(44, 14, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawScenario(
  ctx: CanvasRenderingContext2D,
  scenario: ScenarioId,
  w: number,
  h: number,
  t: number,
  panX = 0
) {
  const s = w / 1920;
  if (drawHabitatScenario(ctx, scenario, w, h, t, panX)) {
    return;
  }

  if (scenario === 'craftTable') {
    const grad = ctx.createLinearGradient(0, 0, 0, h * 0.65);
    grad.addColorStop(0, '#fff4ef');
    grad.addColorStop(1, '#ffe6db');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(240, 82, 127, 0.08)';
    for (let gx = 80 * s; gx < w; gx += 160 * s) {
      for (let gy = 80 * s; gy < h * 0.62; gy += 140 * s) {
        ctx.beginPath();
        ctx.arc(gx + (Math.round(gy / (140 * s)) % 2) * 70 * s, gy, 10 * s, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const colors = ['#f0527f', '#fbbf24', '#38bdf8', '#7fd8b6', '#b9a3f2'];
    ctx.strokeStyle = '#d4b4a0';
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.moveTo(0, 40 * s);
    ctx.quadraticCurveTo(w * 0.5, 115 * s, w, 40 * s);
    ctx.stroke();

    const numFlags = 16;
    for (let i = 1; i < numFlags; i++) {
      const p = i / numFlags;
      const fx = p * w;
      const fy = (1 - p) * (1 - p) * 40 * s + 2 * (1 - p) * p * 115 * s + p * p * 40 * s;
      const sway = Math.sin(t * 2.2 + i * 0.6) * 4 * s;
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.moveTo(fx - 34 * s, fy);
      ctx.lineTo(fx + 34 * s, fy);
      ctx.lineTo(fx + sway, fy + 64 * s);
      ctx.closePath();
      ctx.fill();
    }

    const tableY = h * 0.54;
    ctx.fillStyle = '#d9ac79';
    ctx.fillRect(0, tableY - 14 * s, w, 14 * s);
    const plankW = 140 * s;
    for (let x = 0; x < w; x += plankW) {
      ctx.fillStyle = '#ecc89b';
      ctx.fillRect(x, tableY, plankW - 4 * s, h - tableY);
      ctx.fillStyle = '#e0b583';
      ctx.fillRect(x + plankW - 4 * s, tableY, 4 * s, h - tableY);
    }
  } else if (scenario === 'rainbowRoom') {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#c7ebff');
    grad.addColorStop(0.68, '#eef9ff');
    grad.addColorStop(1, '#fff0f5');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const rainbowColors = ['#ff85a1', '#ffb347', '#ffe066', '#8ce99a', '#74c0fc', '#b197fc'];
    const rCenterX = w * 0.5;
    const rCenterY = h * 0.65;
    rainbowColors.forEach((col, idx) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 40 * s;
      ctx.beginPath();
      ctx.arc(rCenterX, rCenterY, (620 - idx * 38) * s, Math.PI, Math.PI * 2);
      ctx.stroke();
    });

    const drift1 = ((t * 28) % 2200) - 200;
    const drift2 = ((t * 18 + 900) % 2200) - 200;
    drawCloud(ctx, drift1 * s, 180 * s, 1.45 * s);
    drawCloud(ctx, drift2 * s, 270 * s, 1.15 * s);
    drawCloud(ctx, (1420 - Math.sin(t * 0.4) * 35) * s, 150 * s, 1.25 * s);

    const floorY = h * 0.62;
    ctx.fillStyle = '#ffdce8';
    ctx.fillRect(0, floorY, w, h - floorY);
    ctx.fillStyle = '#f9c6d8';
    ctx.fillRect(0, floorY, w, 12 * s);
  } else if (scenario === 'sunnyMeadow') {
    const grad = ctx.createLinearGradient(0, 0, 0, h * 0.7);
    grad.addColorStop(0, '#8ed8ff');
    grad.addColorStop(1, '#dcf4ff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const sunX = 220 * s;
    const sunY = 175 * s;
    ctx.save();
    ctx.translate(sunX, sunY);
    ctx.rotate(t * 0.25);
    ctx.fillStyle = '#fde047';
    for (let i = 0; i < 12; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 12);
      ctx.beginPath();
      ctx.roundRect(-10 * s, -125 * s, 20 * s, 32 * s, 10 * s);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(sunX, sunY, 76 * s, 0, Math.PI * 2);
    ctx.fill();

    drawCloud(ctx, (680 + Math.sin(t * 0.3) * 40) * s, 160 * s, 1.3 * s);
    drawCloud(ctx, (1440 + Math.cos(t * 0.25) * 45) * s, 210 * s, 1.1 * s);

    ctx.fillStyle = '#86efac';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.62);
    ctx.quadraticCurveTo(w * 0.3, h * 0.44, w * 0.62, h * 0.58);
    ctx.quadraticCurveTo(w * 0.85, h * 0.66, w, h * 0.52);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    const fenceY = h * 0.54;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, fenceY + 28 * s, w, 14 * s);
    for (let fx = 24 * s; fx < w; fx += 90 * s) {
      ctx.beginPath();
      ctx.moveTo(fx, fenceY + 110 * s);
      ctx.lineTo(fx, fenceY + 16 * s);
      ctx.lineTo(fx + 22 * s, fenceY);
      ctx.lineTo(fx + 44 * s, fenceY + 16 * s);
      ctx.lineTo(fx + 44 * s, fenceY + 110 * s);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = '#4ade80';
    ctx.fillRect(0, h * 0.62, w, h * 0.38);

    for (let i = 0; i < 10; i++) {
      const dx = (110 + i * 190) * s;
      const dy = h * (0.69 + (i % 3) * 0.08);
      ctx.save();
      ctx.translate(dx, dy);
      ctx.rotate(Math.sin(t * 2 + i) * 0.08);
      ctx.fillStyle = '#ffffff';
      for (let p = 0; p < 6; p++) {
        ctx.save();
        ctx.rotate((p * Math.PI) / 3);
        ctx.beginPath();
        ctx.ellipse(0, -14 * s, 6 * s, 10 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(0, 0, 8 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else if (scenario === 'candyLand') {
    const grad = ctx.createLinearGradient(0, 0, 0, h * 0.65);
    grad.addColorStop(0, '#ffd6ea');
    grad.addColorStop(1, '#fff2f8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#ffb3d9';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.58);
    ctx.quadraticCurveTo(w * 0.25, h * 0.42, w * 0.52, h * 0.56);
    ctx.quadraticCurveTo(w * 0.78, h * 0.43, w, h * 0.57);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    const lollipops = [
      { x: 180, y: 310, r: 78, c: '#f0527f' },
      { x: 1710, y: 280, r: 88, c: '#38bdf8' },
      { x: 430, y: 390, r: 55, c: '#fbbf24' },
    ];
    lollipops.forEach((lp, idx) => {
      const lx = lp.x * s;
      const ly = (lp.y + Math.sin(t * 1.8 + idx) * 6) * s;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(lx - 8 * s, ly, 16 * s, h * 0.62 - ly);
      ctx.fillStyle = lp.c;
      ctx.beginPath();
      ctx.arc(lx, ly, lp.r * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 10 * s;
      ctx.beginPath();
      ctx.arc(lx, ly, lp.r * 0.62 * s, 0, Math.PI * 1.6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(lx, ly, lp.r * 0.3 * s, 0.5, Math.PI * 2);
      ctx.stroke();
    });

    const floorY = h * 0.6;
    const tile = 120 * s;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 18; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#d8f8e8' : '#ffffff';
        ctx.fillRect(c * tile, floorY + r * tile, tile, tile);
      }
    }
  } else if (scenario === 'starrySpace') {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#17153b');
    grad.addColorStop(0.65, '#2e236c');
    grad.addColorStop(1, '#4338ca');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 48; i++) {
      const sx = (((i * 397) % 1860) + 30) * s;
      const sy = (((i * 223) % 580) + 30) * s;
      const pulse = 0.45 + 0.55 * Math.abs(Math.sin(t * 2.2 + i));
      ctx.fillStyle =
        i % 3 === 0 ? `rgba(253, 224, 71, ${pulse})` : `rgba(255, 255, 255, ${pulse})`;
      ctx.beginPath();
      ctx.arc(sx, sy, ((i % 4) + 3) * s, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.translate(230 * s, 180 * s);
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(0, 0, 82 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1b1742';
    ctx.beginPath();
    ctx.arc(28 * s, -16 * s, 70 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(1660 * s, 210 * s);
    ctx.fillStyle = '#f48fb1';
    ctx.beginPath();
    ctx.arc(0, 0, 68 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 14 * s;
    ctx.beginPath();
    ctx.ellipse(0, 6 * s, 118 * s, 26 * s, -0.22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const floorY = h * 0.61;
    ctx.fillStyle = '#5b51d8';
    ctx.fillRect(0, floorY, w, h - floorY);
    ctx.fillStyle = '#818cf8';
    ctx.fillRect(0, floorY, w, 10 * s);
  } else if (scenario === 'oceanBubbles') {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0284c7');
    grad.addColorStop(0.55, '#22d3ee');
    grad.addColorStop(1, '#67e8f9');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      const bx = (260 + i * 440) * s;
      ctx.moveTo(bx, 0);
      ctx.lineTo(bx + 140 * s, 0);
      ctx.lineTo(bx + 320 * s, h * 0.72);
      ctx.lineTo(bx - 40 * s, h * 0.72);
      ctx.closePath();
      ctx.fill();
    }

    for (let i = 0; i < 22; i++) {
      const bx = (((i * 211) % 1840) + 40) * s + Math.sin(t * 2 + i) * 14 * s;
      const by = h - ((t * (55 + (i % 4) * 20) + i * 110) % (h * 0.9));
      const r = (10 + (i % 5) * 7) * s;
      ctx.strokeStyle = 'rgba(255,255,255,0.72)';
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 3 * s;
      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    const floorY = h * 0.62;
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(0, floorY, w, h - floorY);
    ctx.fillStyle = '#fcd34d';
    ctx.fillRect(0, floorY, w, 12 * s);

    const corals = [
      { x: 140, c: '#fb7185' },
      { x: 1780, c: '#a78bfa' },
      { x: 310, c: '#34d399' },
      { x: 1620, c: '#f472b6' },
    ];
    corals.forEach((cr, idx) => {
      ctx.save();
      ctx.translate(cr.x * s, floorY + 8 * s);
      ctx.rotate(Math.sin(t * 1.8 + idx) * 0.06);
      ctx.strokeStyle = cr.c;
      ctx.lineWidth = 26 * s;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-18 * s, -90 * s, -6 * s, -170 * s);
      ctx.moveTo(-10 * s, -75 * s);
      ctx.quadraticCurveTo(36 * s, -120 * s, 44 * s, -150 * s);
      ctx.stroke();
      ctx.restore();
    });
  } else if (scenario === 'petShelter') {
    drawPetShelterBackdrop(ctx, w, h, t, 1);
  } else if (scenario === 'chickenCoop') {
    drawChickenCoopBackdrop(ctx, w, h, t);
  } else if (scenario === 'jungle') {
    drawJungleBackdrop(ctx, w, h, t);
  } else if (scenario === 'hippoLagoon') {
    drawHippoLagoonBackdrop(ctx, w, h, t);
  } else if (scenario === 'flowerGarden') {
    drawFlowerGardenBackdrop(ctx, w, h, t);
    drawFlowerGardenBlooms(ctx, 6, w, h, t);
  } else if (scenario === 'openSky') {
    drawOpenSkyBackdrop(ctx, w, h, t);
  }
}

function drawSmallHeart(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  fill: string,
  stroke: string,
  lineW: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.42);
  ctx.bezierCurveTo(-size * 0.95, -size * 0.12, -size * 0.58, -size * 0.85, 0, -size * 0.28);
  ctx.bezierCurveTo(size * 0.58, -size * 0.85, size * 0.95, -size * 0.12, 0, size * 0.42);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineW;
  ctx.stroke();
  ctx.restore();
}

function drawPetShelterBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  openP: number
) {
  const s = w / 1920;

  // 1. Soft pastel craft desk surface around the pop-up card
  const deskGrad = ctx.createLinearGradient(0, 0, 0, h);
  deskGrad.addColorStop(0, '#faefe7');
  deskGrad.addColorStop(0.55, '#f5e4d9');
  deskGrad.addColorStop(1, '#ecd4c6');
  ctx.fillStyle = deskGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle wooden craft mat stripes
  ctx.fillStyle = 'rgba(216, 178, 152, 0.18)';
  for (let y = 0; y < h; y += 92 * s) {
    ctx.fillRect(0, y, w, 3 * s);
  }

  // 2. Pop-Up Diorama Floor Baseplate (rounded pink rim + sky-blue floor)
  const floorTopY = h * 0.675;
  const floorBotY = h * 0.975;
  const topLeftX = w * 0.082;
  const topRightX = w * 0.918;
  const botLeftX = w * 0.036;
  const botRightX = w * 0.964;
  const rBase = 34 * s;

  // Drop shadow under diorama card
  ctx.save();
  ctx.fillStyle = 'rgba(59, 43, 56, 0.14)';
  ctx.beginPath();
  ctx.moveTo(topLeftX + 10 * s, floorTopY + 14 * s);
  ctx.lineTo(topRightX + 10 * s, floorTopY + 14 * s);
  ctx.lineTo(botRightX + 10 * s, floorBotY - rBase + 14 * s);
  ctx.quadraticCurveTo(
    botRightX + 10 * s,
    floorBotY + 14 * s,
    botRightX - rBase + 10 * s,
    floorBotY + 14 * s
  );
  ctx.lineTo(botLeftX + rBase + 10 * s, floorBotY + 14 * s);
  ctx.quadraticCurveTo(
    botLeftX + 10 * s,
    floorBotY + 14 * s,
    botLeftX + 10 * s,
    floorBotY - rBase + 14 * s
  );
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Outer pink floor border
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(topLeftX, floorTopY);
  ctx.lineTo(topRightX, floorTopY);
  ctx.lineTo(botRightX, floorBotY - rBase);
  ctx.quadraticCurveTo(botRightX, floorBotY, botRightX - rBase, floorBotY);
  ctx.lineTo(botLeftX + rBase, floorBotY);
  ctx.quadraticCurveTo(botLeftX, floorBotY, botLeftX, floorBotY - rBase);
  ctx.closePath();
  ctx.fillStyle = '#f6a8c6';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4 * s;
  ctx.stroke();

  // Inner sky-blue floor
  const inset = 15 * s;
  ctx.beginPath();
  ctx.moveTo(topLeftX + inset, floorTopY + 4 * s);
  ctx.lineTo(topRightX - inset, floorTopY + 4 * s);
  ctx.lineTo(botRightX - inset, floorBotY - rBase - 4 * s);
  ctx.quadraticCurveTo(
    botRightX - inset,
    floorBotY - inset * 0.75,
    botRightX - rBase - inset,
    floorBotY - inset * 0.75
  );
  ctx.lineTo(botLeftX + rBase + inset, floorBotY - inset * 0.75);
  ctx.quadraticCurveTo(
    botLeftX + inset,
    floorBotY - inset * 0.75,
    botLeftX + inset,
    floorBotY - rBase - 4 * s
  );
  ctx.closePath();
  ctx.fillStyle = '#bce7f7';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3 * s;
  ctx.stroke();
  ctx.restore();

  // 3. Standing Back Wall (unfolds up from floorTopY when openP < 1)
  ctx.save();
  if (openP < 1) {
    ctx.translate(0, floorTopY);
    ctx.scale(1, 0.08 + 0.92 * openP);
    ctx.translate(0, -floorTopY);
  }

  const wallX = topLeftX;
  const wallW = topRightX - topLeftX;
  const wallY = h * 0.042;
  const wallH = floorTopY - wallY + 4 * s;
  const wallR = 46 * s;

  const traceWall = () => {
    ctx.beginPath();
    ctx.moveTo(wallX + wallR, wallY);
    ctx.lineTo(wallX + wallW - wallR, wallY);
    ctx.quadraticCurveTo(wallX + wallW, wallY, wallX + wallW, wallY + wallR);
    ctx.lineTo(wallX + wallW, floorTopY + 2 * s);
    ctx.lineTo(wallX, floorTopY + 2 * s);
    ctx.lineTo(wallX, wallY + wallR);
    ctx.quadraticCurveTo(wallX, wallY, wallX + wallR, wallY);
    ctx.closePath();
  };

  ctx.save();
  traceWall();
  ctx.fillStyle = '#fde5ee';
  ctx.fill();
  ctx.clip();

  // Pink gingham plaid wallpaper
  const check = 32 * s;
  ctx.fillStyle = 'rgba(247, 178, 204, 0.45)';
  for (let gx = wallX; gx < wallX + wallW; gx += check * 2) {
    ctx.fillRect(gx, wallY, check, wallH);
  }
  for (let gy = wallY; gy < floorTopY + 4 * s; gy += check * 2) {
    ctx.fillRect(wallX, gy, wallW, check);
  }

  // Cute 4-pane window on the right wall
  const winX = w * 0.775;
  const winY = h * 0.215;
  const winW = 192 * s;
  const winH = 222 * s;

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4 * s;
  roundedRectPath(ctx, winX, winY, winW, winH, 8 * s);
  ctx.fill();
  ctx.stroke();

  const paneGap = 11 * s;
  const panePad = 14 * s;
  const pw = (winW - panePad * 2 - paneGap) / 2;
  const ph = (winH - panePad * 2 - paneGap) / 2;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const px = winX + panePad + c * (pw + paneGap);
      const py = winY + panePad + r * (ph + paneGap);
      ctx.fillStyle = '#b9e7fb';
      ctx.fillRect(px, py, pw, ph);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.5 * s;
      ctx.strokeRect(px, py, pw, ph);

      // Diagonal glass shine
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 4 * s;
      ctx.beginPath();
      ctx.moveTo(px + 10 * s, py + ph - 16 * s);
      ctx.lineTo(px + pw - 16 * s, py + 12 * s);
      ctx.stroke();
    }
  }
  // Window sill
  ctx.fillStyle = '#f8d7e8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5 * s;
  roundedRectPath(ctx, winX - 12 * s, winY + winH - 2 * s, winW + 24 * s, 20 * s, 6 * s);
  ctx.fill();
  ctx.stroke();

  // Colorful Bunting Flags across the top of the gingham wall
  const bStartX = wallX + 26 * s;
  const bEndX = wallX + wallW - 26 * s;
  const bTopY = wallY + 26 * s;
  const bDipY = wallY + 58 * s;

  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5 * s;
  ctx.beginPath();
  ctx.moveTo(bStartX, bTopY);
  ctx.quadraticCurveTo(w * 0.5, bDipY, bEndX, bTopY);
  ctx.stroke();

  const flagColors = ['#f472b6', '#fde047', '#60a5fa', '#6ee7b7', '#fb923c', '#c084fc'];
  const totalFlags = 17;
  for (let i = 1; i < totalFlags; i++) {
    const p = i / totalFlags;
    const fx = lerp(bStartX, bEndX, p);
    const fy = (1 - p) * (1 - p) * bTopY + 2 * (1 - p) * p * bDipY + p * p * bTopY;
    const sway = Math.sin(t * 2.1 + i * 0.55) * 3.5 * s;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.fillStyle = flagColors[i % flagColors.length];
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6 * s;
    ctx.beginPath();
    ctx.moveTo(-25 * s, 0);
    ctx.lineTo(25 * s, 0);
    ctx.quadraticCurveTo(22 * s, 32 * s, sway, 52 * s);
    ctx.quadraticCurveTo(-22 * s, 32 * s, -25 * s, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Cute small paper plant in corner on the left of the wall
  ctx.save();
  ctx.translate(wallX + 64 * s, floorTopY);
  ctx.fillStyle = '#86efac';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8 * s;
  for (let li = -1; li <= 1; li++) {
    ctx.beginPath();
    ctx.ellipse(li * 16 * s, -54 * s + Math.abs(li) * 6 * s, 12 * s, 26 * s, li * 0.38, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = '#f9a8d4';
  ctx.beginPath();
  ctx.moveTo(-24 * s, -36 * s);
  ctx.lineTo(24 * s, -36 * s);
  ctx.lineTo(18 * s, 0);
  ctx.lineTo(-18 * s, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.restore(); // end wall clip

  // Outer crisp wall border
  traceWall();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.2 * s;
  ctx.stroke();

  // Back fold seam shadow line
  ctx.strokeStyle = 'rgba(59, 51, 64, 0.25)';
  ctx.lineWidth = 5 * s;
  ctx.beginPath();
  ctx.moveTo(wallX + 6 * s, floorTopY);
  ctx.lineTo(wallX + wallW - 6 * s, floorTopY);
  ctx.stroke();
  ctx.restore(); // end wall unfold

  // 4. Right Floor Props: Double Bowls Mat + Yellow Polka-Dot Pet Bed
  ctx.save();
  // Food & water bowls mat
  const matX = w * 0.772;
  const matY = h * 0.692;
  const matW = 196 * s;
  const matH = 66 * s;
  ctx.fillStyle = '#f8a5c2';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2 * s;
  roundedRectPath(ctx, matX, matY, matW, matH, 12 * s);
  ctx.fill();
  ctx.stroke();

  // Orange kibble bowl (left) + blue water bowl (right)
  const bowls = [
    { cx: matX + 54 * s, rim: '#fb923c', inner: '#fed7aa', dot: '#c2410c' },
    { cx: matX + 142 * s, rim: '#38bdf8', inner: '#bae6fd', dot: '#0284c7' },
  ];
  bowls.forEach((b) => {
    const by = matY + matH * 0.5;
    ctx.fillStyle = b.rim;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6 * s;
    ctx.beginPath();
    ctx.ellipse(b.cx, by, 34 * s, 21 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = b.inner;
    ctx.beginPath();
    ctx.ellipse(b.cx, by - 1 * s, 23 * s, 13 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = b.dot;
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.arc(b.cx, by - 1 * s, 9 * s, 0.3, Math.PI * 1.7);
    ctx.stroke();
  });

  // Yellow polka-dot pet bed box on right foreground
  const bedX = w * 0.785;
  const bedY = h * 0.798;
  const bedW = 178 * s;
  const bedH = 104 * s;
  const bedDepth = 34 * s;

  // Cushion shadow + yellow outer box
  ctx.fillStyle = 'rgba(45, 22, 32, 0.16)';
  roundedRectPath(ctx, bedX + 6 * s, bedY + 10 * s, bedW, bedH, 10 * s);
  ctx.fill();

  // Inner box base
  ctx.fillStyle = '#fef9c3';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2 * s;
  roundedRectPath(ctx, bedX, bedY, bedW, bedH - bedDepth, 8 * s);
  ctx.fill();
  ctx.stroke();

  // Green-trimmed yellow star pillow inside bed
  ctx.fillStyle = '#a3e635';
  roundedRectPath(ctx, bedX + 14 * s, bedY + 10 * s, bedW - 28 * s, bedH - bedDepth - 20 * s, 8 * s);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(bedX + 24 * s, bedY + 18 * s, bedW - 48 * s, bedH - bedDepth - 36 * s);

  // Tiny stars on cushion
  ctx.fillStyle = '#ffffff';
  for (let si = 0; si < 5; si++) {
    ctx.beginPath();
    ctx.arc(bedX + (38 + si * 25) * s, bedY + (28 + (si % 2) * 14) * s, 3.5 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  // Front yellow polka-dot box wall
  ctx.fillStyle = '#fde047';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2 * s;
  roundedRectPath(ctx, bedX, bedY + bedH - bedDepth - 6 * s, bedW, bedDepth + 6 * s, 6 * s);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  for (let pi = 0; pi < 5; pi++) {
    ctx.beginPath();
    ctx.arc(bedX + (22 + pi * 34) * s, bedY + bedH - bedDepth * 0.5, 6 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 5. "ABRIGO PET" Reception Counter in lower center-left foreground
  ctx.save();
  const cntW = 390 * s;
  const cntH = 74 * s;
  const cntX = w * 0.44 - cntW / 2;
  const cntY = h * 0.808;

  // Counter shadow
  ctx.fillStyle = 'rgba(45, 22, 32, 0.16)';
  roundedRectPath(ctx, cntX + 6 * s, cntY + 12 * s, cntW, cntH + 22 * s, 10 * s);
  ctx.fill();

  // Top lavender-blue countertop bevel
  ctx.fillStyle = '#c8c2f8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.4 * s;
  ctx.beginPath();
  ctx.moveTo(cntX + 20 * s, cntY);
  ctx.lineTo(cntX + cntW - 20 * s, cntY);
  ctx.lineTo(cntX + cntW, cntY + 24 * s);
  ctx.lineTo(cntX, cntY + 24 * s);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Front sky-blue panel
  ctx.fillStyle = '#9dd8f4';
  roundedRectPath(ctx, cntX, cntY + 22 * s, cntW, cntH, 8 * s);
  ctx.fill();
  ctx.stroke();

  // Cute tiny white dog-bone motifs on left & right of counter text
  const boneSpots = [cntX + 42 * s, cntX + cntW - 42 * s];
  boneSpots.forEach((bx) => {
    const by = cntY + 59 * s;
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillRect(bx - 12 * s, by - 4 * s, 24 * s, 8 * s);
    ctx.beginPath();
    ctx.arc(bx - 12 * s, by - 4 * s, 5 * s, 0, Math.PI * 2);
    ctx.arc(bx - 12 * s, by + 4 * s, 5 * s, 0, Math.PI * 2);
    ctx.arc(bx + 12 * s, by - 4 * s, 5 * s, 0, Math.PI * 2);
    ctx.arc(bx + 12 * s, by + 4 * s, 5 * s, 0, Math.PI * 2);
    ctx.fill();
  });

  // Counter label "ABRIGO PET"
  ctx.font = `900 ${Math.round(32 * s)}px "Nunito", "Fredoka", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 7 * s;
  ctx.strokeText('ABRIGO PET', cntX + cntW / 2, cntY + 60 * s);
  ctx.fillStyle = '#ec4899';
  ctx.fillText('ABRIGO PET', cntX + cntW / 2, cntY + 60 * s);
  ctx.restore();

  // 6. Bottom Foreground Pastel-Blue Paper Envelope Pocket (with peeking Petiscos + blanket)
  ctx.save();
  const envW = 620 * s;
  const envX = w * 0.44 - envW / 2;
  const envTopY = h * 0.916;
  const envBotY = h * 0.985;

  // Inner blue pocket back + flap
  ctx.fillStyle = '#6ebde6';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(envX + 18 * s, envTopY);
  ctx.lineTo(envX + envW / 2, envTopY - 22 * s);
  ctx.lineTo(envX + envW - 18 * s, envTopY);
  ctx.lineTo(envX + envW, envBotY);
  ctx.lineTo(envX, envBotY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Peeking pink "PETISCOS" pouch inside pocket
  ctx.save();
  ctx.translate(envX + 135 * s, envTopY + 4 * s);
  ctx.rotate(-0.12);
  ctx.fillStyle = '#f9a8d4';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6 * s;
  roundedRectPath(ctx, -38 * s, -28 * s, 76 * s, 44 * s, 6 * s);
  ctx.fill();
  ctx.stroke();
  drawSmallHeart(ctx, 0, -10 * s, 10 * s, '#ec4899', INK, 1.8 * s);
  ctx.restore();

  // Peeking green-trimmed yellow star blanket inside pocket
  ctx.save();
  ctx.translate(envX + envW - 150 * s, envTopY + 4 * s);
  ctx.rotate(0.1);
  ctx.fillStyle = '#a3e635';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6 * s;
  roundedRectPath(ctx, -46 * s, -24 * s, 92 * s, 40 * s, 6 * s);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(-38 * s, -17 * s, 76 * s, 26 * s);
  ctx.restore();

  // Front envelope V-pocket overlay
  ctx.fillStyle = '#9dd9f3';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2 * s;
  ctx.beginPath();
  ctx.moveTo(envX, envTopY + 2 * s);
  ctx.lineTo(envX + envW / 2, envTopY + 28 * s);
  ctx.lineTo(envX + envW, envTopY + 2 * s);
  ctx.lineTo(envX + envW, envBotY);
  ctx.lineTo(envX, envBotY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

interface PetShelterCubby {
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  baseY: number;
  petScale: number;
}

function computePetShelterCubbies(count: number, w: number, h: number): {
  cols: number;
  rows: number;
  cubbies: PetShelterCubby[];
  frameX: number;
  frameY: number;
  frameW: number;
  frameH: number;
} {
  const s = w / 1920;
  const safeCount = Math.max(1, Math.min(12, count));
  const rows = safeCount <= 3 ? 1 : 2;
  const cols = safeCount <= 3 ? safeCount : Math.ceil(safeCount / 2);

  const unitCenterX = w * 0.44;
  const gapX = 10 * s;
  const gapY = 30 * s;
  const maxUnitW = 1210 * s;

  const cellW = Math.min(275 * s, (maxUnitW - (cols - 1) * gapX) / cols);
  const cellH = rows === 1 ? 330 * s : 242 * s;

  const totalGridW = cols * cellW + (cols - 1) * gapX;
  const totalGridH = rows * cellH + (rows - 1) * gapY;
  const startX = unitCenterX - totalGridW / 2;
  const startY = rows === 1 ? h * 0.345 : h * 0.198;

  const scaleByW = (cellW - 26 * s) / 136;
  const scaleByH = (cellH - 54 * s) / 172;
  const petScale = Math.min(scaleByW, scaleByH) * 0.88;

  const cubbies: PetShelterCubby[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = startX + c * (cellW + gapX);
      const y = startY + r * (cellH + gapY);
      cubbies.push({
        x,
        y,
        w: cellW,
        h: cellH,
        cx: x + cellW / 2,
        baseY: y + cellH - 16 * s,
        petScale,
      });
    }
  }

  const pad = 12 * s;
  return {
    cols,
    rows,
    cubbies,
    frameX: startX - pad,
    frameY: startY - pad,
    frameW: totalGridW + pad * 2,
    frameH: totalGridH + pad * 2,
  };
}

function drawPetShelterCubbies(
  ctx: CanvasRenderingContext2D,
  count: number,
  w: number,
  h: number,
  openP: number
) {
  const s = w / 1920;
  const floorTopY = h * 0.675;
  const layout = computePetShelterCubbies(count, w, h);

  ctx.save();
  if (openP < 1) {
    ctx.translate(0, floorTopY);
    ctx.scale(1, 0.08 + 0.92 * openP);
    ctx.translate(0, -floorTopY);
  }

  // Cabinet floor cast shadow
  ctx.fillStyle = 'rgba(45, 22, 32, 0.16)';
  roundedRectPath(
    ctx,
    layout.frameX + 8 * s,
    layout.frameY + layout.frameH - 6 * s,
    layout.frameW,
    20 * s,
    8 * s
  );
  ctx.fill();

  // Outer lilac shelving unit frame
  ctx.fillStyle = '#dec9f5';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4 * s;
  roundedRectPath(ctx, layout.frameX, layout.frameY, layout.frameW, layout.frameH, 12 * s);
  ctx.fill();
  ctx.stroke();

  // Draw each cubby compartment with heart header + recessed 3D depth
  layout.cubbies.forEach((cb) => {
    const headerH = 34 * s;
    const sideInset = 11 * s;
    const botInset = 11 * s;
    const innerX = cb.x + sideInset;
    const innerY = cb.y + headerH;
    const innerW = cb.w - sideInset * 2;
    const innerH = cb.h - headerH - botInset;

    // Outer cubby cell panel
    ctx.fillStyle = '#e7d7f8';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3 * s;
    roundedRectPath(ctx, cb.x, cb.y, cb.w, cb.h, 6 * s);
    ctx.fill();
    ctx.stroke();

    // Recessed back shadow wall inside cubby
    ctx.fillStyle = '#9b81bc';
    ctx.fillRect(innerX, innerY, innerW, innerH);

    // Top inner ceiling shadow bevel
    const bevel = 14 * s;
    ctx.fillStyle = '#7b619b';
    ctx.beginPath();
    ctx.moveTo(innerX, innerY);
    ctx.lineTo(innerX + innerW, innerY);
    ctx.lineTo(innerX + innerW - bevel, innerY + bevel);
    ctx.lineTo(innerX + bevel, innerY + bevel);
    ctx.closePath();
    ctx.fill();

    // Left & right inner wall bevels
    ctx.fillStyle = '#8b71ac';
    ctx.beginPath();
    ctx.moveTo(innerX, innerY);
    ctx.lineTo(innerX + bevel, innerY + bevel);
    ctx.lineTo(innerX + bevel, innerY + innerH - bevel);
    ctx.lineTo(innerX, innerY + innerH);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(innerX + innerW, innerY);
    ctx.lineTo(innerX + innerW - bevel, innerY + bevel);
    ctx.lineTo(innerX + innerW - bevel, innerY + innerH - bevel);
    ctx.lineTo(innerX + innerW, innerY + innerH);
    ctx.closePath();
    ctx.fill();

    // Lighter inner floor shelf
    ctx.fillStyle = '#c5aee2';
    ctx.beginPath();
    ctx.moveTo(innerX + bevel, innerY + innerH - bevel);
    ctx.lineTo(innerX + innerW - bevel, innerY + innerH - bevel);
    ctx.lineTo(innerX + innerW, innerY + innerH);
    ctx.lineTo(innerX, innerY + innerH);
    ctx.closePath();
    ctx.fill();

    // Inner opening ink outline
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6 * s;
    ctx.strokeRect(innerX, innerY, innerW, innerH);

    // Cute heart centered above each cubby opening
    drawSmallHeart(
      ctx,
      cb.x + cb.w / 2,
      cb.y + headerH * 0.54,
      11 * s,
      '#f9a8d4',
      INK,
      2.2 * s
    );
  });

  ctx.restore();
}

function drawPetShelterPopUpCover(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  openP: number
) {
  if (openP >= 0.99) return;
  const s = w / 1920;
  const hingeY = h * 0.14;
  const coverW = 920 * s;
  const coverH = 580 * s;
  const liftY = lerp(h * 0.56, -coverH * 0.45, openP);
  const scaleY = Math.max(0.06, Math.cos(openP * (Math.PI * 0.5)));

  ctx.save();
  ctx.globalAlpha = 1 - Math.max(0, (openP - 0.72) / 0.28);
  ctx.translate(w * 0.5, lerp(liftY, hingeY, openP));
  ctx.scale(1, scaleY);

  // Box body base beneath closed cover when openP is near 0
  if (openP < 0.35) {
    ctx.fillStyle = '#9dd8f4';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5 * s;
    roundedRectPath(ctx, -coverW / 2, -coverH / 2 + 24 * s, coverW, coverH, 54 * s);
    ctx.fill();
    ctx.stroke();
  }

  // Beige dog-face pop-up book cover flap
  ctx.fillStyle = '#f2cf9e';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6 * s;
  roundedRectPath(ctx, -coverW / 2, -coverH / 2, coverW, coverH, 58 * s);
  ctx.fill();
  ctx.stroke();

  // Inner cream panel border
  ctx.strokeStyle = '#d49d64';
  ctx.lineWidth = 5 * s;
  roundedRectPath(ctx, -coverW / 2 + 22 * s, -coverH / 2 + 22 * s, coverW - 44 * s, coverH - 44 * s, 44 * s);
  ctx.stroke();

  // Floppy brown dog ears on left & right
  const ears = [-1, 1];
  ears.forEach((dir) => {
    ctx.save();
    ctx.translate(dir * (coverW * 0.37), -coverH * 0.08);
    ctx.rotate(dir * 0.08);
    ctx.fillStyle = '#9c5a35';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5.5 * s;
    roundedRectPath(ctx, -74 * s, -120 * s, 148 * s, 290 * s, 68 * s);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // Happy curved puppy eyes (^ ^)
  [-150 * s, 150 * s].forEach((ex) => {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 9 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(ex, -42 * s, 38 * s, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  });

  // Rosy pink cheeks
  ctx.fillStyle = '#f8a5c2';
  ctx.beginPath();
  ctx.ellipse(-205 * s, 28 * s, 46 * s, 26 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(205 * s, 28 * s, 46 * s, 26 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cute oval nose + w-mouth
  ctx.fillStyle = '#4e342e';
  ctx.beginPath();
  ctx.ellipse(0, -14 * s, 26 * s, 19 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 7 * s;
  ctx.beginPath();
  ctx.arc(-22 * s, 16 * s, 22 * s, 0.15, Math.PI - 0.15);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(22 * s, 16 * s, 22 * s, 0.15, Math.PI - 0.15);
  ctx.stroke();

  // Sky-blue collar + golden medallion tag
  ctx.fillStyle = '#7ec8ee';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5 * s;
  roundedRectPath(ctx, -coverW * 0.44, coverH * 0.24, coverW * 0.88, 62 * s, 30 * s);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(0, coverH * 0.34, 42 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function getPetSpeech(species?: WobbleCatConfig['species']): string {
  if (species === 'capybara') return 'Tô zen!';
  if (species === 'jaguar') return 'Roar!';
  if (species === 'toucan') return 'Tuc-tuc!';
  if (species === 'blueMacaw') return 'Arara!';
  if (species === 'alligator') return 'Nhac!';
  if (species === 'coati') return 'Pruu!';
  if (species === 'anteater') return 'Fuuu!';
  if (species === 'sloth') return 'Calmaa!';
  if (species === 'goldenLionTamarin') return 'Uau!';
  if (species === 'parrot') return 'Loro!';
  if (species === 'pinkDolphin') return 'Splash!';
  if (species === 'armadillo') return 'Tatu!';
  if (species === 'elephant') return 'Pruuu!';
  if (species === 'penguin') return 'Piu!';
  if (species === 'polarBear') return 'Grrr!';
  if (species === 'zebra') return 'Ihá!';
  if (species === 'monkey') return 'U-á-á!';
  if (species === 'bunny') return 'Pula!';
  if (species === 'piggy') return 'Oinc!';
  if (species === 'cow') return 'Muuu!';
  if (species === 'sheep') return 'Mééé!';
  if (species === 'fox') return 'Yip!';
  if (species === 'owl') return 'Uhuu!';
  if (species === 'turtle') return 'Oi!';
  if (species === 'butterfly') return 'Voa!';
  if (species === 'manedWolf') return 'Auuu!';
  if (species === 'giraffe') return 'Nham!';
  if (species === 'chameleon') return 'Blep!';
  if (species === 'bee') return 'Bzzzz!';
  if (species === 'peacock') return 'Pi-áá!';
  if (species === 'hippo') return 'Huum!';
  if (species === 'lion') return 'Roar!';
  if (species === 'mouse') return 'Qui qui!';
  if (species === 'chick') return 'Piu piu!';
  if (species === 'chicken') return 'Pó pó!';
  if (isDogSpecies(species)) return 'Au au!';
  return 'Miau!';
}

function drawSunflower(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  stemH: number,
  r: number,
  s: number,
  sway: number
) {
  ctx.save();
  ctx.translate(x, baseY);
  // Stem & leaves
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 8 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(sway * 0.5, -stemH * 0.5, sway, -stemH);
  ctx.stroke();

  ctx.fillStyle = '#22c55e';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4 * s;
  ctx.beginPath();
  ctx.ellipse(sway * 0.4 - 18 * s, -stemH * 0.45, 20 * s, 10 * s, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(sway * 0.6 + 18 * s, -stemH * 0.6, 20 * s, 10 * s, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Flower head
  ctx.translate(sway, -stemH);
  ctx.fillStyle = '#facc15';
  for (let i = 0; i < 12; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 12);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.85, r * 0.34, r * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.58, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawEggShape(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  rot: number,
  fill: string,
  s: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6 * s;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Cute shine dot
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.beginPath();
  ctx.ellipse(-rx * 0.32, -ry * 0.32, rx * 0.22, ry * 0.16, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawChickenCoopBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number
) {
  const s = w / 1920;

  // 1. Bright farm sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.72);
  skyGrad.addColorStop(0, '#8dd8ff');
  skyGrad.addColorStop(1, '#e6f8ff');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Smiling sun in upper left
  const sunX = 160 * s;
  const sunY = 145 * s;
  ctx.save();
  ctx.translate(sunX, sunY);
  ctx.rotate(t * 0.22);
  ctx.fillStyle = '#fde047';
  for (let i = 0; i < 12; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 12);
    ctx.beginPath();
    ctx.roundRect(-8 * s, -106 * s, 16 * s, 26 * s, 8 * s);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 64 * s, 0, Math.PI * 2);
  ctx.fill();

  // Drifting farm clouds
  const c1x = ((t * 22 + 320) % 2200) - 180;
  const c2x = ((t * 15 + 1280) % 2200) - 180;
  drawCloud(ctx, c1x * s, 130 * s, 1.25 * s);
  drawCloud(ctx, c2x * s, 185 * s, 1.05 * s);

  // Rolling green hills
  ctx.fillStyle = '#86efac';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.62);
  ctx.quadraticCurveTo(w * 0.28, h * 0.45, w * 0.58, h * 0.58);
  ctx.quadraticCurveTo(w * 0.84, h * 0.66, w, h * 0.5);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // White wooden farm fence across background
  const fenceY = h * 0.555;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4 * s;
  ctx.fillRect(0, fenceY + 26 * s, w, 12 * s);
  ctx.strokeRect(-2, fenceY + 26 * s, w + 4, 12 * s);
  for (let fx = 20 * s; fx < w; fx += 84 * s) {
    ctx.beginPath();
    ctx.moveTo(fx, fenceY + 125 * s);
    ctx.lineTo(fx, fenceY + 16 * s);
    ctx.lineTo(fx + 20 * s, fenceY);
    ctx.lineTo(fx + 40 * s, fenceY + 16 * s);
    ctx.lineTo(fx + 40 * s, fenceY + 125 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Lush farm grass lawn
  const grassGrad = ctx.createLinearGradient(0, h * 0.66, 0, h);
  grassGrad.addColorStop(0, '#4ade80');
  grassGrad.addColorStop(1, '#22c55e');
  ctx.fillStyle = grassGrad;
  ctx.fillRect(0, h * 0.665, w, h * 0.335);

  // Scattered golden hay strands & daisies on grass
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 4 * s;
  ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const hx = (120 + i * 118) * s;
    const hy = h * (0.76 + (i % 4) * 0.055);
    ctx.beginPath();
    ctx.moveTo(hx - 14 * s, hy + 4 * s);
    ctx.lineTo(hx + 16 * s, hy - 3 * s);
    ctx.stroke();
  }

  // Left yard props: Sunflowers & corn sack ("MILHO")
  drawSunflower(ctx, 96 * s, h * 0.72, 165 * s, 38 * s, s, Math.sin(t * 1.8) * 6 * s);
  drawSunflower(ctx, 185 * s, h * 0.74, 130 * s, 30 * s, s, Math.cos(t * 2.1) * 5 * s);

  // Corn sack on bottom-left
  ctx.save();
  ctx.translate(148 * s, h * 0.855);
  ctx.fillStyle = '#e7c18a';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5 * s;
  roundedRectPath(ctx, -56 * s, -68 * s, 112 * s, 122 * s, 26 * s);
  ctx.fill();
  ctx.stroke();
  // Tied top ruffle
  ctx.fillStyle = '#d9ac6d';
  roundedRectPath(ctx, -34 * s, -84 * s, 68 * s, 24 * s, 10 * s);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#78350f';
  ctx.font = `700 ${Math.round(22 * s)}px "Fredoka", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MILHO', 0, -4 * s);
  ctx.restore();

  // Right yard props: Wooden Coop Ladder Ramp + Egg Basket + Red Feeder
  // Chicken ramp leaning toward coop
  ctx.save();
  ctx.translate(1545 * s, h * 0.715);
  ctx.rotate(0.24);
  ctx.fillStyle = '#d99b52';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2 * s;
  roundedRectPath(ctx, -36 * s, -12 * s, 72 * s, 145 * s, 8 * s);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#b47435';
  for (let ry = 12 * s; ry < 118 * s; ry += 28 * s) {
    ctx.fillRect(-30 * s, ry, 60 * s, 8 * s);
  }
  ctx.restore();

  // Wicker egg basket overflowing with eggs
  ctx.save();
  ctx.translate(1705 * s, h * 0.785);
  // Eggs inside basket
  drawEggShape(ctx, -28 * s, -32 * s, 18 * s, 24 * s, -0.25, '#fef3c7', s);
  drawEggShape(ctx, 24 * s, -30 * s, 18 * s, 24 * s, 0.22, '#bae6fd', s);
  drawEggShape(ctx, 0, -38 * s, 19 * s, 26 * s, 0.04, '#ffffff', s);
  // Basket body
  ctx.fillStyle = '#d97706';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.4 * s;
  ctx.beginPath();
  ctx.moveTo(-64 * s, -22 * s);
  ctx.lineTo(64 * s, -22 * s);
  ctx.lineTo(48 * s, 32 * s);
  ctx.lineTo(-48 * s, 32 * s);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Basket rim
  ctx.fillStyle = '#f59e0b';
  roundedRectPath(ctx, -70 * s, -32 * s, 140 * s, 18 * s, 8 * s);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Red & white farm seed feeder on bottom right
  ctx.save();
  ctx.translate(1760 * s, h * 0.905);
  ctx.fillStyle = '#ef4444';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2 * s;
  ctx.beginPath();
  ctx.ellipse(0, 12 * s, 54 * s, 18 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fff7ed';
  roundedRectPath(ctx, -28 * s, -54 * s, 56 * s, 64 * s, 10 * s);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.moveTo(-36 * s, -52 * s);
  ctx.lineTo(0, -78 * s);
  ctx.lineTo(36 * s, -52 * s);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Rustic wooden front sign well below bottom badges ("GALINHEIRO DA FAZENDA")
  ctx.save();
  const signW = 430 * s;
  const signH = 66 * s;
  const signCx = w * 0.46;
  const signY = h * 0.875;

  // Two wooden posts
  ctx.fillStyle = '#92400e';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3 * s;
  ctx.fillRect(signCx - 130 * s, signY + 20 * s, 20 * s, 46 * s);
  ctx.strokeRect(signCx - 130 * s, signY + 20 * s, 20 * s, 46 * s);
  ctx.fillRect(signCx + 110 * s, signY + 20 * s, 20 * s, 46 * s);
  ctx.strokeRect(signCx + 110 * s, signY + 20 * s, 20 * s, 46 * s);

  ctx.fillStyle = '#f3c683';
  roundedRectPath(ctx, signCx - signW / 2, signY - signH / 2, signW, signH, 14 * s);
  ctx.fill();
  ctx.stroke();

  drawEggShape(ctx, signCx - signW / 2 + 34 * s, signY, 12 * s, 16 * s, -0.1, '#ffffff', s);
  drawEggShape(ctx, signCx + signW / 2 - 34 * s, signY, 12 * s, 16 * s, 0.1, '#fef08a', s);

  ctx.fillStyle = '#78350f';
  ctx.font = `800 ${Math.round(28 * s)}px "Fredoka", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('GALINHEIRO', signCx, signY + 1 * s);
  ctx.restore();
}

function computeChickenCoopNests(count: number, w: number, h: number): {
  cols: number;
  rows: number;
  cubbies: PetShelterCubby[];
  frameX: number;
  frameY: number;
  frameW: number;
  frameH: number;
} {
  const s = w / 1920;
  const safeCount = Math.max(1, Math.min(12, count));
  const rows = safeCount <= 3 ? 1 : 2;
  const cols = safeCount <= 3 ? safeCount : Math.ceil(safeCount / 2);

  const unitCenterX = w * 0.46;
  const gapX = 10 * s;
  const gapY = 28 * s;
  const maxUnitW = 1180 * s;

  const cellW = Math.min(270 * s, (maxUnitW - (cols - 1) * gapX) / cols);
  const cellH = rows === 1 ? 320 * s : 228 * s;

  const totalGridW = cols * cellW + (cols - 1) * gapX;
  const totalGridH = rows * cellH + (rows - 1) * gapY;
  const startX = unitCenterX - totalGridW / 2;
  const startY = rows === 1 ? h * 0.365 : h * 0.236;

  const scaleByW = (cellW - 26 * s) / 136;
  const scaleByH = (cellH - 50 * s) / 172;
  const petScale = Math.min(scaleByW, scaleByH) * 0.88;

  const cubbies: PetShelterCubby[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = startX + c * (cellW + gapX);
      const y = startY + r * (cellH + gapY);
      cubbies.push({
        x,
        y,
        w: cellW,
        h: cellH,
        cx: x + cellW / 2,
        baseY: y + cellH - 22 * s,
        petScale,
      });
    }
  }

  const pad = 16 * s;
  return {
    cols,
    rows,
    cubbies,
    frameX: startX - pad,
    frameY: startY - pad,
    frameW: totalGridW + pad * 2,
    frameH: totalGridH + pad * 2,
  };
}

function drawChickenCoopNests(
  ctx: CanvasRenderingContext2D,
  count: number,
  w: number,
  h: number
) {
  const s = w / 1920;
  const layout = computeChickenCoopNests(count, w, h);

  ctx.save();

  // Wooden coop support legs on grass
  ctx.fillStyle = '#92400e';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5 * s;
  const legW = 28 * s;
  const legH = 54 * s;
  ctx.fillRect(layout.frameX + 26 * s, layout.frameY + layout.frameH - 6 * s, legW, legH);
  ctx.strokeRect(layout.frameX + 26 * s, layout.frameY + layout.frameH - 6 * s, legW, legH);
  ctx.fillRect(
    layout.frameX + layout.frameW - 26 * s - legW,
    layout.frameY + layout.frameH - 6 * s,
    legW,
    legH
  );
  ctx.strokeRect(
    layout.frameX + layout.frameW - 26 * s - legW,
    layout.frameY + layout.frameH - 6 * s,
    legW,
    legH
  );

  // Outer honey-wood coop cabinet
  ctx.fillStyle = '#e7b16a';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4 * s;
  roundedRectPath(ctx, layout.frameX, layout.frameY, layout.frameW, layout.frameH, 10 * s);
  ctx.fill();
  ctx.stroke();

  // Gabled Red Barn Roof above the coop
  const roofOverhang = 54 * s;
  const roofLeft = layout.frameX - roofOverhang;
  const roofRight = layout.frameX + layout.frameW + roofOverhang;
  const roofMid = (roofLeft + roofRight) / 2;
  const roofBaseY = layout.frameY + 6 * s;
  const roofPeakY = Math.max(46 * s, layout.frameY - 122 * s);

  // Triangular wooden gable background
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.moveTo(layout.frameX + 18 * s, roofBaseY);
  ctx.lineTo(roofMid, roofPeakY + 26 * s);
  ctx.lineTo(layout.frameX + layout.frameW - 18 * s, roofBaseY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tiny circular barn vent/window on gable
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.arc(roofMid, (roofBaseY + roofPeakY + 34 * s) / 2, 24 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Pitched red roof eaves with crisp border
  ctx.fillStyle = '#ef4444';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.2 * s;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(roofLeft, roofBaseY + 8 * s);
  ctx.lineTo(roofMid, roofPeakY);
  ctx.lineTo(roofRight, roofBaseY + 8 * s);
  ctx.lineTo(roofRight - 22 * s, roofBaseY + 24 * s);
  ctx.lineTo(roofMid, roofPeakY + 24 * s);
  ctx.lineTo(roofLeft + 22 * s, roofBaseY + 24 * s);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Individual nesting cubbies with golden straw beds
  layout.cubbies.forEach((cb) => {
    const padX = 11 * s;
    const padTop = 22 * s;
    const padBot = 12 * s;
    const ix = cb.x + padX;
    const iy = cb.y + padTop;
    const iw = cb.w - padX * 2;
    const ih = cb.h - padTop - padBot;

    // Outer wooden divider panel
    ctx.fillStyle = '#f2ca8d';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3 * s;
    roundedRectPath(ctx, cb.x, cb.y, cb.w, cb.h, 6 * s);
    ctx.fill();
    ctx.stroke();

    // Warm dark interior cubby cavity
    ctx.fillStyle = '#8b572d';
    ctx.fillRect(ix, iy, iw, ih);

    // Top inner shadow bevel
    const bev = 12 * s;
    ctx.fillStyle = '#6b3e1d';
    ctx.beginPath();
    ctx.moveTo(ix, iy);
    ctx.lineTo(ix + iw, iy);
    ctx.lineTo(ix + iw - bev, iy + bev);
    ctx.lineTo(ix + bev, iy + bev);
    ctx.closePath();
    ctx.fill();

    // Fluffy golden straw cushion along bottom of nest
    const strawY = iy + ih - 28 * s;
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 2.4 * s;
    ctx.beginPath();
    ctx.moveTo(ix + 2 * s, iy + ih);
    const bumps = 5;
    for (let b = 0; b <= bumps; b++) {
      const bx = ix + 2 * s + ((iw - 4 * s) * b) / bumps;
      const by = strawY + (b % 2 === 0 ? 4 * s : -5 * s);
      ctx.lineTo(bx, by);
    }
    ctx.lineTo(ix + iw - 2 * s, iy + ih);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cubby ink outline + tiny golden egg emblem on header bar
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6 * s;
    ctx.strokeRect(ix, iy, iw, ih);
    drawEggShape(ctx, cb.x + cb.w / 2, cb.y + padTop * 0.52, 6 * s, 8 * s, 0, '#fef9c3', s);
  });

  ctx.restore();
}

function drawJungleLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  angle: number,
  fill: string,
  veinColor: string,
  s: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = veinColor;
  ctx.lineWidth = 2.4 * s;
  ctx.beginPath();
  ctx.moveTo(-rx * 0.78, 0);
  ctx.lineTo(rx * 0.78, 0);
  ctx.stroke();
  ctx.restore();
}

function drawTropicalFlower(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  petalColor: string,
  s: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = petalColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2 * s;
  for (let p = 0; p < 5; p++) {
    ctx.save();
    ctx.rotate((p * Math.PI * 2) / 5);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.65, r * 0.38, r * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawJungleBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const s = w / 1920;

  // 1. Warm sunlit tropical canopy sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.72);
  skyGrad.addColorStop(0, '#99f6e4');
  skyGrad.addColorStop(0.55, '#d9f99d');
  skyGrad.addColorStop(1, '#fef9c3');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Diagonal golden sunbeams filtering through jungle leaves
  ctx.save();
  ctx.fillStyle = 'rgba(254, 240, 138, 0.28)';
  for (let i = 0; i < 4; i++) {
    const bx = (260 + i * 420) * s;
    ctx.beginPath();
    ctx.moveTo(bx, 0);
    ctx.lineTo(bx + 150 * s, 0);
    ctx.lineTo(bx + 420 * s, h * 0.72);
    ctx.lineTo(bx + 140 * s, h * 0.72);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Warm glowing sun behind canopy
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(w * 0.78, 165 * s, 74 * s, 0, Math.PI * 2);
  ctx.fill();

  // 2. Distant misty emerald jungle hills & palm silhouettes
  ctx.fillStyle = '#4ade80';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.62);
  ctx.quadraticCurveTo(w * 0.22, h * 0.43, w * 0.5, h * 0.56);
  ctx.quadraticCurveTo(w * 0.78, h * 0.42, w, h * 0.58);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Soft palm silhouettes in mid-background
  const palms = [
    { x: 260, y: h * 0.56, lean: -0.14, scale: 1 },
    { x: 1650, y: h * 0.55, lean: 0.16, scale: 1.05 },
  ];
  palms.forEach((pm) => {
    ctx.save();
    ctx.translate(pm.x * s, pm.y);
    ctx.scale(pm.scale, pm.scale);
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 24 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 80 * s);
    ctx.quadraticCurveTo(pm.lean * 220 * s, -80 * s, pm.lean * 180 * s, -220 * s);
    ctx.stroke();

    ctx.translate(pm.lean * 180 * s, -220 * s);
    for (let f = 0; f < 6; f++) {
      const ang = -Math.PI * 0.88 + (f * Math.PI * 1.76) / 5 + Math.sin(t * 1.5 + f) * 0.04;
      drawJungleLeaf(ctx, Math.cos(ang) * 72 * s, Math.sin(ang) * 44 * s, 78 * s, 24 * s, ang, '#22c55e', '#15803d', s);
    }
    ctx.restore();
  });

  // 3. Lush tropical clearing grass
  const grassGrad = ctx.createLinearGradient(0, h * 0.61, 0, h);
  grassGrad.addColorStop(0, '#4ade80');
  grassGrad.addColorStop(0.5, '#22c55e');
  grassGrad.addColorStop(1, '#16a34a');
  ctx.fillStyle = grassGrad;
  ctx.fillRect(0, h * 0.61, w, h * 0.39);

  // Soft sunny clearing oval on grass
  ctx.fillStyle = '#86efac';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.81, 690 * s, 125 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  // Scattered wild grass tufts & tropical blossoms along clearing edge
  const blossomColors = ['#fb7185', '#f472b6', '#fb923c', '#facc15'];
  for (let i = 0; i < 8; i++) {
    const fx = (190 + i * 220) * s;
    const fy = h * (0.645 + (i % 2) * 0.035);
    drawTropicalFlower(ctx, fx, fy, 15 * s, blossomColors[i % blossomColors.length], s);
  }

  // 4. Tree trunks & lush canopy framing left and right edges
  ctx.fillStyle = '#854d0e';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5 * s;
  roundedRectPath(ctx, -20 * s, 0, 122 * s, h * 0.9, 18 * s);
  ctx.fill();
  ctx.stroke();
  roundedRectPath(ctx, w - 102 * s, 0, 122 * s, h * 0.9, 18 * s);
  ctx.fill();
  ctx.stroke();

  // Hanging swaying jungle vines with leaves & hibiscus blooms
  const vines = [
    { x: 210, len: 230, flower: '#fb7185' },
    { x: 460, len: 165, flower: '#fbbf24' },
    { x: 1460, len: 175, flower: '#f472b6' },
    { x: 1710, len: 245, flower: '#fb923c' },
  ];
  vines.forEach((v, idx) => {
    const sway = Math.sin(t * 1.9 + idx * 1.1) * 14 * s;
    const vx = v.x * s;
    const vy = v.len * s;
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 7 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(vx, -10 * s);
    ctx.quadraticCurveTo(vx + sway * 0.6, vy * 0.55, vx + sway, vy);
    ctx.stroke();

    drawJungleLeaf(ctx, vx + sway * 0.45 - 16 * s, vy * 0.48, 22 * s, 11 * s, -0.5, '#4ade80', '#166534', s);
    drawJungleLeaf(ctx, vx + sway * 0.72 + 16 * s, vy * 0.72, 22 * s, 11 * s, 0.5, '#22c55e', '#166534', s);
    drawTropicalFlower(ctx, vx + sway, vy, 22 * s, v.flower, s);
  });

  // Top canopy scallop bushes
  const canopyCols = ['#16a34a', '#22c55e', '#15803d', '#4ade80'];
  for (let cx = 40 * s; cx <= w; cx += 190 * s) {
    const bob = Math.sin(t * 1.4 + cx * 0.01) * 5 * s;
    ctx.fillStyle = canopyCols[Math.round(cx / (190 * s)) % canopyCols.length];
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.arc(cx, 12 * s + bob, 92 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Broad tropical foreground leaves at bottom-left & bottom-right corners
  drawJungleLeaf(ctx, 90 * s, h * 0.94, 110 * s, 46 * s, -0.35 + Math.sin(t * 1.7) * 0.04, '#16a34a', '#14532d', s);
  drawJungleLeaf(ctx, 185 * s, h * 0.98, 95 * s, 38 * s, 0.15, '#22c55e', '#15803d', s);
  drawJungleLeaf(ctx, w - 90 * s, h * 0.94, 110 * s, 46 * s, 0.35 - Math.sin(t * 1.7) * 0.04, '#16a34a', '#14532d', s);
  drawJungleLeaf(ctx, w - 185 * s, h * 0.98, 95 * s, 38 * s, -0.15, '#22c55e', '#15803d', s);

  // Cute glowing fireflies / sun sparkles floating through the jungle
  for (let i = 0; i < 14; i++) {
    const px = (((i * 277) % 1660) + 130 + Math.sin(t * 1.6 + i) * 32) * s;
    const py = (((i * 173) % 440) + 170 + Math.cos(t * 2.1 + i) * 20) * s;
    const glow = 0.45 + 0.55 * Math.sin(t * 3.2 + i * 1.3);
    ctx.fillStyle = `rgba(254, 240, 138, ${glow})`;
    ctx.beginPath();
    ctx.arc(px, py, (6 + (i % 3) * 3) * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawLilyPad(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  notchAngle: number,
  s: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#4ade80';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.ellipse(0, 0, rx, ry, 0, notchAngle + 0.28, notchAngle + Math.PI * 2 - 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Soft vein ribs
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 2 * s;
  for (let v = 0; v < 4; v++) {
    const ang = notchAngle + 0.8 + v * 1.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(ang) * rx * 0.72, Math.sin(ang) * ry * 0.72);
    ctx.stroke();
  }
  ctx.restore();
}

function drawLotusFlower(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  petalColor: string,
  s: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4 * s;
  const midColor = petalColor === '#fb7185' ? '#fda4af' : '#f9a8d4';
  const innerColor = petalColor === '#fb7185' ? '#fecdd3' : '#fbcfe8';
  const petals = [
    { ang: -0.58, dx: -size * 0.46, dy: 0, fill: petalColor },
    { ang: 0.58, dx: size * 0.46, dy: 0, fill: petalColor },
    { ang: -0.26, dx: -size * 0.22, dy: -size * 0.14, fill: midColor },
    { ang: 0.26, dx: size * 0.22, dy: -size * 0.14, fill: midColor },
    { ang: 0, dx: 0, dy: -size * 0.22, fill: innerColor },
  ];
  petals.forEach((p) => {
    ctx.save();
    ctx.translate(p.dx, p.dy);
    ctx.rotate(p.ang);
    ctx.fillStyle = p.fill;
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.34, size * 0.56, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(0, size * 0.08, size * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawCattailReed(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  height: number,
  sway: number,
  hasHead: boolean,
  s: number
) {
  ctx.save();
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 7 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.quadraticCurveTo(x + sway * 0.45, baseY - height * 0.55, x + sway, baseY - height);
  ctx.stroke();

  if (hasHead) {
    const hx = x + sway * 0.85;
    const hy = baseY - height * 0.78;
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(sway / Math.max(40, height));
    ctx.fillStyle = '#92400e';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6 * s;
    roundedRectPath(ctx, -10 * s, -28 * s, 20 * s, 56 * s, 10 * s);
    ctx.fill();
    ctx.stroke();
    // Tiny specular stripe on cattail
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    roundedRectPath(ctx, -5 * s, -20 * s, 4 * s, 36 * s, 2 * s);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawHippoLagoonBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const s = w / 1920;

  // 1. Sunny sky over the hippo lagoon
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.48);
  skyGrad.addColorStop(0, '#7dd3fc');
  skyGrad.addColorStop(0.62, '#bae6fd');
  skyGrad.addColorStop(1, '#fef9c3');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Warm sun + soft clouds
  const sunX = w * 0.82;
  const sunY = 148 * s;
  ctx.fillStyle = 'rgba(253, 224, 71, 0.28)';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 104 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fde047';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 64 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const clouds = [
    { x: 260, y: 120, sc: 1.05, spd: 12 },
    { x: 860, y: 92, sc: 0.9, spd: 9 },
    { x: 1380, y: 140, sc: 0.85, spd: 14 },
  ];
  clouds.forEach((c, idx) => {
    const cx = (((c.x + t * c.spd) % 2100) - 110) * s;
    const cy = (c.y + Math.sin(t * 1.1 + idx) * 6) * s;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(c.sc * s, c.sc * s);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-44, 12, 32, 0, Math.PI * 2);
    ctx.arc(0, -6, 44, 0, Math.PI * 2);
    ctx.arc(48, 12, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // 2. Distant rolling mint savannah hills & umbrella trees
  ctx.fillStyle = '#86efac';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.45);
  ctx.quadraticCurveTo(w * 0.24, h * 0.34, w * 0.52, h * 0.42);
  ctx.quadraticCurveTo(w * 0.78, h * 0.33, w, h * 0.43);
  ctx.lineTo(w, h * 0.54);
  ctx.lineTo(0, h * 0.54);
  ctx.closePath();
  ctx.fill();

  const backgroundTrees = [
    { x: 210, y: h * 0.41, sc: 0.95 },
    { x: 640, y: h * 0.39, sc: 0.72 },
    { x: 1410, y: h * 0.38, sc: 0.8 },
    { x: 1715, y: h * 0.41, sc: 1.0 },
  ];
  backgroundTrees.forEach((tr) => {
    ctx.save();
    ctx.translate(tr.x * s, tr.y);
    ctx.scale(tr.sc, tr.sc);
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 14 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 48 * s);
    ctx.lineTo(0, -28 * s);
    ctx.stroke();

    ctx.fillStyle = '#4ade80';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6 * s;
    ctx.beginPath();
    ctx.ellipse(0, -36 * s, 72 * s, 26 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.ellipse(-28 * s, -44 * s, 38 * s, 16 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // 3. Sparkling Turquoise Hippo Lagoon water band
  const waterGrad = ctx.createLinearGradient(0, h * 0.41, 0, h * 0.72);
  waterGrad.addColorStop(0, '#38bdf8');
  waterGrad.addColorStop(0.55, '#0ea5e9');
  waterGrad.addColorStop(1, '#22d3ee');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, h * 0.41, w, h * 0.31);

  // Curved shoreline wave highlight along far bank
  ctx.fillStyle = '#7dd3fc';
  ctx.fillRect(0, h * 0.41, w, 10 * s);

  // Animated water shimmer ellipses & concentric splash ripples
  for (let i = 0; i < 9; i++) {
    const wx = (((i * 225 + 90) % 1840) + Math.sin(t * 1.4 + i) * 18) * s;
    const wy = (h * 0.455 + (i % 3) * 44 * s);
    const len = (55 + (i % 3) * 24) * s;
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.65)';
    ctx.lineWidth = 4 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(wx - len, wy);
    ctx.lineTo(wx + len, wy);
    ctx.stroke();
  }

  // Concentric water rings pulsing gently in the lagoon
  const ripples = [
    { x: 430, y: h * 0.51, phase: 0 },
    { x: 960, y: h * 0.47, phase: 1.6 },
    { x: 1490, y: h * 0.52, phase: 3.1 },
  ];
  ripples.forEach((rp) => {
    const pulse = (t * 0.55 + rp.phase) % 1;
    const rx = (34 + pulse * 64) * s;
    const ry = (11 + pulse * 20) * s;
    ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - pulse) * 0.6})`;
    ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.ellipse(rp.x * s, rp.y, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Floating lily pads & lotus flowers on the lagoon
  const pads = [
    { x: 310, y: h * 0.54, rx: 68, ry: 25, notch: 0.4, lotus: '#f472b6' },
    { x: 560, y: h * 0.49, rx: 52, ry: 19, notch: 2.3, lotus: null },
    { x: 960, y: h * 0.53, rx: 74, ry: 26, notch: 1.1, lotus: '#fb7185' },
    { x: 1320, y: h * 0.49, rx: 54, ry: 20, notch: 3.6, lotus: null },
    { x: 1600, y: h * 0.54, rx: 70, ry: 25, notch: 2.0, lotus: '#f472b6' },
  ];
  pads.forEach((pd, idx) => {
    const bobY = Math.sin(t * 2.0 + idx * 1.1) * 4 * s;
    drawLilyPad(ctx, pd.x * s, pd.y + bobY, pd.rx * s, pd.ry * s, pd.notch, s);
    if (pd.lotus) {
      drawLotusFlower(ctx, pd.x * s + 6 * s, pd.y + bobY - 12 * s, 24 * s, pd.lotus, s);
    }
  });

  // Cute wooden pier post / mossy stepping stones on lagoon edge
  ctx.fillStyle = '#d6d3d1';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3 * s;
  const stones = [
    { x: 760, y: h * 0.6, rx: 46, ry: 18 },
    { x: 845, y: h * 0.585, rx: 38, ry: 15 },
    { x: 1120, y: h * 0.59, rx: 44, ry: 17 },
  ];
  stones.forEach((st) => {
    ctx.beginPath();
    ctx.ellipse(st.x * s, st.y, st.rx * s, st.ry * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // 4. Cozy grassy & sandy riverbank clearing for the hippos (lower stage)
  const bankGrad = ctx.createLinearGradient(0, h * 0.59, 0, h);
  bankGrad.addColorStop(0, '#86efac');
  bankGrad.addColorStop(0.28, '#4ade80');
  bankGrad.addColorStop(1, '#22c55e');
  ctx.fillStyle = bankGrad;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.62);
  ctx.quadraticCurveTo(w * 0.25, h * 0.57, w * 0.5, h * 0.61);
  ctx.quadraticCurveTo(w * 0.76, h * 0.57, w, h * 0.62);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Shoreline water-foam & soft sand trim along the grassy edge
  ctx.strokeStyle = '#bae6fd';
  ctx.lineWidth = 9 * s;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.62);
  ctx.quadraticCurveTo(w * 0.25, h * 0.57, w * 0.5, h * 0.61);
  ctx.quadraticCurveTo(w * 0.76, h * 0.57, w, h * 0.62);
  ctx.stroke();

  // Sunny warm mud/sand & splash puddle stage oval where hippos dance
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.82, 740 * s, 132 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  // Shallow sparkling lagoon splash puddle right in the clearing center
  ctx.fillStyle = '#7dd3fc';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.83, 470 * s, 68 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 5. Left & right bank cattails (taboas), lush reed grass & pebbles
  const leftReeds = [
    { x: 64, y: h * 0.73, h: 240, head: true },
    { x: 102, y: h * 0.74, h: 285, head: false },
    { x: 142, y: h * 0.72, h: 225, head: true },
    { x: 184, y: h * 0.71, h: 175, head: false },
  ];
  const rightReeds = [
    { x: 1736, y: h * 0.71, h: 185, head: false },
    { x: 1776, y: h * 0.72, h: 235, head: true },
    { x: 1816, y: h * 0.74, h: 290, head: false },
    { x: 1858, y: h * 0.73, h: 245, head: true },
  ];
  [...leftReeds, ...rightReeds].forEach((rd, idx) => {
    const sway = Math.sin(t * 1.85 + idx * 0.9) * 14 * s;
    drawCattailReed(ctx, rd.x * s, rd.y, rd.h * s, sway, rd.head, s);
  });

  // Smooth river pebbles & lotus accents in bottom corners (safe from stage lineup)
  const cornerPebbles = [
    { x: 86, y: h * 0.93, rx: 46, ry: 26, c: '#a8a29e' },
    { x: 148, y: h * 0.955, rx: 32, ry: 18, c: '#d6d3d1' },
    { x: 1834, y: h * 0.93, rx: 48, ry: 27, c: '#a8a29e' },
    { x: 1770, y: h * 0.955, rx: 34, ry: 19, c: '#d6d3d1' },
  ];
  cornerPebbles.forEach((pb) => {
    ctx.fillStyle = pb.c;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.ellipse(pb.x * s, pb.y, pb.rx * s, pb.ry * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Floating bubbly water droplets & joyful sparkles rising above the lagoon
  for (let i = 0; i < 14; i++) {
    const bx = (((i * 219) % 1660) + 130 + Math.sin(t * 1.9 + i) * 20) * s;
    const by = h * 0.58 - ((t * (38 + (i % 4) * 12) + i * 52) % (h * 0.42));
    const r = (7 + (i % 4) * 4) * s;
    ctx.fillStyle = 'rgba(224, 242, 254, 0.55)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.arc(bx, by, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

interface FlowerSpot extends CatPlacement {
  petalColor: string;
}

const GARDEN_PETAL_COLORS = ['#f472b6', '#fb7185', '#a78bfa', '#38bdf8', '#fb923c', '#c084fc'];

function computeFlowerGardenSpots(count: number, w: number, h: number): FlowerSpot[] {
  const s = w / 1920;
  const safeCount = Math.max(1, Math.min(12, count));
  const spots: FlowerSpot[] = [];

  if (safeCount <= 5) {
    const scaleMap: Record<number, number> = { 1: 1.78, 2: 1.56, 3: 1.4, 4: 1.24, 5: 1.12 };
    const catScale = (scaleMap[safeCount] ?? 1.12) * s;
    const marginX = safeCount === 1 ? w * 0.5 : w * (safeCount === 2 ? 0.29 : 0.14);
    const usableW = w - marginX * 2;

    for (let i = 0; i < safeCount; i++) {
      const frac = safeCount === 1 ? 0.5 : i / (safeCount - 1);
      const cx = safeCount === 1 ? w * 0.5 : marginX + usableW * frac;
      const arcLift = safeCount === 1 ? 0 : Math.sin(frac * Math.PI) * 38 * s;
      const baseY = h * 0.77 - arcLift;
      spots.push({
        cx,
        baseY,
        scale: catScale,
        petalColor: GARDEN_PETAL_COLORS[i % GARDEN_PETAL_COLORS.length],
      });
    }
  } else {
    const topCount = Math.floor(safeCount / 2);
    const botCount = safeCount - topCount;
    const catScale = (safeCount <= 8 ? 1.0 : 0.88) * s;
    const topY = h * 0.52;
    const botY = h * 0.855;

    const topMargin = w * (topCount <= 3 ? 0.22 : 0.13);
    const topUsable = w - topMargin * 2;
    for (let i = 0; i < topCount; i++) {
      const cx = topCount === 1 ? w * 0.5 : topMargin + (topUsable * i) / (topCount - 1);
      spots.push({
        cx,
        baseY: topY,
        scale: catScale * 0.94,
        petalColor: GARDEN_PETAL_COLORS[i % GARDEN_PETAL_COLORS.length],
      });
    }

    const botMargin = w * (botCount <= 3 ? 0.2 : 0.11);
    const botUsable = w - botMargin * 2;
    for (let i = 0; i < botCount; i++) {
      const cx = botCount === 1 ? w * 0.5 : botMargin + (botUsable * i) / (botCount - 1);
      spots.push({
        cx,
        baseY: botY,
        scale: catScale,
        petalColor: GARDEN_PETAL_COLORS[(topCount + i) % GARDEN_PETAL_COLORS.length],
      });
    }
  }

  return spots;
}

function drawFlowerGardenBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const s = w / 1920;

  // 1. Bright cheerful morning garden sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.55);
  skyGrad.addColorStop(0, '#7dd3fc');
  skyGrad.addColorStop(0.6, '#e0f2fe');
  skyGrad.addColorStop(1, '#fef9c3');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Smiling warm sun + puffy clouds
  const sunX = w * 0.15;
  const sunY = 140 * s;
  ctx.fillStyle = 'rgba(253, 224, 71, 0.28)';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 108 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fde047';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 64 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const clouds = [
    { x: 480, y: 112, sc: 1.0, spd: 10 },
    { x: 1040, y: 88, sc: 0.92, spd: 8 },
    { x: 1560, y: 126, sc: 1.08, spd: 12 },
  ];
  clouds.forEach((c, idx) => {
    const cx = (((c.x + t * c.spd) % 2100) - 100) * s;
    const cy = (c.y + Math.sin(t * 1.1 + idx) * 6) * s;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(c.sc * s, c.sc * s);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-44, 12, 32, 0, Math.PI * 2);
    ctx.arc(0, -6, 44, 0, Math.PI * 2);
    ctx.arc(48, 12, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // 2. Soft rolling spring hills in background
  ctx.fillStyle = '#a7f3d0';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.5);
  ctx.quadraticCurveTo(w * 0.28, h * 0.36, w * 0.56, h * 0.48);
  ctx.quadraticCurveTo(w * 0.82, h * 0.36, w, h * 0.47);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Soft flowering bushes along distant hillside
  const bushDots = [160, 420, 740, 1180, 1490, 1760];
  bushDots.forEach((bx, idx) => {
    ctx.fillStyle = '#4ade80';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6 * s;
    ctx.beginPath();
    ctx.arc(bx * s, h * 0.49, 64 * s, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = GARDEN_PETAL_COLORS[idx % GARDEN_PETAL_COLORS.length];
    ctx.beginPath();
    ctx.arc((bx - 18) * s, h * 0.46, 9 * s, 0, Math.PI * 2);
    ctx.arc((bx + 20) * s, h * 0.47, 8 * s, 0, Math.PI * 2);
    ctx.fill();
  });

  // 3. Lush spring flower meadow floor
  const meadowGrad = ctx.createLinearGradient(0, h * 0.48, 0, h);
  meadowGrad.addColorStop(0, '#86efac');
  meadowGrad.addColorStop(0.45, '#4ade80');
  meadowGrad.addColorStop(1, '#22c55e');
  ctx.fillStyle = meadowGrad;
  ctx.fillRect(0, h * 0.48, w, h * 0.52);

  // Soft sunny light clearing patch
  ctx.fillStyle = 'rgba(254, 249, 195, 0.28)';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.78, 760 * s, 165 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tiny decorative grass tufts scattered on meadow
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 3.2 * s;
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const gx = (110 + i * 155) * s;
    const gy = h * (0.56 + (i % 3) * 0.14);
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx - 8 * s, gy - 16 * s);
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + 9 * s, gy - 14 * s);
    ctx.stroke();
  }

  // Gentle floating golden pollen sparkles in the garden breeze
  for (let i = 0; i < 16; i++) {
    const px = (((i * 239) % 1740) + 90 + Math.sin(t * 1.7 + i) * 26) * s;
    const py = (((i * 157) % 520) + 120 + Math.cos(t * 2.0 + i) * 18) * s;
    const glow = 0.45 + 0.55 * Math.sin(t * 3.1 + i);
    ctx.fillStyle = `rgba(253, 224, 71, ${glow})`;
    ctx.beginPath();
    ctx.arc(px, py, (5 + (i % 3) * 2.5) * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawFlowerGardenBlooms(
  ctx: CanvasRenderingContext2D,
  count: number,
  w: number,
  h: number,
  t: number
) {
  const s = w / 1920;
  const spots = computeFlowerGardenSpots(count, w, h);

  spots.forEach((sp, idx) => {
    const sc = sp.scale;
    const flowerCx = sp.cx;
    const flowerCy = sp.baseY - 72 * sc;
    const sway = Math.sin(t * 1.7 + idx * 0.85) * 8 * s;
    const stemBottomY = Math.min(h * 0.985, sp.baseY + 128 * sc);

    ctx.save();
    // 1. Sturdy green leafy stem reaching down to meadow
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 14 * sc;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(flowerCx, flowerCy + 20 * sc);
    ctx.quadraticCurveTo(flowerCx + sway * 0.6, (flowerCy + stemBottomY) * 0.5, flowerCx, stemBottomY);
    ctx.stroke();

    // Inner bright green stem highlight
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 7 * sc;
    ctx.beginPath();
    ctx.moveTo(flowerCx, flowerCy + 20 * sc);
    ctx.quadraticCurveTo(flowerCx + sway * 0.6, (flowerCy + stemBottomY) * 0.5, flowerCx, stemBottomY);
    ctx.stroke();

    // Two curved leaves along stem
    const leafY = (flowerCy + stemBottomY) * 0.55;
    drawJungleLeaf(
      ctx,
      flowerCx - 30 * sc + sway * 0.3,
      leafY,
      32 * sc,
      13 * sc,
      -0.45,
      '#4ade80',
      '#15803d',
      s
    );
    drawJungleLeaf(
      ctx,
      flowerCx + 30 * sc + sway * 0.3,
      leafY + 10 * sc,
      32 * sc,
      13 * sc,
      0.45,
      '#22c55e',
      '#15803d',
      s
    );

    // 2. Giant colorful 8-petal flower bloom around each bee!
    ctx.translate(flowerCx, flowerCy);
    ctx.rotate(Math.sin(t * 1.5 + idx) * 0.03);
    const petalCount = 8;
    ctx.fillStyle = sp.petalColor;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2 * sc;
    for (let p = 0; p < petalCount; p++) {
      ctx.save();
      ctx.rotate((p * Math.PI * 2) / petalCount);
      ctx.beginPath();
      ctx.ellipse(0, -76 * sc, 36 * sc, 54 * sc, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Soft petal inner highlight stripe
      ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.beginPath();
      ctx.ellipse(0, -80 * sc, 16 * sc, 32 * sc, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = sp.petalColor;
      ctx.restore();
    }

    // Warm sunny yellow-cream flower cushion center where the bee sits
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3 * sc;
    ctx.beginPath();
    ctx.arc(0, 0, 62 * sc, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef9c3';
    ctx.beginPath();
    ctx.arc(0, 0, 48 * sc, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function drawOpenSkyBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const s = w / 1920;

  // 1. Vast radiant open-sky blue gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, '#2998f2');
  skyGrad.addColorStop(0.42, '#6cc7fa');
  skyGrad.addColorStop(0.74, '#bde8fe');
  skyGrad.addColorStop(1, '#eef9ff');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Soft sunlit sky beams radiating from upper-right sun
  const sunX = w * 0.845;
  const sunY = 158 * s;
  ctx.save();
  ctx.fillStyle = 'rgba(255, 251, 218, 0.14)';
  for (let i = 0; i < 4; i++) {
    const a = 2.08 + i * 0.24 + Math.sin(t * 0.4 + i) * 0.02;
    const spread = 0.085;
    const beamLen = w * 1.15;
    ctx.beginPath();
    ctx.moveTo(sunX, sunY);
    ctx.lineTo(sunX + Math.cos(a - spread) * beamLen, sunY + Math.sin(a - spread) * beamLen);
    ctx.lineTo(sunX + Math.cos(a + spread) * beamLen, sunY + Math.sin(a + spread) * beamLen);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 3. Soft airy pastel rainbow arching gently across the left-center sky
  ctx.save();
  ctx.globalAlpha = 0.26;
  const rbColors = ['#ff85a1', '#ffb347', '#ffe066', '#8ce99a', '#74c0fc', '#b197fc'];
  const rbCx = w * 0.36;
  const rbCy = h * 0.72;
  rbColors.forEach((col, idx) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = 24 * s;
    ctx.beginPath();
    ctx.arc(rbCx, rbCy, (560 - idx * 23) * s, Math.PI * 1.04, Math.PI * 1.92);
    ctx.stroke();
  });
  ctx.restore();

  // 4. Warm golden rotating sun in upper-right sky
  ctx.save();
  const halo = ctx.createRadialGradient(sunX, sunY, 36 * s, sunX, sunY, 195 * s);
  halo.addColorStop(0, 'rgba(253, 224, 71, 0.45)');
  halo.addColorStop(1, 'rgba(253, 224, 71, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 195 * s, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(sunX, sunY);
  ctx.rotate(t * 0.2);
  ctx.fillStyle = '#fde047';
  for (let i = 0; i < 12; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 12);
    ctx.beginPath();
    ctx.roundRect(-10 * s, -118 * s, 20 * s, 30 * s, 10 * s);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  ctx.fillStyle = '#facc15';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2 * s;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 72 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath();
  ctx.ellipse(sunX - 20 * s, sunY - 22 * s, 18 * s, 10 * s, -0.5, 0, Math.PI * 2);
  ctx.fill();

  // 5. Drifting puffy clouds across upper & mid sky
  const highClouds = [
    { x: 240, y: 150, sc: 1.35, spd: 14 },
    { x: 760, y: 112, sc: 1.05, spd: 10 },
    { x: 1210, y: 210, sc: 1.28, spd: 16 },
    { x: 1680, y: 310, sc: 0.95, spd: 12 },
  ];
  highClouds.forEach((cl, idx) => {
    const cx = (((cl.x + t * cl.spd) % 2180) - 140) * s;
    const cy = (cl.y + Math.sin(t * 0.9 + idx) * 7) * s;
    drawCloud(ctx, cx, cy, cl.sc * s);
  });

  // Gentle breeze ribbon curls in mid-sky
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
  ctx.lineWidth = 4 * s;
  ctx.lineCap = 'round';
  for (let i = 0; i < 2; i++) {
    const wx = (((480 + i * 860 + t * 42) % 2160) - 120) * s;
    const wy = (280 + i * 115 + Math.sin(t * 1.4 + i) * 10) * s;
    ctx.beginPath();
    ctx.moveTo(wx - 70 * s, wy);
    ctx.quadraticCurveTo(wx, wy - 14 * s, wx + 65 * s, wy);
    ctx.arc(wx + 65 * s, wy - 14 * s, 14 * s, Math.PI * 0.5, -Math.PI * 0.75, true);
    ctx.stroke();
  }
  ctx.restore();

  // 6. Cute distant soaring birds gliding across the open sky
  const birds = [
    { x: 380, y: 240, spd: 26, sc: 1.0 },
    { x: 455, y: 270, spd: 26, sc: 0.78 },
    { x: 1020, y: 175, spd: 22, sc: 0.92 },
    { x: 1380, y: 245, spd: 28, sc: 0.85 },
  ];
  birds.forEach((b, idx) => {
    const bx = (((b.x + t * b.spd) % 2100) - 90) * s;
    const by = (b.y + Math.sin(t * 2.1 + idx * 1.4) * 11) * s;
    const flap = Math.sin(t * 5.2 + idx * 1.7) * 9 * b.sc * s;
    const bw = 24 * b.sc * s;
    ctx.save();
    ctx.strokeStyle = '#1e3a8a';
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 4 * b.sc * s;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - bw, by - flap);
    ctx.quadraticCurveTo(bx - bw * 0.45, by - 11 * b.sc * s - flap * 0.5, bx, by);
    ctx.quadraticCurveTo(bx + bw * 0.45, by - 11 * b.sc * s - flap * 0.5, bx + bw, by - flap);
    ctx.stroke();
    ctx.restore();
  });

  // 7. Soft sparkling sky-breeze motes
  for (let i = 0; i < 14; i++) {
    const px = (((i * 227) % 1820) + 50 + Math.sin(t * 1.4 + i) * 28) * s;
    const py = (((i * 149) % 520) + 90 + Math.cos(t * 1.7 + i) * 18) * s;
    const glow = 0.3 + 0.45 * Math.sin(t * 2.8 + i);
    ctx.fillStyle = `rgba(255, 255, 255, ${glow})`;
    ctx.beginPath();
    ctx.arc(px, py, (4 + (i % 3) * 2.5) * s, 0, Math.PI * 2);
    ctx.fill();
  }

  // 8. Fluffy multi-layer cumulus cloud floor at the bottom horizon
  const backPuffs = [110, 340, 590, 860, 1130, 1390, 1650, 1870];
  ctx.fillStyle = '#dff2ff';
  backPuffs.forEach((px, idx) => {
    const r = (128 + (idx % 3) * 22) * s;
    ctx.beginPath();
    ctx.arc(px * s, h * 0.65 + (idx % 2) * 14 * s, r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Main cloud-floor gradient & front puffy ridge
  const cloudFloorGrad = ctx.createLinearGradient(0, h * 0.63, 0, h);
  cloudFloorGrad.addColorStop(0, '#ffffff');
  cloudFloorGrad.addColorStop(0.55, '#f2f9ff');
  cloudFloorGrad.addColorStop(1, '#dbeafe');
  ctx.fillStyle = cloudFloorGrad;
  ctx.fillRect(0, h * 0.65, w, h * 0.35);

  const frontPuffs = [70, 260, 470, 690, 910, 1140, 1360, 1580, 1810];
  ctx.fillStyle = '#ffffff';
  frontPuffs.forEach((px, idx) => {
    const r = (108 + (idx % 2) * 26) * s;
    ctx.beginPath();
    ctx.arc(px * s, h * 0.665 + ((idx + 1) % 2) * 10 * s, r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Subtle sky-blue cloud contour shading along mid-foreground
  ctx.fillStyle = 'rgba(186, 230, 253, 0.34)';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.ellipse((190 + i * 310) * s, h * 0.87 + (i % 2) * 24 * s, 185 * s, 44 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

// =========================================================================
// INDIVIDUAL & GLOBAL ANIMATION KINEMATICS
// =========================================================================

function computeSoloAnim(
  soloAnim: CatSoloAnimationId,
  i: number,
  t: number
): Partial<CatMotion> {
  const seed = i * 0.73;

  if (soloAnim === 'springWobble') {
    const cycle = 2.1;
    const phase = ((t + seed) % cycle + cycle) % cycle;
    const damp = Math.exp(-2.2 * phase);
    const dir = i % 2 === 0 ? 1 : -1;
    return {
      headAngleDeg: dir * 20 * damp * Math.sin(phase * 12),
      tailAngleDeg: dir * 28 * damp * Math.sin(phase * 9.5 - 0.5) + Math.sin(t * 2.8 + i) * 6,
      highlighted: phase < 0.45,
    };
  }

  if (soloAnim === 'bounceHop') {
    const local = (t * 1.9 + seed) % 1;
    const jump = Math.sin(local * Math.PI);
    const squash = local < 0.16 ? 1 - (0.16 - local) * 0.75 : 1;
    const sway = Math.floor(t * 1.9 + seed) % 2 === 0 ? 1 : -1;
    return {
      yOffset: -jump * 44,
      scaleY: squash,
      scaleX: 1 + (1 - squash) * 0.65,
      headAngleDeg: sway * 13 * jump,
      tailAngleDeg: -sway * 26 * Math.sin(local * Math.PI * 2),
      highlighted: jump > 0.72,
    };
  }

  if (soloAnim === 'peekaboo') {
    const cycle = 2.8;
    const phase = ((t + seed) % cycle + cycle) % cycle;
    if (phase < 0.85) {
      return {
        headDropY: Math.sin((phase / 0.85) * Math.PI) * 55,
        tailAngleDeg: Math.sin(t * 4.5 + i) * 14,
      };
    }
    if (phase < 1.8) {
      const popT = phase - 0.85;
      const damp = Math.exp(-3 * popT);
      return {
        yOffset: -Math.sin(Math.min(1, popT * 3) * Math.PI) * 32,
        headAngleDeg: 18 * damp * Math.sin(popT * 14),
        tailAngleDeg: -28 * damp * Math.sin(popT * 11),
        speechText: popT < 0.6 ? 'Achou!' : undefined,
        highlighted: popT < 0.6,
      };
    }
    return { tailAngleDeg: Math.sin(t * 3 + i) * 10 };
  }

  if (soloAnim === 'jellyGroove') {
    const beat = t * 4.2 + seed;
    const squish = Math.sin(beat);
    return {
      scaleX: 1 + squish * 0.12,
      scaleY: 1 - squish * 0.11,
      xOffset: Math.cos(beat * 0.5) * 12,
      headAngleDeg: Math.cos(beat * 0.5) * 16,
      tailAngleDeg: Math.sin(beat) * 32,
    };
  }

  if (soloAnim === 'acrobatSpin') {
    const cycle = 2.6;
    const phase = ((t + seed) % cycle + cycle) % cycle;
    if (phase < 1.1) {
      const p = phase / 1.1;
      const jump = Math.sin(p * Math.PI);
      const dir = i % 2 === 0 ? 1 : -1;
      return {
        yOffset: -jump * 95,
        bodyRotationRad: dir * easeInOutCubic(p) * Math.PI * 2,
        headAngleDeg: dir * 12,
        tailAngleDeg: -dir * 32,
        highlighted: true,
        speechText: p > 0.35 && p < 0.75 ? 'Uhuu!' : undefined,
      };
    }
    const landT = phase - 1.1;
    const sq = landT < 0.22 ? 1 - Math.sin((landT / 0.22) * Math.PI) * 0.16 : 1;
    return {
      scaleY: sq,
      scaleX: 1 + (1 - sq) * 0.65,
      tailAngleDeg: Math.sin(t * 5 + i) * 18,
    };
  }

  if (soloAnim === 'sideShuffle') {
    const sway = Math.sin(t * 3.8 + seed);
    return {
      xOffset: sway * 24,
      yOffset: -Math.abs(Math.cos(t * 3.8 + seed)) * 18,
      headAngleDeg: sway * 16,
      tailAngleDeg: -sway * 30,
    };
  }

  if (soloAnim === 'sleepyNod') {
    const breath = Math.sin(t * 1.8 + seed);
    return {
      scaleY: 1 + breath * 0.04,
      scaleX: 1 - breath * 0.03,
      headAngleDeg: Math.sin(t * 1.2 + seed) * 10,
      tailAngleDeg: Math.sin(t * 1.4 + seed) * 8,
      blink: true,
      sleepZzz: true,
    };
  }

  if (soloAnim === 'discoSpin') {
    const beat = t * 5.0 + seed;
    const step = Math.sin(beat);
    const bounce = Math.abs(Math.cos(beat));
    return {
      xOffset: step * 20,
      yOffset: -bounce * 28,
      headAngleDeg: step * 20,
      tailAngleDeg: -step * 34,
      scaleX: 1 + bounce * 0.06,
      scaleY: 1 - bounce * 0.06,
      highlighted: bounce > 0.78,
      speechText: Math.sin(t * 1.6 + i * 1.9) > 0.92 ? 'Yeah!' : undefined,
    };
  }

  if (soloAnim === 'trampolineJump') {
    const local = (t * 1.55 + seed) % 1;
    if (local < 0.22) {
      const sq = Math.sin((local / 0.22) * Math.PI);
      return {
        yOffset: sq * 12,
        scaleY: 1 - sq * 0.22,
        scaleX: 1 + sq * 0.2,
        tailAngleDeg: -sq * 22,
      };
    }
    const airP = (local - 0.22) / 0.78;
    const jump = Math.sin(airP * Math.PI);
    return {
      yOffset: -jump * 112,
      scaleY: 1 + jump * 0.08,
      scaleX: 1 - jump * 0.06,
      headAngleDeg: Math.sin(airP * Math.PI * 2) * 14,
      tailAngleDeg: Math.cos(airP * Math.PI * 2) * 30,
      highlighted: jump > 0.8,
      speechText: jump > 0.88 ? 'Boing!' : undefined,
    };
  }

  if (soloAnim === 'shyPeek') {
    const cycle = 3.1;
    const phase = ((t + seed) % cycle + cycle) % cycle;
    const dir = i % 2 === 0 ? 1 : -1;
    if (phase < 1.1) {
      const p = Math.sin((phase / 1.1) * Math.PI);
      return {
        headDropY: p * 46,
        headAngleDeg: dir * p * 18,
        tailAngleDeg: Math.sin(t * 4 + i) * 12,
      };
    }
    if (phase < 1.95) {
      const pop = (phase - 1.1) / 0.85;
      return {
        yOffset: -Math.sin(pop * Math.PI) * 24,
        headAngleDeg: -dir * 16 * Math.sin(pop * Math.PI * 2),
        tailAngleDeg: dir * 28 * Math.sin(pop * Math.PI * 2),
        blink: pop < 0.35,
        speechText: pop > 0.35 && pop < 0.8 ? 'Oi!' : undefined,
        highlighted: true,
      };
    }
    return {
      headAngleDeg: Math.sin(t * 2.4 + i) * 8,
      tailAngleDeg: Math.sin(t * 3.6 + i) * 16,
    };
  }

  if (soloAnim === 'sillyWiggle') {
    const fast = t * 6.2 + seed;
    const slow = t * 2.2 + seed;
    return {
      xOffset: Math.sin(slow) * 14,
      yOffset: -Math.abs(Math.sin(fast * 0.5)) * 22,
      bodyRotationRad: Math.sin(fast) * 0.14,
      headAngleDeg: Math.sin(fast) * 22,
      tailAngleDeg: -Math.cos(fast) * 36,
      scaleX: 1 + Math.sin(fast) * 0.08,
      scaleY: 1 - Math.sin(fast) * 0.07,
    };
  }

  // rocketHop
  const cycle = 3.0;
  const phase = ((t + seed) % cycle + cycle) % cycle;
  if (phase < 0.6) {
    return {
      xOffset: Math.sin(phase * 48) * 5,
      scaleY: 0.9,
      scaleX: 1.08,
      tailAngleDeg: Math.sin(phase * 30) * 20,
    };
  }
  if (phase < 1.9) {
    const p = (phase - 0.6) / 1.3;
    const height = Math.sin(p * Math.PI);
    return {
      yOffset: -height * 125,
      headAngleDeg: Math.sin(p * Math.PI * 2) * 10,
      tailAngleDeg: Math.sin(p * 18) * 24,
      rocketTrail: p < 0.55,
      speechText: p < 0.45 ? 'Zoom!' : undefined,
      highlighted: true,
    };
  }
  return { tailAngleDeg: Math.sin(t * 3 + i) * 10 };
}

export function computeCatMotions(
  cats: WobbleCatConfig[],
  format: AnimationFormatId,
  t: number,
  durationSec: number,
  pokes: Record<string, PokeImpulse> = {}
): CatMotion[] {
  const n = cats.length;
  return cats.map((cat, i) => {
    const blinkCycle = (t + i * 1.37) % 4.3;
    let blink = blinkCycle > 4.12;

    let xOffset = 0;
    let yOffset = 0;
    let headAngleDeg = 0;
    let tailAngleDeg = 0;
    let scaleX = 1;
    let scaleY = 1;
    let bodyRotationRad = 0;
    let headDropY = 0;
    let opacity = 1;
    let speechText: string | undefined;
    let sleepZzz = false;
    let rocketTrail = false;
    let highlighted = false;

    if (format === 'randomMix') {
      const solo = computeSoloAnim(cat.soloAnim, i, t);
      xOffset = solo.xOffset ?? 0;
      yOffset = solo.yOffset ?? 0;
      headAngleDeg = solo.headAngleDeg ?? 0;
      tailAngleDeg = solo.tailAngleDeg ?? 0;
      scaleX = solo.scaleX ?? 1;
      scaleY = solo.scaleY ?? 1;
      bodyRotationRad = solo.bodyRotationRad ?? 0;
      headDropY = solo.headDropY ?? 0;
      if (solo.blink !== undefined) blink = solo.blink;
      speechText = solo.speechText;
      sleepZzz = Boolean(solo.sleepZzz);
      rocketTrail = Boolean(solo.rocketTrail);
      highlighted = Boolean(solo.highlighted);
    } else if (format === 'wobbleParade') {
      const cycle = 2.4;
      const phase = ((t - i * 0.14) % cycle + cycle) % cycle;
      const damp = Math.exp(-2.1 * phase);
      const dir = i % 2 === 0 ? 1 : -1;
      headAngleDeg = dir * 18 * damp * Math.sin(phase * 11.5);
      tailAngleDeg = dir * 27 * damp * Math.sin(phase * 9.5 - 0.55) + Math.sin(t * 2.4 + i) * 5;
      highlighted = phase < 0.55;
    } else if (format === 'musicalBounce') {
      const beat = t * 2.0;
      const local = (beat + i * 0.25) % 1;
      const jump = Math.sin(local * Math.PI);
      yOffset = -jump * 42;
      const squash = local < 0.15 ? 1 - (0.15 - local) * 0.7 : 1;
      scaleY = squash;
      scaleX = 1 + (1 - squash) * 0.6;
      const swayDir = Math.floor(beat + i * 0.25) % 2 === 0 ? 1 : -1;
      headAngleDeg = swayDir * 12 * Math.sin(local * Math.PI);
      tailAngleDeg = -swayDir * 24 * Math.sin(local * Math.PI * 2);
      highlighted = jump > 0.7;
    } else if (format === 'peekabooBox') {
      const cycle = 3.2;
      const phase = ((t - i * 0.18) % cycle + cycle) % cycle;
      if (phase < 0.9) {
        const p = Math.sin((phase / 0.9) * Math.PI);
        headDropY = p * 54;
        headAngleDeg = Math.sin(phase * 8) * 4;
        tailAngleDeg = Math.sin(t * 4 + i) * 12;
      } else if (phase < 1.9) {
        const popT = phase - 0.9;
        const damp = Math.exp(-3.2 * popT);
        yOffset = -Math.sin(Math.min(1, popT * 3) * Math.PI) * 34;
        headAngleDeg = (i % 2 === 0 ? 1 : -1) * 19 * damp * Math.sin(popT * 14);
        tailAngleDeg = (i % 2 === 0 ? -1 : 1) * 30 * damp * Math.sin(popT * 12);
        if (popT < 0.7) {
          speechText = i % 2 === 0 ? 'Achou!' : getPetSpeech(cat.species);
          highlighted = true;
        }
      } else {
        tailAngleDeg = Math.sin(t * 3 + i) * 8;
      }
    } else if (format === 'congaWave') {
      const wave = Math.sin(t * 3.6 - i * 0.65);
      xOffset = wave * 18;
      yOffset = -Math.abs(Math.cos(t * 3.6 - i * 0.65)) * 20;
      headAngleDeg = wave * 17;
      tailAngleDeg = -wave * 32;
      scaleX = 1 + Math.abs(wave) * 0.04;
      scaleY = 1 - Math.abs(wave) * 0.04;
    } else if (format === 'magicEntrance') {
      const entranceSpan = Math.min(durationSec * 0.65, n * 1.1);
      const enterStart = (i / Math.max(1, n)) * entranceSpan;
      const dt = t - enterStart;
      if (dt < 0) {
        opacity = 0;
        yOffset = 80;
      } else if (dt < 0.85) {
        const p = dt / 0.85;
        const easeOut = 1 - Math.pow(1 - p, 3);
        opacity = clamp(p * 2.5, 0, 1);
        xOffset = (1 - easeOut) * -140;
        yOffset = -Math.sin(p * Math.PI) * 55;
        headAngleDeg = 22 * Math.exp(-2.8 * dt) * Math.sin(dt * 15);
        tailAngleDeg = 32 * Math.exp(-2.2 * dt) * Math.sin(dt * 12);
        speechText = getPetSpeech(cat.species);
        highlighted = true;
      } else {
        headAngleDeg = Math.sin(t * 3.2 + i) * 10;
        tailAngleDeg = Math.sin(t * 4.5 + i) * 20;
        if (dt < 1.5) speechText = cat.name;
      }
    } else if (format === 'confettiParty') {
      const fast = t * 4.8 + i * 0.8;
      yOffset = -Math.abs(Math.sin(fast)) * 36;
      headAngleDeg = Math.sin(fast * 0.8) * 19;
      tailAngleDeg = Math.cos(fast * 1.2) * 34;
      scaleY = 0.94 + Math.abs(Math.sin(fast)) * 0.1;
      scaleX = 1.06 - Math.abs(Math.sin(fast)) * 0.08;
      if (Math.sin(t * 2 + i * 2.1) > 0.85) {
        speechText = getPetSpeech(cat.species);
      }
      highlighted = Math.abs(Math.sin(fast)) > 0.85;
    } else if (format === 'acrobatFlip') {
      const s = computeSoloAnim('acrobatSpin', i, t);
      yOffset = s.yOffset ?? 0;
      bodyRotationRad = s.bodyRotationRad ?? 0;
      headAngleDeg = s.headAngleDeg ?? 0;
      tailAngleDeg = s.tailAngleDeg ?? 0;
      scaleX = s.scaleX ?? 1;
      scaleY = s.scaleY ?? 1;
      speechText = s.speechText;
      highlighted = Boolean(s.highlighted);
    } else if (format === 'jellyGroove') {
      const s = computeSoloAnim('jellyGroove', i, t);
      xOffset = s.xOffset ?? 0;
      headAngleDeg = s.headAngleDeg ?? 0;
      tailAngleDeg = s.tailAngleDeg ?? 0;
      scaleX = s.scaleX ?? 1;
      scaleY = s.scaleY ?? 1;
    } else if (format === 'sleepyBlink') {
      const s = computeSoloAnim('sleepyNod', i, t);
      headAngleDeg = s.headAngleDeg ?? 0;
      tailAngleDeg = s.tailAngleDeg ?? 0;
      scaleX = s.scaleX ?? 1;
      scaleY = s.scaleY ?? 1;
      blink = true;
      sleepZzz = true;
    } else if (format === 'rocketLaunch') {
      const s = computeSoloAnim('rocketHop', i, t);
      xOffset = s.xOffset ?? 0;
      yOffset = s.yOffset ?? 0;
      headAngleDeg = s.headAngleDeg ?? 0;
      tailAngleDeg = s.tailAngleDeg ?? 0;
      scaleX = s.scaleX ?? 1;
      scaleY = s.scaleY ?? 1;
      rocketTrail = Boolean(s.rocketTrail);
      speechText = s.speechText;
      highlighted = Boolean(s.highlighted);
    } else if (format === 'trampolineParty') {
      const s = computeSoloAnim('trampolineJump', i, t);
      yOffset = s.yOffset ?? 0;
      headAngleDeg = s.headAngleDeg ?? 0;
      tailAngleDeg = s.tailAngleDeg ?? 0;
      scaleX = s.scaleX ?? 1;
      scaleY = s.scaleY ?? 1;
      speechText = s.speechText;
      highlighted = Boolean(s.highlighted);
    } else if (format === 'discoDance') {
      const s = computeSoloAnim('discoSpin', i, t);
      xOffset = s.xOffset ?? 0;
      yOffset = s.yOffset ?? 0;
      headAngleDeg = s.headAngleDeg ?? 0;
      tailAngleDeg = s.tailAngleDeg ?? 0;
      scaleX = s.scaleX ?? 1;
      scaleY = s.scaleY ?? 1;
      speechText = s.speechText;
      highlighted = Boolean(s.highlighted);
    } else if (format === 'safariMarch') {
      const march = t * 4.4 - i * 0.45;
      const step = Math.sin(march);
      xOffset = step * 22;
      yOffset = -Math.abs(Math.sin(march * 2)) * 22;
      bodyRotationRad = step * 0.08;
      headAngleDeg = step * 16;
      tailAngleDeg = -step * 32;
      highlighted = Math.abs(Math.sin(march * 2)) > 0.88;
      if (Math.sin(t * 1.4 + i * 2.3) > 0.94) {
        speechText = getPetSpeech(cat.species);
      }
    } else if (format === 'rainbowPop') {
      const cycle = 3.2;
      const phase = ((t - i * 0.22) % cycle + cycle) % cycle;
      if (phase < 0.9) {
        const p = phase / 0.9;
        const pop = Math.sin(p * Math.PI);
        yOffset = -pop * 78;
        scaleY = 1 + pop * 0.1;
        scaleX = 1 - pop * 0.06;
        headAngleDeg = (i % 2 === 0 ? 1 : -1) * 18 * pop;
        tailAngleDeg = (i % 2 === 0 ? -1 : 1) * 32 * pop;
        highlighted = true;
        if (p > 0.25 && p < 0.75) {
          speechText = getPetSpeech(cat.species);
        }
      } else {
        headAngleDeg = Math.sin(t * 2.5 + i) * 7;
        tailAngleDeg = Math.cos(t * 3.2 + i) * 14;
      }
    }

    const poke = pokes[cat.id];
    if (poke) {
      const pdt = t - poke.startTime;
      if (pdt >= 0 && pdt < 2.2) {
        const damp = Math.exp(-2.6 * pdt);
        headAngleDeg += poke.dir * 22 * poke.power * damp * Math.sin(pdt * 15);
        tailAngleDeg += poke.dir * 34 * poke.power * damp * Math.sin(pdt * 11 - 0.5);
      }
    }

    return {
      xOffset,
      yOffset,
      headAngleDeg: clamp(headAngleDeg, -26, 26),
      tailAngleDeg: clamp(tailAngleDeg, -42, 42),
      scaleX,
      scaleY,
      bodyRotationRad,
      headDropY,
      opacity,
      blink,
      speechText,
      sleepZzz,
      rocketTrail,
      highlighted,
    };
  });
}

// =========================================================================
// STAGE LAYOUT FOR 1 TO 12 CATS
// =========================================================================

export interface CatPlacement {
  cx: number;
  baseY: number;
  scale: number;
}

export function computeStageLayout(
  count: number,
  w: number,
  h: number,
  scenario?: ScenarioId
): CatPlacement[] {
  if (scenario === 'petShelter') {
    const { cubbies } = computePetShelterCubbies(count, w, h);
    return cubbies.slice(0, count).map((cb) => ({
      cx: cb.cx,
      baseY: cb.baseY,
      scale: cb.petScale,
    }));
  }
  if (scenario === 'chickenCoop') {
    const { cubbies } = computeChickenCoopNests(count, w, h);
    return cubbies.slice(0, count).map((cb) => ({
      cx: cb.cx,
      baseY: cb.baseY,
      scale: cb.petScale,
    }));
  }
  if (scenario === 'flowerGarden') {
    const spots = computeFlowerGardenSpots(count, w, h);
    return spots.slice(0, count).map((sp) => ({
      cx: sp.cx,
      baseY: sp.baseY,
      scale: sp.scale,
    }));
  }

  const s = w / 1920;
  const placements: CatPlacement[] = [];

  if (count <= 5) {
    const scaleMap: Record<number, number> = { 1: 2.35, 2: 1.95, 3: 1.72, 4: 1.5, 5: 1.3 };
    const catScale = (scaleMap[count] ?? 1.3) * s;
    const marginX = count === 1 ? w * 0.5 : w * (count === 2 ? 0.28 : 0.13);
    const usableW = w - marginX * 2;
    const baseY = h * 0.83;

    for (let i = 0; i < count; i++) {
      const cx = count === 1 ? w * 0.5 : marginX + (usableW * i) / (count - 1);
      placements.push({ cx, baseY, scale: catScale });
    }
  } else {
    const topCount = Math.floor(count / 2);
    const botCount = count - topCount;
    const catScale = (count <= 8 ? 1.18 : 1.02) * s;
    const topY = h * 0.67;
    const botY = h * 0.9;

    const topMargin = w * (topCount <= 3 ? 0.22 : 0.14);
    const topUsable = w - topMargin * 2;
    for (let i = 0; i < topCount; i++) {
      const cx = topCount === 1 ? w * 0.5 : topMargin + (topUsable * i) / (topCount - 1);
      placements.push({ cx, baseY: topY, scale: catScale * 0.92 });
    }

    const botMargin = w * (botCount <= 3 ? 0.2 : 0.11);
    const botUsable = w - botMargin * 2;
    for (let i = 0; i < botCount; i++) {
      const cx = botCount === 1 ? w * 0.5 : botMargin + (botUsable * i) / (botCount - 1);
      placements.push({ cx, baseY: botY, scale: catScale });
    }
  }

  return placements;
}

// =========================================================================
// PARTICLES / OVERLAYS / 3D INTRO SEQUENCE + FULL VIDEO FRAME RENDER
// =========================================================================

function drawPartyParticles(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const s = w / 1920;
  const colors = ['#f0527f', '#fbbf24', '#38bdf8', '#4ade80', '#b9a3f2'];
  for (let i = 0; i < 36; i++) {
    const px = (((i * 257) % 1880) + 20 + Math.sin(t * 2 + i) * 35) * s;
    const py = ((t * (110 + (i % 4) * 35) + i * 90) % (h + 60 * s)) - 30 * s;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(t * 3 + i);
    ctx.fillStyle = colors[i % colors.length];
    if (i % 3 === 0) {
      ctx.beginPath();
      ctx.arc(0, 0, 8 * s, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-10 * s, -5 * s, 20 * s, 10 * s);
    }
    ctx.restore();
  }
}

function drawDiscoLights(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const s = w / 1920;
  const beams = [
    { x: w * 0.22, col: 'rgba(244, 114, 182, 0.22)', speed: 1.4 },
    { x: w * 0.5, col: 'rgba(56, 189, 248, 0.22)', speed: -1.2 },
    { x: w * 0.78, col: 'rgba(250, 204, 21, 0.22)', speed: 1.6 },
  ];
  beams.forEach((b, idx) => {
    const sway = Math.sin(t * b.speed + idx * 1.4) * 260 * s;
    ctx.save();
    ctx.fillStyle = b.col;
    ctx.beginPath();
    ctx.moveTo(b.x - 28 * s, 0);
    ctx.lineTo(b.x + 28 * s, 0);
    ctx.lineTo(b.x + sway + 240 * s, h * 0.92);
    ctx.lineTo(b.x + sway - 240 * s, h * 0.92);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });
}

function drawBadgeLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  y: number,
  bgColor: string,
  textColor: string,
  s: number,
  highlighted: boolean
) {
  ctx.save();
  ctx.font = `700 ${Math.round(30 * s)}px "Fredoka", sans-serif`;
  const metrics = ctx.measureText(text);
  const padX = 24 * s;
  const boxW = Math.max(66 * s, metrics.width + padX * 2);
  const boxH = 48 * s;

  if (highlighted) {
    ctx.translate(cx, y);
    ctx.scale(1.12, 1.12);
    ctx.translate(-cx, -y);
  }

  ctx.fillStyle = bgColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5 * s;
  roundedRectPath(ctx, cx - boxW / 2, y - boxH / 2, boxW, boxH, 24 * s);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, y + 1 * s);
  ctx.restore();
}

function draw3DSpotlightRings(ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number, t: number) {
  ctx.save();
  const glow = ctx.createRadialGradient(cx, cy, 40 * s, cx, cy, 420 * s);
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
  glow.addColorStop(0.6, 'rgba(253, 224, 71, 0.16)');
  glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, 420 * s, 0, Math.PI * 2);
  ctx.fill();

  // Twinkling stars around the 3D spinning cat
  const starColors = ['#fbbf24', '#f0527f', '#38bdf8', '#7fd8b6'];
  for (let i = 0; i < 8; i++) {
    const a = t * 1.4 + (i * Math.PI * 2) / 8;
    const rx = cx + Math.cos(a) * 320 * s;
    const ry = cy + Math.sin(a) * 190 * s - 40 * s;
    const rad = (11 + 4 * Math.sin(t * 5 + i)) * s;
    ctx.fillStyle = starColors[i % starColors.length];
    ctx.beginPath();
    ctx.arc(rx, ry, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

interface PyramidSpot {
  cx: number;
  baseY: number;
  scale: number;
  localX: number;
  localZ: number;
}

function computePyramidLayout(count: number, w: number, h: number): PyramidSpot[] {
  const s = w / 1920;
  // Build cheerful tiered rows from bottom to apex!
  let rows: number[];
  if (count <= 3) rows = [count];
  else if (count === 4) rows = [3, 1];
  else if (count === 5) rows = [3, 2];
  else if (count === 6) rows = [3, 2, 1];
  else if (count === 7) rows = [4, 2, 1];
  else if (count === 8) rows = [4, 3, 1];
  else if (count === 9) rows = [4, 3, 2];
  else if (count === 10) rows = [4, 3, 2, 1];
  else if (count === 11) rows = [5, 3, 2, 1];
  else rows = [5, 4, 2, 1]; // 12!

  const spots: PyramidSpot[] = [];
  const bottomY = h * 0.91;
  const rowGap = rows.length >= 4 ? 105 * s : 128 * s;
  const petScale = (count <= 4 ? 1.48 : count <= 8 ? 1.15 : 0.96) * s;
  const spacing = (count <= 6 ? 255 : 225) * s;

  rows.forEach((rowCount, rIdx) => {
    const rowY = bottomY - rIdx * rowGap;
    const rowZ = (rows.length - 1 - rIdx) * 32 - 30;
    const totalW = (rowCount - 1) * spacing;
    for (let c = 0; c < rowCount; c++) {
      const localX = -totalW / 2 + c * spacing;
      spots.push({
        cx: w * 0.5 + localX,
        baseY: rowY,
        scale: petScale * (1 - rIdx * 0.04),
        localX,
        localZ: rowZ,
      });
    }
  });
  return spots;
}

function drawConfettiBurst(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  elapsed: number,
  duration = 3.2
) {
  if (elapsed < 0 || elapsed > duration) return;
  const s = w / 1920;
  const p = clamp(elapsed / duration, 0, 1);
  const fade = p > 0.72 ? 1 - (p - 0.72) / 0.28 : 1;
  const colors = ['#f0527f', '#fbbf24', '#38bdf8', '#22c55e', '#a855f7', '#fb923c'];

  ctx.save();
  ctx.globalAlpha = fade;
  for (let i = 0; i < 64; i++) {
    const angle = (i / 64) * Math.PI * 2 + (i % 5) * 0.23;
    const speed = (480 + (i % 7) * 145) * s;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed - 420 * s;
    const px = w * 0.5 + vx * elapsed * 0.85;
    const py = h * 0.52 + vy * elapsed * 0.72 + 520 * s * elapsed * elapsed;
    const rot = elapsed * (4 + (i % 5)) + i;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.fillStyle = colors[i % colors.length];
    if (i % 3 === 0) {
      ctx.beginPath();
      ctx.arc(0, 0, 10 * s, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-13 * s, -6 * s, 26 * s, 12 * s);
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawCountingHudBadge(
  ctx: CanvasRenderingContext2D,
  arrivedCount: number,
  totalCount: number,
  isGoldenTurn: boolean,
  isBabyTurn: boolean,
  w: number,
  s: number
) {
  ctx.save();
  const x = w - 210 * s;
  const y = 92 * s;
  ctx.fillStyle = isGoldenTurn ? '#fef08a' : 'rgba(255,255,255,0.94)';
  ctx.strokeStyle = isGoldenTurn ? '#d97706' : '#f0527f';
  ctx.lineWidth = 5 * s;
  roundedRectPath(ctx, x - 155 * s, y - 44 * s, 310 * s, 88 * s, 44 * s);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.font = `700 ${Math.round(38 * s)}px "Fredoka", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const suffix = isGoldenTurn ? ' · Ouro!' : isBabyTurn ? ' · Bebê!' : '';
  ctx.fillText(`${arrivedCount} / ${totalCount}${suffix}`, x, y + 2 * s);
  ctx.restore();
}

export function renderVideoFrame(
  ctx: CanvasRenderingContext2D,
  config: VideoConfig,
  t: number,
  w = 1920,
  h = 1080,
  pokes: Record<string, PokeImpulse> = {}
) {
  const s = w / 1920;
  const activeCats = config.cats.slice(0, config.catCount);

  const speedMult =
    config.animSpeed === 'slow' ? 0.45 : config.animSpeed === 'gentle' ? 0.7 : 1.0;
  const animT = t * speedMult;
  const beatSec = getMusicBeatSec(config.musicStyle ?? 'playful', config.animSpeed ?? 'gentle');
  const beatIndex = Math.floor(t / beatSec);
  const beatPhase = (t % beatSec) / beatSec;
  const beatHit = Math.pow(1 - beatPhase, 2);

  const isShelter = config.scenario === 'petShelter';
  const isCoop = config.scenario === 'chickenCoop';
  const isFlowerGarden = config.scenario === 'flowerGarden';
  const shelterOpenP = isShelter ? easeInOutCubic(clamp((t - 0.14) / 0.72, 0, 1)) : 1;

  // Timeline: Entry (1-12) -> Beat Dance -> Finale (Synced Dance + Pyramid + Orbit Camera + Wave)
  const useFinale = Boolean(config.finaleSequence) && config.durationSec >= 12;
  const finaleDur = useFinale ? Math.min(11.5, Math.max(5.5, config.durationSec * 0.25)) : 0;
  const finaleStart = config.durationSec - finaleDur;
  const inFinale = useFinale && t >= finaleStart;
  const finaleElapsed = inFinale ? t - finaleStart : 0;

  const finaleDanceEnd = finaleDur * 0.38;
  const inPyramidPhase = inFinale && finaleElapsed >= finaleDanceEnd;
  const pyramidBlend = inPyramidPhase
    ? easeInOutCubic(clamp((finaleElapsed - finaleDanceEnd) / 0.85, 0, 1))
    : 0;
  const orbitP = inPyramidPhase
    ? clamp((finaleElapsed - finaleDanceEnd - 0.3) / Math.max(1.2, finaleDur - finaleDanceEnd - 1.6), 0, 1)
    : 0;
  const camYaw = orbitP > 0 && orbitP < 1 ? easeInOutCubic(orbitP) * Math.PI * 2 : 0;
  const panX = Math.sin(camYaw) * 230 * s;
  const inWaveClose = inFinale && finaleElapsed >= finaleDur * 0.66;
  const waveAlpha = inWaveClose ? clamp((finaleElapsed - finaleDur * 0.66) / 0.35, 0, 1) : 0;

  // 1. Scenario (passes panX for parallax camera orbit!)
  if (isShelter) {
    drawPetShelterBackdrop(ctx, w, h, animT, shelterOpenP);
    drawPetShelterCubbies(ctx, activeCats.length, w, h, shelterOpenP);
  } else if (isCoop) {
    drawChickenCoopBackdrop(ctx, w, h, animT);
    drawChickenCoopNests(ctx, activeCats.length, w, h);
  } else if (isFlowerGarden) {
    drawFlowerGardenBackdrop(ctx, w, h, animT);
    drawFlowerGardenBlooms(ctx, activeCats.length, w, h, animT);
  } else {
    drawScenario(ctx, config.scenario, w, h, animT, panX);
  }

  if (config.animationFormat === 'confettiParty') {
    drawPartyParticles(ctx, w, h, animT);
  } else if (config.animationFormat === 'discoDance') {
    drawDiscoLights(ctx, w, h, animT);
    drawPartyParticles(ctx, w, h, animT);
  } else if (config.animationFormat === 'rainbowPop') {
    drawPartyParticles(ctx, w, h, animT);
  }

  const placements = computeStageLayout(activeCats.length, w, h, config.scenario);
  const pyramidSpots = computePyramidLayout(activeCats.length, w, h);
  const motions = computeCatMotions(
    activeCats,
    config.animationFormat,
    animT,
    config.durationSec * speedMult,
    pokes
  );

  // Order of 1..N presentation: start at introHeroIndex
  const startOffset = clamp(config.introHeroIndex ?? 0, 0, Math.max(0, activeCats.length - 1));
  const order: number[] = [];
  for (let offset = 0; offset < activeCats.length; offset++) {
    order.push((startOffset + offset) % activeCats.length);
  }

  const useJumpingEntry = Boolean(config.jumpingEntrance);
  const introStart = isShelter ? 0.92 : 0;
  const availIntro = Math.max(2, (useFinale ? finaleStart : config.durationSec) - introStart - 0.8);
  const hasSequencedEntry = config.enable3DIntro || useJumpingEntry;
  const introSpan = config.enable3DIntro
    ? Math.max(
        Math.min(availIntro * 0.72, activeCats.length * 10),
        Math.min(availIntro * 0.85, activeCats.length * 1.8)
      )
    : useJumpingEntry
      ? Math.min(availIntro * 0.82, Math.max(2.6, activeCats.length * 0.75))
      : 0;

  const perCatDuration = activeCats.length > 0 ? introSpan / activeCats.length : 0;
  const introElapsed = t - introStart;

  let active3DIndex: number | null = null;
  let active3DLocalT = 0;
  let currentStepIdx = -1;

  if (hasSequencedEntry && introElapsed >= 0 && introElapsed < introSpan && perCatDuration > 0) {
    currentStepIdx = Math.min(activeCats.length - 1, Math.floor(introElapsed / perCatDuration));
    if (config.enable3DIntro) {
      active3DIndex = order[currentStepIdx];
      active3DLocalT = introElapsed - currentStepIdx * perCatDuration;
    }
  }

  // Arrival timestamps for each pet
  const landedAt = new Array<number>(activeCats.length).fill(introStart);
  if (hasSequencedEntry) {
    order.forEach((catIdx, stepIdx) => {
      landedAt[catIdx] = config.enable3DIntro
        ? introStart + (stepIdx + 1) * perCatDuration
        : introStart + stepIdx * perCatDuration;
    });
  }

  const lastArrivalTime = introStart + introSpan;
  const confettiSince12th = hasSequencedEntry ? t - lastArrivalTime : -1;

  // Build render list so camera orbit can depth-sort!
  const renderItems: Array<{
    i: number;
    cat: WobbleCatConfig;
    cx: number;
    baseY: number;
    scale: number;
    zOrder: number;
    mo: CatMotion;
    justArrivedCount?: number;
  }> = [];

  for (let i = 0; i < activeCats.length; i++) {
    if (config.enable3DIntro) {
      if (i === active3DIndex || t < landedAt[i]) continue;
    } else if (useJumpingEntry) {
      if (t < landedAt[i]) continue;
    } else if (isShelter && shelterOpenP < 0.25) {
      continue;
    }

    const cat = activeCats[i];
    const basePl = placements[i];
    const mo: CatMotion = { ...motions[i], goldenSparkleT: t };

    let curCx = basePl.cx;
    let curBaseY = basePl.baseY;
    let curScale = basePl.scale;
    let zOrder = basePl.baseY;

    // Bouncy jump-in arc when entering without 3D spin (or snappy hop right when landing from 3D)
    let justArrivedCount: number | undefined;
    if (useJumpingEntry && !config.enable3DIntro) {
      const dtJump = t - landedAt[i];
      const jumpDur = Math.min(0.65, perCatDuration * 0.9);
      if (dtJump >= 0 && dtJump < jumpDur) {
        const p = dtJump / jumpDur;
        const ease = 1 - Math.pow(1 - p, 2);
        mo.xOffset += (1 - ease) * ((i % 2 === 0 ? -1 : 1) * 110);
        mo.yOffset = -Math.sin(p * Math.PI) * 165;
        mo.headAngleDeg = Math.sin(p * Math.PI * 2) * 16;
        mo.tailAngleDeg = Math.cos(p * Math.PI * 2) * 28;
        mo.highlighted = true;
        justArrivedCount = order.indexOf(i) + 1;
      } else if (dtJump >= jumpDur && dtJump < jumpDur + 0.25) {
        const sp = (dtJump - jumpDur) / 0.25;
        const sq = 1 - Math.sin(sp * Math.PI) * 0.18;
        mo.scaleY *= sq;
        mo.scaleX *= 1 + (1 - sq) * 0.7;
      }
    } else if (config.enable3DIntro) {
      const sinceLand = t - landedAt[i];
      if (sinceLand >= 0 && sinceLand < 0.42) {
        const p = sinceLand / 0.42;
        mo.yOffset -= Math.sin(p * Math.PI) * 55;
        const sq = 1 - Math.sin(p * Math.PI) * 0.15;
        mo.scaleY *= sq;
        mo.scaleX *= 1 + (1 - sq) * 0.65;
      }
    }

    // Beat-locked final dance + pyramid photo pose + 360 camera orbit + wave
    if (inFinale) {
      const dir = beatIndex % 2 === 0 ? 1 : -1;
      if (!inPyramidPhase) {
        // Synchronized beat-marked group dance!
        mo.xOffset = dir * 24 * Math.sin(beatPhase * Math.PI);
        mo.yOffset = -beatHit * 58;
        mo.scaleY = 1 - (1 - beatHit) * 0.08;
        mo.scaleX = 1 + (1 - beatHit) * 0.08;
        mo.headAngleDeg = dir * 18 * beatHit;
        mo.tailAngleDeg = -dir * 34 * Math.sin(beatPhase * Math.PI);
        mo.highlighted = beatHit > 0.68;
      } else {
        const pyr = pyramidSpots[i] ?? {
          cx: basePl.cx,
          baseY: basePl.baseY,
          scale: basePl.scale,
          localX: 0,
          localZ: 0,
        };
        const rx = pyr.localX * Math.cos(camYaw) - pyr.localZ * Math.sin(camYaw);
        const rz = pyr.localX * Math.sin(camYaw) + pyr.localZ * Math.cos(camYaw);
        const persp = 1 + rz / (980 * s);
        const targetCx = w * 0.5 + rx;
        const targetBaseY = pyr.baseY + rz * 0.09;
        const targetScale = pyr.scale * clamp(persp, 0.78, 1.18);

        curCx = lerp(basePl.cx, targetCx, pyramidBlend);
        curBaseY = lerp(basePl.baseY, targetBaseY, pyramidBlend);
        curScale = lerp(basePl.scale, targetScale, pyramidBlend);
        zOrder = targetBaseY + rz * 0.5;

        // Hop smoothly into pyramid formation, then smile & wave at camera!
        const hopIntoPose = pyramidBlend < 1 ? Math.sin(pyramidBlend * Math.PI) * 65 : 0;
        mo.xOffset = 0;
        mo.yOffset = -hopIntoPose - beatHit * (inWaveClose ? 14 : 26);
        mo.scaleX = (0.76 + 0.24 * Math.abs(Math.cos(camYaw))) * (1 + (1 - beatHit) * 0.04);
        mo.scaleY = 1 - (1 - beatHit) * 0.04;
        mo.headAngleDeg = dir * 9 * beatHit;
        mo.tailAngleDeg = Math.sin(t * 6 + i) * 20;
        mo.bodyRotationRad = 0;
        mo.headDropY = 0;
        mo.waveAmount = waveAlpha;
        if (inWaveClose && i === 0) {
          mo.speechText = 'Tchau!';
        }
      }
    }

    renderItems.push({
      i,
      cat,
      cx: curCx,
      baseY: curBaseY,
      scale: curScale,
      zOrder,
      mo,
      justArrivedCount,
    });
  }

  renderItems.sort((a, b) => a.zOrder - b.zOrder);

  const pendingLabels: Array<{
    text: string;
    cx: number;
    y: number;
    bg: string;
    fg: string;
    highlighted: boolean;
  }> = [];

  for (const item of renderItems) {
    const { i, cat, cx, baseY, scale, mo, justArrivedCount } = item;

    if (isShelter && shelterOpenP < 1) {
      const floorTopY = h * 0.675;
      ctx.save();
      ctx.translate(0, floorTopY);
      ctx.scale(1, 0.08 + 0.92 * shelterOpenP);
      ctx.translate(0, -floorTopY);
      drawWobbleCat(ctx, cat, cx, baseY, scale, mo);
      ctx.restore();
    } else {
      drawWobbleCat(ctx, cat, cx, baseY, scale, mo);
    }

    // Popping visual number above jumping pet on arrival (1..12)
    if (justArrivedCount !== undefined) {
      drawBadgeLabel(
        ctx,
        String(justArrivedCount),
        cx,
        baseY - 235 * scale,
        '#fbbf24',
        INK,
        s * 1.25,
        true
      );
    }

    // Always keep names clearly visible on screen!
    if (config.overlayMode !== 'none' && mo.opacity > 0.4 && shelterOpenP > 0.85) {
      const effScale = cat.isBaby ? scale * 0.68 : scale;
      const labelY = isShelter || isCoop
        ? baseY + 18 * s
        : baseY + 28 * effScale * 0.55 + 16 * s;

      const goldenBg = cat.isGolden ? '#fef08a' : '#ffffff';
      const nameTag = cat.isGolden ? `★ ${cat.name}` : cat.isBaby ? `Bebê ${cat.name}` : cat.name;

      if (config.overlayMode === 'names') {
        pendingLabels.push({
          text: nameTag,
          cx,
          y: labelY,
          bg: goldenBg,
          fg: INK,
          highlighted: Boolean(mo.highlighted),
        });
      } else if (config.overlayMode === 'counting') {
        pendingLabels.push({
          text: `${i + 1} · ${cat.name}`,
          cx,
          y: labelY,
          bg: mo.highlighted ? '#f0527f' : cat.isGolden ? '#fef08a' : '#fbbf24',
          fg: mo.highlighted ? '#ffffff' : INK,
          highlighted: Boolean(mo.highlighted),
        });
      } else if (config.overlayMode === 'colors') {
        pendingLabels.push({
          text: `${cat.name} · ${cat.colorLabel}`,
          cx,
          y: labelY,
          bg: cat.isGolden ? '#d97706' : cat.c1,
          fg: '#ffffff',
          highlighted: Boolean(mo.highlighted),
        });
      }
    }
  }

  pendingLabels.forEach((lbl) => {
    drawBadgeLabel(ctx, lbl.text, lbl.cx, lbl.y, lbl.bg, lbl.fg, s, lbl.highlighted);
  });

  // 3. Draw the currently featured 3D spinning cat on top of the stage
  if (active3DIndex !== null && activeCats[active3DIndex]) {
    const heroCat = activeCats[active3DIndex];
    const targetPl = placements[active3DIndex] ?? {
      cx: w * 0.5,
      baseY: h * 0.83,
      scale: 1.5 * s,
    };

    const spinPhaseEnd = perCatDuration * 0.72;
    const spinP = clamp(active3DLocalT / Math.max(0.1, spinPhaseEnd), 0, 1);
    const rotY = easeInOutCubic(spinP) * Math.PI * 2;
    const rotX = 0.14 + Math.sin(animT * 2.6) * 0.06;
    const headWobble = Math.sin(animT * 6.5) * 11;
    const tailWobble = Math.cos(animT * 7.2) * 17;

    const moveP =
      active3DLocalT > spinPhaseEnd
        ? easeInOutCubic(
            clamp(
              (active3DLocalT - spinPhaseEnd) / Math.max(0.1, perCatDuration - spinPhaseEnd),
              0,
              1
            )
          )
        : 0;

    const babyFactor = heroCat.isBaby ? 0.72 : 1.0;
    const startCx = w * 0.5;
    const startCy = h * 0.54;
    const startBoxSize = 680 * s * babyFactor;

    const endCy = targetPl.baseY - 115 * targetPl.scale * babyFactor;
    const endBoxSize = 270 * targetPl.scale * babyFactor;

    const curCx = lerp(startCx, targetPl.cx, moveP);
    const curCy = lerp(startCy, endCy, moveP) - Math.sin(moveP * Math.PI) * 115 * s;
    const curSize = lerp(startBoxSize, endBoxSize, moveP);

    if (moveP < 0.75) {
      draw3DSpotlightRings(ctx, curCx, curCy, s * (1 - moveP), animT);
    }

    const glCanvas = threeCatEngine.render(heroCat, rotY, rotX, headWobble, tailWobble);
    if (glCanvas) {
      ctx.drawImage(glCanvas, curCx - curSize / 2, curCy - curSize / 2, curSize, curSize);
    } else {
      const scaleCos = Math.cos(rotY);
      drawWobbleCat(ctx, heroCat, curCx, curCy + curSize * 0.35, (curSize / 260) * 0.9, {
        xOffset: 0,
        yOffset: 0,
        headAngleDeg: headWobble,
        tailAngleDeg: tailWobble,
        scaleX: Math.abs(scaleCos) < 0.15 ? 0.15 : Math.abs(scaleCos),
        scaleY: 1,
        bodyRotationRad: 0,
        headDropY: 0,
        opacity: 1,
        blink: false,
      });
    }

    if (moveP < 0.85) {
      ctx.save();
      ctx.globalAlpha = 1 - moveP;
      const badgeText = heroCat.isGolden
        ? `★ ${heroCat.name} Dourado!`
        : heroCat.isBaby
          ? `Bebê ${heroCat.name}!`
          : config.overlayMode === 'counting'
            ? `#${currentStepIdx + 1} · ${heroCat.name}`
            : `${heroCat.name} em 3D!`;
      drawBadgeLabel(
        ctx,
        badgeText,
        w * 0.5,
        h * 0.88,
        heroCat.isGolden ? '#fef08a' : '#ffffff',
        INK,
        s * 1.12,
        true
      );
      ctx.restore();
    }
  }

  // Visual 1-12 Counting HUD during jumping/3D entrance
  if (hasSequencedEntry && currentStepIdx >= 0 && introElapsed < introSpan) {
    const arrivingCat = activeCats[order[currentStepIdx]];
    drawCountingHudBadge(
      ctx,
      currentStepIdx + 1,
      activeCats.length,
      Boolean(arrivingCat?.isGolden),
      Boolean(arrivingCat?.isBaby),
      w,
      s
    );
  }

  // Confetti burst on the arrival of the 12th (last) animal!
  if (useJumpingEntry && confettiSince12th >= 0 && confettiSince12th <= 3.2) {
    drawConfettiBurst(ctx, w, h, confettiSince12th, 3.2);
    if (confettiSince12th < 2.2) {
      const pop = confettiSince12th < 0.25 ? 0.7 + 0.3 * (confettiSince12th / 0.25) : 1;
      ctx.save();
      ctx.translate(w * 0.5, 130 * s);
      ctx.scale(pop, pop);
      drawBadgeLabel(
        ctx,
        `${activeCats.length} / ${activeCats.length} · Turma Completa!`,
        0,
        0,
        '#fde047',
        INK,
        s * 1.35,
        true
      );
      ctx.restore();
    }
  }

  // Finale confetti + cheerful closing photo banner when everyone waves
  if (inWaveClose) {
    drawPartyParticles(ctx, w, h, animT);
    const waveBannerAlpha = clamp((finaleElapsed - finaleDur * 0.72) / 0.35, 0, 1);
    if (waveBannerAlpha > 0.05) {
      ctx.save();
      ctx.globalAlpha = waveBannerAlpha;
      drawBadgeLabel(
        ctx,
        'Foto da Turma · Tchauzinho!',
        w * 0.5,
        98 * s,
        '#ffffff',
        '#f0527f',
        s * 1.25,
        true
      );
      ctx.restore();
    }
  }

  // 3b. Opening pop-up puppy cover flap (first ~0.9s of Maquete Abrigo Pet)
  if (isShelter && shelterOpenP < 0.99) {
    drawPetShelterPopUpCover(ctx, w, h, shelterOpenP);
  }

  // 4. Optional Opening Title Card (first 2.8 seconds)
  if (config.showTitleCard && t < 2.8 && config.videoTitleText.trim()) {
    const fade = t < 2.2 ? Math.min(1, t / 0.35) : Math.max(0, 1 - (t - 2.2) / 0.6);
    ctx.save();
    ctx.globalAlpha = fade;
    const pop = t < 0.4 ? 0.8 + 0.2 * Math.sin((t / 0.4) * (Math.PI / 2)) : 1;
    ctx.translate(w * 0.5, 108 * s);
    ctx.scale(pop, pop);

    const text = config.videoTitleText.trim();
    ctx.font = `700 ${Math.round(56 * s)}px "Fredoka", sans-serif`;
    const tw = ctx.measureText(text).width;
    const bw = Math.min(w * 0.86, tw + 110 * s);
    const bh = 96 * s;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.strokeStyle = '#f0527f';
    ctx.lineWidth = 7 * s;
    roundedRectPath(ctx, -bw / 2, -bh / 2, bw, bh, 48 * s);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, 2 * s, bw - 60 * s);
    ctx.restore();
  }
}

// =========================================================================
// YOUTUBE KIDS THUMBNAIL RENDERER (1280 x 720)
// =========================================================================

export function renderThumbnailFrame(
  ctx: CanvasRenderingContext2D,
  thumb: ThumbnailConfig,
  videoConfig: VideoConfig,
  w = 1280,
  h = 720
) {
  const s = w / 1280;
  const activeCats = videoConfig.cats.slice(0, videoConfig.catCount);
  const heroIdx = clamp(thumb.heroCatIndex, 0, Math.max(0, activeCats.length - 1));
  const heroCat = activeCats[heroIdx] ?? activeCats[0];

  drawScenario(ctx, videoConfig.scenario, w, h, 2.0);
  if (videoConfig.scenario === 'petShelter') {
    const shelfCount =
      thumb.layout === 'fullParade' ? Math.min(6, activeCats.length) : 6;
    drawPetShelterCubbies(ctx, shelfCount, w, h, 1);
  } else if (videoConfig.scenario === 'chickenCoop') {
    const nestCount =
      thumb.layout === 'fullParade' ? Math.min(6, activeCats.length) : 6;
    drawChickenCoopNests(ctx, nestCount, w, h);
  } else if (videoConfig.scenario === 'flowerGarden') {
    drawFlowerGardenBackdrop(ctx, w, h, 2.0);
    const bloomCount =
      thumb.layout === 'fullParade' ? Math.min(6, activeCats.length) : 6;
    drawFlowerGardenBlooms(ctx, bloomCount, w, h, 2.0);
  }

  if (thumb.showSunburst) {
    ctx.save();
    ctx.translate(w * 0.5, h * 0.55);
    const rays = 16;
    for (let i = 0; i < rays; i++) {
      if (i % 2 !== 0) continue;
      const a0 = (i * Math.PI * 2) / rays;
      const a1 = ((i + 1) * Math.PI * 2) / rays;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, w * 1.1, a0, a1);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  const baseMotion = (headDeg: number, tailDeg: number, speech?: string): CatMotion => ({
    xOffset: 0,
    yOffset: 0,
    headAngleDeg: headDeg,
    tailAngleDeg: tailDeg,
    scaleX: 1,
    scaleY: 1,
    bodyRotationRad: 0,
    headDropY: 0,
    opacity: 1,
    blink: false,
    speechText: speech,
  });

  const heroSpeech = getPetSpeech(heroCat?.species);

  if (thumb.layout === 'giantCat' && heroCat) {
    drawWobbleCat(ctx, heroCat, w * 0.72, h * 0.94, 2.55 * s, baseMotion(-10, 22, heroSpeech), {
      stickerOutline: true,
    });
  } else if (thumb.layout === 'trioHero') {
    const trio = [
      activeCats[(heroIdx + 1) % activeCats.length] ?? heroCat,
      activeCats[(heroIdx + 2) % activeCats.length] ?? heroCat,
      heroCat,
    ];
    if (trio[0]) {
      drawWobbleCat(ctx, trio[0], w * 0.24, h * 0.88, 1.78 * s, baseMotion(-12, -22), {
        stickerOutline: true,
      });
    }
    if (trio[1]) {
      drawWobbleCat(ctx, trio[1], w * 0.76, h * 0.88, 1.78 * s, baseMotion(12, 24), {
        stickerOutline: true,
      });
    }
    if (trio[2]) {
      drawWobbleCat(ctx, trio[2], w * 0.5, h * 0.93, 2.2 * s, baseMotion(4, -14, heroSpeech), {
        stickerOutline: true,
      });
    }
  } else if (thumb.layout === 'mysteryChallenge' && heroCat) {
    drawWobbleCat(ctx, heroCat, w * 0.28, h * 0.9, 2.05 * s, baseMotion(11, -18), {
      stickerOutline: true,
    });
    const secondCat = activeCats[(heroIdx + 1) % activeCats.length] ?? heroCat;
    drawWobbleCat(ctx, secondCat, w * 0.74, h * 0.9, 2.1 * s, baseMotion(-8, 16), {
      stickerOutline: true,
      mysterySilhouette: true,
    });

    if (thumb.showArrow) {
      ctx.save();
      ctx.strokeStyle = '#ffffff';
      ctx.fillStyle = '#ff3b6b';
      ctx.lineWidth = 10 * s;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.42, h * 0.58);
      ctx.quadraticCurveTo(w * 0.52, h * 0.44, w * 0.59, h * 0.54);
      ctx.lineTo(w * 0.57, h * 0.48);
      ctx.moveTo(w * 0.59, h * 0.54);
      ctx.lineTo(w * 0.52, h * 0.56);
      ctx.stroke();
      ctx.restore();
    }
  } else {
    const showCats = activeCats.slice(0, 6);
    const isCubbyThumb =
      videoConfig.scenario === 'petShelter' ||
      videoConfig.scenario === 'chickenCoop' ||
      videoConfig.scenario === 'flowerGarden';
    const pls = computeStageLayout(
      showCats.length,
      w,
      isCubbyThumb ? h : h * 1.04,
      videoConfig.scenario
    );
    showCats.forEach((cat, idx) => {
      drawWobbleCat(
        ctx,
        cat,
        pls[idx].cx,
        pls[idx].baseY,
        pls[idx].scale * (isCubbyThumb ? 1.0 : 1.12),
        baseMotion(idx % 2 === 0 ? 10 : -10, idx % 2 === 0 ? -18 : 18),
        { stickerOutline: !isCubbyThumb }
      );
    });
  }

  if (thumb.showSparkles) {
    const stars = [
      { x: 110, y: 120, r: 22 },
      { x: 1155, y: 145, r: 26 },
      { x: 145, y: 540, r: 18 },
      { x: 1140, y: 520, r: 20 },
    ];
    stars.forEach((st) => {
      ctx.save();
      ctx.translate(st.x * s, st.y * s);
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4 * s;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = (i % 2 === 0 ? st.r : st.r * 0.45) * s;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
  }

  if (thumb.badge.trim()) {
    ctx.save();
    ctx.translate(166 * s, 68 * s);
    ctx.rotate(-0.05);
    ctx.font = `900 ${Math.round(28 * s)}px "Nunito", sans-serif`;
    const badgeText = thumb.badge.trim().toUpperCase();
    const bw = Math.max(176 * s, ctx.measureText(badgeText).width + 48 * s);
    const bh = 54 * s;

    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    roundedRectPath(ctx, -bw / 2 + 3 * s, -bh / 2 + 6 * s, bw, bh, 18 * s);
    ctx.fill();

    ctx.fillStyle = thumb.accentColor;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5 * s;
    roundedRectPath(ctx, -bw / 2, -bh / 2, bw, bh, 18 * s);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, 0, 1.5 * s);
    ctx.restore();
  }

  if (thumb.headline.trim()) {
    const rawUpper = thumb.headline.trim().toUpperCase();
    const words = rawUpper.split(/\s+/);
    const lines: string[] = [];
    if (words.length <= 2 || rawUpper.length <= 13) {
      lines.push(words.join(' '));
    } else {
      // Split into 2 balanced lines by character count
      let bestSplit = 1;
      let bestDiff = Infinity;
      for (let i = 1; i < words.length; i++) {
        const l1 = words.slice(0, i).join(' ');
        const l2 = words.slice(i).join(' ');
        const diff = Math.abs(l1.length - l2.length);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestSplit = i;
        }
      }
      lines.push(words.slice(0, bestSplit).join(' '));
      lines.push(words.slice(bestSplit).join(' '));
    }

    const isGiantLeft = thumb.layout === 'giantCat';
    const hasBadge = Boolean(thumb.badge.trim());
    const textX = isGiantLeft ? w * 0.29 : w * 0.5;
    const textY = isGiantLeft ? h * 0.45 : hasBadge ? h * 0.25 : h * 0.2;
    const maxBoxWidth = isGiantLeft ? w * 0.5 : w * 0.84;
    const userScale = clamp(thumb.headlineScale ?? 1, 0.65, 1.3);
    let fontSize = (isGiantLeft ? 74 : lines.length === 1 ? 82 : 70) * s * userScale;

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.miterLimit = 2;

    // Auto-fit font size cleanly so lines never stretch or clip horizontally
    ctx.font = `900 ${Math.round(fontSize)}px "Nunito", "Fredoka", sans-serif`;
    let widestLine = 0;
    for (const line of lines) {
      widestLine = Math.max(widestLine, ctx.measureText(line).width);
    }
    if (widestLine > maxBoxWidth && widestLine > 0) {
      fontSize = fontSize * (maxBoxWidth / widestLine);
    }

    // Clamp vertical height for multi-line titles so they don't collide with top badge or cats
    const maxBlockH = isGiantLeft ? h * 0.46 : h * 0.28;
    if (lines.length * fontSize * 1.12 > maxBlockH) {
      fontSize = maxBlockH / (lines.length * 1.12);
    }

    ctx.font = `900 ${Math.round(fontSize)}px "Nunito", "Fredoka", sans-serif`;
    const outlineWidth = Math.max(7 * s, Math.round(fontSize * 0.165));

    lines.forEach((line, idx) => {
      const ly = textY + (idx - (lines.length - 1) / 2) * (fontSize * 1.14);

      // Clean outer dark sticker border with soft drop shadow (no inner white stroke artifact)
      ctx.save();
      ctx.shadowColor = 'rgba(24, 12, 32, 0.52)';
      ctx.shadowBlur = 12 * s;
      ctx.shadowOffsetX = 3 * s;
      ctx.shadowOffsetY = 7 * s;
      ctx.strokeStyle = '#24192b';
      ctx.lineWidth = outlineWidth;
      ctx.strokeText(line, textX, ly);
      ctx.restore();

      // Solid high-contrast fill on top
      ctx.fillStyle = idx === 0 ? thumb.textColor : '#fde047';
      ctx.fillText(line, textX, ly);
    });
    ctx.restore();
  }
}
