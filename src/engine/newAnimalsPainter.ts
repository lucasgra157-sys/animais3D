import { AnimalSpecies, WobbleCatConfig } from '../types/studio';

const INK = '#3b3340';
const CHEEK = '#ff9bb4';

const WIDE_HEAD_VB: [number, number, number, number] = [10, 36, 220, 184];
const COMMON_HEAD_VB: [number, number, number, number] = [14, 60, 212, 160];
const WIDE_TAIL_VB: [number, number, number, number] = [34, 24, 172, 144];
const COMMON_TAIL_VB: [number, number, number, number] = [86, 24, 86, 142];

export interface NewAnimalShapeSpec {
  headSvgPath: string;
  tailSvgPath: string;
  headVb: [number, number, number, number];
  tailVb: [number, number, number, number];
}

export function resolveEffectiveColors(cfg: WobbleCatConfig): {
  c1: string;
  c2: string;
  tail: string;
} {
  if (!cfg.isGolden) {
    return { c1: cfg.c1, c2: cfg.c2, tail: cfg.tail };
  }
  return {
    c1: '#fbbf24',
    c2: '#b45309',
    tail: '#f59e0b',
  };
}

// SVG paths for 3D extrusion matching exact Canvas 2D geometry
const NEW_HEAD_SVG: Record<string, string> = {
  capybara:
    'M40 188L40 144Q40 106 72 104C64 90 68 74 80 76C90 78 92 92 88 103Q120 98 152 103C148 92 150 78 160 76C172 74 176 90 168 104Q200 106 200 144L200 188Q200 212 174 212L66 212Q40 212 40 188Z',
  jaguar:
    'M40 188L40 150Q40 128 48 118C38 102 44 74 64 76C78 78 84 94 86 104Q120 98 154 104C156 94 162 78 176 76C196 74 202 102 192 118Q200 128 200 150L200 188Q200 212 174 212L66 212Q40 212 40 188Z',
  toucan:
    'M44 188L44 150Q44 104 120 104Q196 104 196 150L196 188Q196 212 170 212L70 212Q44 212 44 188Z',
  blueMacaw:
    'M44 188L44 152Q44 108 100 104Q108 82 120 86Q132 82 140 104Q196 108 196 152L196 188Q196 212 170 212L70 212Q44 212 44 188Z',
  alligator:
    'M36 186Q34 152 44 132Q54 114 64 112Q70 86 88 90Q102 92 104 108Q120 104 136 108Q138 92 152 90Q170 86 176 112Q186 114 196 132Q206 152 204 186Q202 212 174 212L66 212Q38 212 36 186Z',
  coati:
    'M40 188L40 148Q40 124 48 114C40 96 46 72 66 74C80 76 86 92 88 104Q120 98 152 104C154 92 160 76 174 74C194 72 200 96 192 114Q200 124 200 148L200 188Q200 212 174 212L66 212Q40 212 40 188Z',
  anteater:
    'M42 188L42 148Q42 116 74 106C64 90 70 72 84 74C96 76 98 92 94 102Q120 98 146 102C142 92 144 76 156 74C170 72 176 90 166 106Q198 116 198 148L198 188Q198 212 172 212L68 212Q42 212 42 188Z',
  sloth:
    'M40 188L40 150Q40 102 120 102Q200 102 200 150L200 188Q200 212 172 212L68 212Q40 212 40 188Z',
  goldenLionTamarin:
    'M48 204Q30 198 30 176Q18 156 28 134Q22 108 44 96Q62 78 90 82Q120 72 150 82Q178 78 196 96Q218 108 212 134Q222 156 210 176Q210 198 192 204Q168 214 120 212Q72 214 48 204Z',
  parrot:
    'M44 188L44 152Q44 106 104 104Q112 80 124 88Q134 78 138 104Q196 106 196 152L196 188Q196 212 170 212L70 212Q44 212 44 188Z',
  pinkDolphin:
    'M38 186Q38 136 62 114Q88 94 120 94Q152 94 178 114Q202 136 202 186Q202 212 174 212L66 212Q38 212 38 186Z',
  armadillo:
    'M40 188L40 150Q40 120 56 108L48 76Q50 66 64 74L94 102Q120 98 146 102L176 74Q190 66 192 76L184 108Q200 120 200 150L200 188Q200 212 174 212L66 212Q40 212 40 188Z',
  elephant:
    'M40 188L40 174L22 168Q12 146 22 116Q30 92 54 96Q84 100 120 100Q156 100 186 96Q210 92 218 116Q228 146 218 168L200 174L200 188Q200 212 174 212L66 212Q40 212 40 188Z',
  penguin:
    'M42 188L42 152Q42 104 120 104Q198 104 198 152L198 188Q198 212 172 212L68 212Q42 212 42 188Z',
  polarBear:
    'M40 188L40 150Q40 126 48 116C36 100 42 74 64 74C78 74 84 90 86 104Q120 98 154 104C156 90 162 74 176 74C198 74 204 100 192 116Q200 126 200 150L200 188Q200 212 174 212L66 212Q40 212 40 188Z',
  zebra:
    'M42 188L42 146Q42 122 54 112L50 72Q54 62 68 72L92 100Q106 72 120 74Q134 72 148 100L172 72Q186 62 190 72L186 112Q198 122 198 146L198 188Q198 212 172 212L68 212Q42 212 42 188Z',
  monkey:
    'M42 188L42 158Q20 154 20 132Q20 110 44 114Q62 102 120 102Q178 102 196 114Q220 110 220 132Q220 154 198 158L198 188Q198 212 172 212L68 212Q42 212 42 188Z',
  bunny:
    'M42 188L42 152Q42 116 74 108Q64 62 74 42Q88 38 98 76L104 104Q120 102 136 104L142 76Q152 38 166 42Q176 62 166 108Q198 116 198 152L198 188Q198 212 172 212L68 212Q42 212 42 188Z',
  piggy:
    'M40 188L40 148Q40 124 48 114L40 80Q46 68 64 80L94 104Q120 100 146 104L176 80Q194 68 200 80L192 114Q200 124 200 148L200 188Q200 212 174 212L66 212Q40 212 40 188Z',
  cow:
    'M40 188L40 152Q22 146 24 128Q28 114 52 118Q66 106 80 104Q74 82 86 76Q96 82 96 102Q120 100 144 102Q144 82 154 76Q166 82 160 104Q174 106 188 118Q212 114 216 128Q218 146 200 152L200 188Q200 212 174 212L66 212Q40 212 40 188Z',
  sheep:
    'M42 188L42 154Q24 150 26 132Q28 118 46 122Q54 102 78 100Q98 84 120 90Q142 84 162 100Q186 102 194 122Q212 118 214 132Q216 150 198 154L198 188Q198 212 172 212L68 212Q42 212 42 188Z',
  fox:
    'M36 184L44 142L40 72Q42 62 56 72L98 105L142 105L184 72Q198 62 200 72L196 142L204 184Q202 212 172 212L68 212Q38 212 36 184Z',
  owl:
    'M42 188L42 148Q42 114 58 106L52 78Q58 70 76 86Q98 102 120 102Q142 102 164 86Q182 70 188 78L182 106Q198 114 198 148L198 188Q198 212 172 212L68 212Q42 212 42 188Z',
  turtle:
    'M44 188L44 152Q44 106 120 106Q196 106 196 152L196 188Q196 212 170 212L70 212Q44 212 44 188Z',
};

const NEW_TAIL_SVG: Record<string, string> = {
  capybara:
    'M114 158C108 138 110 118 122 114C134 114 136 138 130 158Z',
  jaguar:
    'M112 158C98 124 104 72 130 44C144 30 162 40 152 64C140 94 136 128 132 158Z',
  toucan:
    'M108 158C96 124 98 66 118 44C132 34 148 46 142 82C136 116 138 138 132 158Z',
  blueMacaw:
    'M108 158C88 120 82 54 106 32C120 22 138 30 144 44C158 34 170 50 154 88C144 114 142 136 132 158Z',
  alligator:
    'M110 158C92 126 94 74 122 44C138 28 154 36 146 62C138 92 138 126 132 158Z',
  coati:
    'M112 158C98 120 102 64 120 34C132 22 148 28 144 54C138 90 138 126 132 158Z',
  anteater:
    'M104 158C84 128 84 62 118 38C148 20 172 44 162 84C152 120 142 138 132 158Z',
  sloth:
    'M112 158C104 136 106 110 120 106C134 106 136 136 130 158Z',
  goldenLionTamarin:
    'M112 158C96 122 102 66 134 42C154 28 170 46 158 72C144 100 138 126 132 158Z',
  parrot:
    'M108 158C92 122 94 58 118 38C136 28 152 44 146 82C140 116 138 138 132 158Z',
  pinkDolphin:
    'M112 158C104 126 102 88 106 64C74 60 54 44 64 32C82 26 106 42 122 56C138 42 162 26 180 32C190 44 170 60 138 64C142 88 138 126 132 158Z',
  armadillo:
    'M112 158C102 126 104 82 124 62C138 50 152 60 144 86C136 112 136 134 132 158Z',
  elephant:
    'M114 158C108 132 110 100 122 80C132 68 144 76 138 96C132 116 134 138 130 158Z',
  penguin:
    'M110 158C100 132 104 94 122 86C140 94 142 132 132 158Z',
  polarBear:
    'M110 158C98 134 100 100 122 94C144 100 144 134 132 158Z',
  zebra:
    'M112 158C102 124 108 78 130 50C144 38 158 50 148 76C138 104 136 130 132 158Z',
  monkey:
    'M114 158C100 124 100 72 132 46C156 30 174 52 158 78C144 96 130 90 132 114C132 132 138 144 132 158Z',
  bunny:
    'M108 158C92 136 94 98 120 92C146 98 148 136 132 158Z',
  piggy:
    'M114 158C104 132 106 96 124 84C142 74 154 90 142 106C130 118 136 138 130 158Z',
  cow:
    'M114 158C106 126 110 86 128 58C140 44 154 56 144 80C134 106 134 132 130 158Z',
  sheep:
    'M108 158C94 134 98 96 122 90C146 96 148 134 132 158Z',
  fox:
    'M106 158C88 124 90 60 122 38C152 24 170 52 156 90C146 118 140 138 132 158Z',
  owl:
    'M108 158C96 128 100 78 122 64C144 78 146 128 132 158Z',
  turtle:
    'M100 158C70 136 66 78 120 68C174 78 170 136 140 158Z',
};

export function getNewAnimalShapeSpec(species: AnimalSpecies): NewAnimalShapeSpec | null {
  if (!(species in NEW_HEAD_SVG)) return null;
  const headVb =
    species === 'bunny' || species === 'elephant' || species === 'monkey' || species === 'cow' || species === 'sheep' || species === 'goldenLionTamarin'
      ? WIDE_HEAD_VB
      : COMMON_HEAD_VB;
  const tailVb =
    species === 'pinkDolphin' || species === 'turtle' || species === 'blueMacaw'
      ? WIDE_TAIL_VB
      : COMMON_TAIL_VB;
  return {
    headSvgPath: NEW_HEAD_SVG[species],
    tailSvgPath: NEW_TAIL_SVG[species],
    headVb,
    tailVb,
  };
}

function drawSvgPathOnCtx(ctx: CanvasRenderingContext2D, d: string) {
  ctx.beginPath();
  const re = /([MLQCZ])([^MLQCZ]*)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d))) {
    const nums = m[2].trim() ? m[2].trim().split(/[\s,]+/).map(Number) : [];
    if (m[1] === 'M') ctx.moveTo(nums[0], nums[1]);
    else if (m[1] === 'L') ctx.lineTo(nums[0], nums[1]);
    else if (m[1] === 'Q') ctx.quadraticCurveTo(nums[0], nums[1], nums[2], nums[3]);
    else if (m[1] === 'C')
      ctx.bezierCurveTo(nums[0], nums[1], nums[2], nums[3], nums[4], nums[5]);
    else if (m[1] === 'Z') ctx.closePath();
  }
}

export function traceNewAnimalTailPath(ctx: CanvasRenderingContext2D, species: AnimalSpecies): boolean {
  const d = NEW_TAIL_SVG[species];
  if (!d) return false;
  drawSvgPathOnCtx(ctx, d);
  return true;
}

export function traceNewAnimalHeadBasePath(ctx: CanvasRenderingContext2D, species: AnimalSpecies): boolean {
  const d = NEW_HEAD_SVG[species];
  if (!d) return false;
  drawSvgPathOnCtx(ctx, d);
  return true;
}

export function traceNewAnimalLeftEarPath(ctx: CanvasRenderingContext2D, species: AnimalSpecies): boolean {
  if (!(species in NEW_HEAD_SVG)) return false;
  ctx.beginPath();
  if (species === 'capybara') {
    ctx.moveTo(72, 104);
    ctx.bezierCurveTo(64, 90, 68, 74, 80, 76);
    ctx.bezierCurveTo(90, 78, 92, 92, 88, 103);
  } else if (species === 'jaguar' || species === 'coati' || species === 'polarBear') {
    ctx.moveTo(48, 118);
    ctx.bezierCurveTo(38, 100, 44, 74, 64, 74);
    ctx.bezierCurveTo(78, 74, 84, 90, 86, 104);
  } else if (species === 'anteater') {
    ctx.moveTo(74, 106);
    ctx.bezierCurveTo(64, 90, 70, 72, 84, 74);
    ctx.bezierCurveTo(96, 76, 98, 92, 94, 102);
  } else if (species === 'armadillo') {
    ctx.moveTo(56, 108);
    ctx.lineTo(48, 76);
    ctx.quadraticCurveTo(50, 66, 64, 74);
    ctx.lineTo(94, 102);
  } else if (species === 'zebra') {
    ctx.moveTo(54, 112);
    ctx.lineTo(50, 72);
    ctx.quadraticCurveTo(54, 62, 68, 72);
    ctx.lineTo(92, 100);
  } else if (species === 'bunny') {
    ctx.moveTo(74, 108);
    ctx.quadraticCurveTo(64, 62, 74, 42);
    ctx.quadraticCurveTo(88, 38, 98, 76);
    ctx.lineTo(104, 104);
  } else if (species === 'piggy') {
    ctx.moveTo(48, 114);
    ctx.lineTo(40, 80);
    ctx.quadraticCurveTo(46, 68, 64, 80);
    ctx.lineTo(94, 104);
  } else if (species === 'fox') {
    ctx.moveTo(44, 142);
    ctx.lineTo(40, 72);
    ctx.quadraticCurveTo(42, 62, 56, 72);
    ctx.lineTo(98, 105);
  } else if (species === 'owl') {
    ctx.moveTo(58, 106);
    ctx.lineTo(52, 78);
    ctx.quadraticCurveTo(58, 70, 76, 86);
    ctx.lineTo(98, 102);
  } else if (species === 'monkey') {
    ctx.moveTo(44, 114);
    ctx.quadraticCurveTo(20, 110, 20, 132);
    ctx.quadraticCurveTo(20, 154, 42, 158);
  } else if (species === 'elephant') {
    ctx.moveTo(54, 96);
    ctx.quadraticCurveTo(30, 92, 22, 116);
    ctx.quadraticCurveTo(12, 146, 22, 168);
    ctx.lineTo(40, 174);
  } else if (species === 'cow') {
    ctx.moveTo(52, 118);
    ctx.quadraticCurveTo(28, 114, 24, 128);
    ctx.quadraticCurveTo(22, 146, 40, 152);
  } else if (species === 'sheep') {
    ctx.moveTo(46, 122);
    ctx.quadraticCurveTo(28, 118, 26, 132);
    ctx.quadraticCurveTo(24, 150, 42, 154);
  } else {
    ctx.moveTo(120, 130);
  }
  ctx.closePath();
  return true;
}

export function traceNewAnimalRightEarPath(ctx: CanvasRenderingContext2D, species: AnimalSpecies): boolean {
  if (!(species in NEW_HEAD_SVG)) return false;
  ctx.beginPath();
  if (species === 'capybara') {
    ctx.moveTo(168, 104);
    ctx.bezierCurveTo(176, 90, 172, 74, 160, 76);
    ctx.bezierCurveTo(150, 78, 148, 92, 152, 103);
  } else if (species === 'jaguar' || species === 'coati' || species === 'polarBear') {
    ctx.moveTo(192, 118);
    ctx.bezierCurveTo(202, 100, 196, 74, 176, 74);
    ctx.bezierCurveTo(162, 74, 156, 90, 154, 104);
  } else if (species === 'anteater') {
    ctx.moveTo(166, 106);
    ctx.bezierCurveTo(176, 90, 170, 72, 156, 74);
    ctx.bezierCurveTo(144, 76, 142, 92, 146, 102);
  } else if (species === 'armadillo') {
    ctx.moveTo(184, 108);
    ctx.lineTo(192, 76);
    ctx.quadraticCurveTo(190, 66, 176, 74);
    ctx.lineTo(146, 102);
  } else if (species === 'zebra') {
    ctx.moveTo(186, 112);
    ctx.lineTo(190, 72);
    ctx.quadraticCurveTo(186, 62, 172, 72);
    ctx.lineTo(148, 100);
  } else if (species === 'bunny') {
    ctx.moveTo(166, 108);
    ctx.quadraticCurveTo(176, 62, 166, 42);
    ctx.quadraticCurveTo(152, 38, 142, 76);
    ctx.lineTo(136, 104);
  } else if (species === 'piggy') {
    ctx.moveTo(192, 114);
    ctx.lineTo(200, 80);
    ctx.quadraticCurveTo(194, 68, 176, 80);
    ctx.lineTo(146, 104);
  } else if (species === 'fox') {
    ctx.moveTo(196, 142);
    ctx.lineTo(200, 72);
    ctx.quadraticCurveTo(198, 62, 184, 72);
    ctx.lineTo(142, 105);
  } else if (species === 'owl') {
    ctx.moveTo(182, 106);
    ctx.lineTo(188, 78);
    ctx.quadraticCurveTo(182, 70, 164, 86);
    ctx.lineTo(142, 102);
  } else if (species === 'monkey') {
    ctx.moveTo(196, 114);
    ctx.quadraticCurveTo(220, 110, 220, 132);
    ctx.quadraticCurveTo(220, 154, 198, 158);
  } else if (species === 'elephant') {
    ctx.moveTo(186, 96);
    ctx.quadraticCurveTo(210, 92, 218, 116);
    ctx.quadraticCurveTo(228, 146, 218, 168);
    ctx.lineTo(200, 174);
  } else if (species === 'cow') {
    ctx.moveTo(188, 118);
    ctx.quadraticCurveTo(212, 114, 216, 128);
    ctx.quadraticCurveTo(218, 146, 200, 152);
  } else if (species === 'sheep') {
    ctx.moveTo(194, 122);
    ctx.quadraticCurveTo(212, 118, 214, 132);
    ctx.quadraticCurveTo(216, 150, 198, 154);
  } else {
    ctx.moveTo(120, 130);
  }
  ctx.closePath();
  return true;
}

export function paintNewAnimalTailInsideClip(
  ctx: CanvasRenderingContext2D,
  cfg: WobbleCatConfig
): boolean {
  const sp = cfg.species;
  if (!(sp in NEW_TAIL_SVG)) return false;
  const { c1, c2, tail } = resolveEffectiveColors(cfg);

  if (sp === 'jaguar') {
    ctx.fillStyle = tail;
    ctx.fillRect(80, 20, 100, 150);
    ctx.fillStyle = c2;
    for (const [rx, ry] of [
      [126, 62],
      [134, 86],
      [122, 112],
      [130, 136],
    ]) {
      ctx.beginPath();
      ctx.arc(rx, ry, 7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(143, 44, 12, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'coati') {
    ctx.fillStyle = tail;
    ctx.fillRect(80, 20, 100, 150);
    ctx.fillStyle = c2;
    for (let y = 32; y < 150; y += 22) {
      ctx.fillRect(80, y, 100, 10);
    }
  } else if (sp === 'blueMacaw') {
    ctx.fillStyle = c1;
    ctx.fillRect(70, 18, 120, 150);
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(122, 54, 16, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(88, 86, 68, 70);
  } else if (sp === 'toucan' || sp === 'parrot') {
    ctx.fillStyle = tail;
    ctx.fillRect(80, 20, 100, 150);
    ctx.fillStyle = sp === 'toucan' ? '#ef4444' : '#38bdf8';
    ctx.fillRect(80, 32, 100, 26);
    ctx.fillStyle = c2;
    ctx.fillRect(80, 58, 100, 22);
  } else if (sp === 'alligator') {
    ctx.fillStyle = tail;
    ctx.fillRect(80, 20, 100, 150);
    ctx.fillStyle = '#14532d';
    for (let y = 44; y < 150; y += 20) {
      ctx.beginPath();
      ctx.moveTo(96, y);
      ctx.lineTo(148, y + 6);
      ctx.lineTo(148, y + 12);
      ctx.lineTo(96, y + 6);
      ctx.closePath();
      ctx.fill();
    }
  } else if (sp === 'anteater' || sp === 'fox') {
    ctx.fillStyle = tail;
    ctx.fillRect(70, 20, 110, 150);
    ctx.fillStyle = sp === 'fox' ? '#ffffff' : c2;
    ctx.beginPath();
    ctx.arc(138, 46, 22, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'armadillo') {
    ctx.fillStyle = tail;
    ctx.fillRect(80, 30, 90, 140);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    for (let y = 68; y < 152; y += 16) {
      ctx.beginPath();
      ctx.moveTo(96, y);
      ctx.lineTo(150, y);
      ctx.stroke();
    }
  } else if (sp === 'pinkDolphin') {
    ctx.fillStyle = tail;
    ctx.fillRect(40, 20, 165, 150);
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(122, 112, 11, 44, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'zebra') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(80, 20, 90, 150);
    ctx.fillStyle = c2;
    for (let y = 42; y < 150; y += 18) {
      ctx.fillRect(80, y, 90, 9);
    }
  } else if (sp === 'cow' || sp === 'piggy' || sp === 'elephant') {
    ctx.fillStyle = sp === 'cow' ? c1 : tail;
    ctx.fillRect(80, 20, 90, 150);
    if (sp === 'cow') {
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.ellipse(134, 60, 14, 18, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (sp === 'turtle') {
    // Turtle carapace dome behind head & body!
    ctx.fillStyle = c2;
    ctx.fillRect(55, 55, 130, 115);
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.ellipse(120, 108, 34, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    for (const [sx, sy] of [
      [88, 96],
      [152, 96],
      [96, 130],
      [144, 130],
    ]) {
      ctx.beginPath();
      ctx.arc(sx, sy, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = tail;
    ctx.fillRect(60, 15, 125, 155);
  }
  return true;
}

export function paintNewAnimalBoxFace(
  ctx: CanvasRenderingContext2D,
  cfg: WobbleCatConfig,
  opacity: number
): boolean {
  const sp = cfg.species;
  if (!(sp in NEW_HEAD_SVG)) return false;
  const { c1, c2 } = resolveEffectiveColors(cfg);

  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.fillStyle = c1;
  ctx.fillRect(58, 136, 124, 88);

  if (sp === 'capybara' || sp === 'sloth' || sp === 'monkey' || sp === 'fox' || sp === 'goldenLionTamarin') {
    // Cozy lighter belly oval
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 192, 34, 26, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'jaguar') {
    // Jaguar golden rosettes
    ctx.strokeStyle = c2;
    ctx.lineWidth = 3.2;
    for (const [rx, ry] of [
      [82, 166],
      [158, 166],
      [94, 196],
      [146, 196],
      [120, 178],
    ]) {
      ctx.beginPath();
      ctx.arc(rx, ry, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#fb923c';
      ctx.beginPath();
      ctx.arc(rx, ry, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (sp === 'toucan') {
    // Bright orange/yellow chest bib on dark tuxedo
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 174, 34, 32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.ellipse(120, 166, 22, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'blueMacaw') {
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 184, 34, 32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.ellipse(72, 180, 15, 28, -0.2, 0, Math.PI * 2);
    ctx.ellipse(168, 180, 15, 28, 0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'alligator') {
    ctx.fillStyle = c2;
    ctx.fillRect(88, 150, 64, 70);
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 2.4;
    for (const ry of [166, 184, 202]) {
      ctx.beginPath();
      ctx.moveTo(88, ry);
      ctx.lineTo(152, ry);
      ctx.stroke();
    }
  } else if (sp === 'coati') {
    ctx.fillStyle = c2;
    ctx.fillRect(62, 186, 116, 34);
    ctx.fillStyle = '#f5ebe0';
    ctx.beginPath();
    ctx.ellipse(120, 174, 26, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'anteater') {
    // Iconic Tamanduá-bandeira diagonal black chest sash!
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(62, 198);
    ctx.lineTo(160, 140);
    ctx.lineTo(178, 140);
    ctx.lineTo(178, 164);
    ctx.lineTo(86, 220);
    ctx.lineTo(62, 220);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();
  } else if (sp === 'parrot') {
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.ellipse(72, 182, 14, 26, -0.15, 0, Math.PI * 2);
    ctx.ellipse(168, 182, 14, 26, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.ellipse(72, 168, 9, 10, 0, 0, Math.PI * 2);
    ctx.ellipse(168, 168, 9, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'pinkDolphin') {
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 188, 36, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    // Cute pink side flippers
    ctx.fillStyle = c1;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(72, 186, 14, 24, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(168, 186, 14, 24, 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (sp === 'armadillo') {
    // Banded carapace plates across body box
    ctx.fillStyle = c2;
    ctx.fillRect(62, 168, 116, 12);
    ctx.fillRect(62, 192, 116, 12);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    for (const py of [168, 180, 192, 204]) {
      ctx.beginPath();
      ctx.moveTo(62, py);
      ctx.lineTo(178, py);
      ctx.stroke();
    }
  } else if (sp === 'elephant') {
    // Cute rounded gray toenails at bottom
    ctx.fillStyle = c2;
    for (const nx of [78, 92, 148, 162]) {
      ctx.beginPath();
      ctx.arc(nx, 217, 6, Math.PI, 0);
      ctx.fill();
    }
  } else if (sp === 'penguin') {
    // Classic white tuxedo belly
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 186, 36, 32, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'polarBear' || sp === 'bunny' || sp === 'piggy' || sp === 'sheep') {
    ctx.fillStyle = sp === 'piggy' ? '#fbcfe8' : sp === 'sheep' ? c2 : '#ffffff';
    if (sp === 'polarBear') ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 190, 32, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    if (sp === 'sheep') {
      // Fluffy wool puffs around chest
      ctx.fillStyle = c1;
      for (const [wx, wy] of [
        [76, 164],
        [98, 158],
        [120, 156],
        [142, 158],
        [164, 164],
      ]) {
        ctx.beginPath();
        ctx.arc(wx, wy, 13, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (sp === 'zebra') {
    ctx.fillStyle = c2;
    for (const [sx, sy, rot] of [
      [62, 160, 0.25],
      [62, 188, 0.15],
      [154, 160, -0.25],
      [154, 188, -0.15],
    ]) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(rot);
      ctx.fillRect(-10, -5, 36, 10);
      ctx.restore();
    }
  } else if (sp === 'cow') {
    ctx.fillStyle = c2;
    for (const [px, py, rx, ry] of [
      [82, 164, 18, 13],
      [156, 178, 16, 15],
      [96, 200, 14, 11],
    ]) {
      ctx.beginPath();
      ctx.ellipse(px, py, rx, ry, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (sp === 'owl') {
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 186, 36, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = c1;
    ctx.lineWidth = 2.6;
    for (const [vx, vy] of [
      [106, 178],
      [134, 178],
      [120, 194],
    ]) {
      ctx.beginPath();
      ctx.moveTo(vx - 8, vy - 4);
      ctx.lineTo(vx, vy + 4);
      ctx.lineTo(vx + 8, vy - 4);
      ctx.stroke();
    }
  } else if (sp === 'turtle') {
    // Yellow-green plastron belly plates
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(80, 156, 80, 62);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.strokeRect(80, 156, 80, 62);
    ctx.beginPath();
    ctx.moveTo(120, 156);
    ctx.lineTo(120, 218);
    ctx.moveTo(80, 186);
    ctx.lineTo(160, 186);
    ctx.stroke();
  }

  ctx.restore();
  return true;
}

function drawStandardEyes(ctx: CanvasRenderingContext2D, blink: boolean, bigGlossy = true, cy = 151) {
  if (blink) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(92, cy, 8, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(148, cy, 8, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    return;
  }
  if (bigGlossy) {
    for (const ex of [91, 149]) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(ex, cy, 10.5, 11.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#1f1924';
      ctx.beginPath();
      ctx.ellipse(ex, cy + 1, 7.8, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex - 2.4, cy - 3, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ex + 2.8, cy + 3.2, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(92, cy, 6.5, 8.2, 0, 0, Math.PI * 2);
    ctx.ellipse(148, cy, 6.5, 8.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(94, cy - 3, 2.4, 0, Math.PI * 2);
    ctx.arc(150, cy - 3, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawRoundedPaws(
  ctx: CanvasRenderingContext2D,
  fill: string,
  yOffset = 0
) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  for (const px of [90, 150]) {
    ctx.beginPath();
    ctx.ellipse(px, 211 + yOffset, 13.5, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

export function drawNewAnimalFaceDetails(
  ctx: CanvasRenderingContext2D,
  cfg: WobbleCatConfig,
  opacity: number,
  blink: boolean,
  traceHead: (ctx: CanvasRenderingContext2D, sp: AnimalSpecies) => void,
  traceLeftEar: (ctx: CanvasRenderingContext2D, sp: AnimalSpecies) => void,
  traceRightEar: (ctx: CanvasRenderingContext2D, sp: AnimalSpecies) => void
): boolean {
  const sp = cfg.species;
  if (!(sp in NEW_HEAD_SVG)) return false;
  const { c1, c2 } = resolveEffectiveColors(cfg);

  // Fill ears + head base cleanly inside clip
  ctx.save();
  ctx.globalAlpha = opacity;

  traceLeftEar(ctx, sp);
  ctx.fillStyle = sp === 'elephant' || sp === 'bunny' || sp === 'fox' || sp === 'cow' || sp === 'monkey' ? c1 : c1;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  traceRightEar(ctx, sp);
  ctx.fillStyle = c1;
  ctx.fill();
  ctx.stroke();

  // Inner ear pink/peach accents
  if (sp === 'bunny') {
    ctx.fillStyle = c2;
    for (const [ex, rot] of [
      [84, -0.1],
      [156, 0.1],
    ] as const) {
      ctx.save();
      ctx.translate(ex, 76);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, 8, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else if (sp === 'elephant') {
    ctx.fillStyle = '#fbcfe8';
    ctx.beginPath();
    ctx.ellipse(36, 134, 11, 24, -0.15, 0, Math.PI * 2);
    ctx.ellipse(204, 134, 11, 24, 0.15, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'monkey') {
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.arc(34, 135, 11, 0, Math.PI * 2);
    ctx.arc(206, 135, 11, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'fox') {
    ctx.fillStyle = '#3b2b27';
    ctx.beginPath();
    ctx.moveTo(46, 112);
    ctx.lineTo(44, 72);
    ctx.lineTo(74, 94);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(194, 112);
    ctx.lineTo(196, 72);
    ctx.lineTo(166, 94);
    ctx.closePath();
    ctx.fill();
  } else if (sp === 'cow') {
    // Little golden cow horns on head top!
    ctx.fillStyle = '#fde68a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    for (const [hx, dir] of [
      [86, -1],
      [154, 1],
    ] as const) {
      ctx.beginPath();
      ctx.moveTo(hx - 6, 102);
      ctx.quadraticCurveTo(hx + dir * 4, 78, hx + dir * 2, 76);
      ctx.quadraticCurveTo(hx + dir * 10, 84, hx + 6, 102);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (sp === 'polarBear' || sp === 'jaguar' || sp === 'piggy' || sp === 'capybara') {
    ctx.fillStyle = sp === 'polarBear' ? c2 : sp === 'jaguar' ? c2 : '#f9a8d4';
    ctx.beginPath();
    ctx.arc(64, 92, 8, 0, Math.PI * 2);
    ctx.arc(176, 92, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Head main fill
  traceHead(ctx, sp);
  ctx.fillStyle = c1;
  ctx.fill();

  ctx.save();
  traceHead(ctx, sp);
  ctx.clip();

  // Species-specific head patterns & markings inside clip
  if (sp === 'capybara') {
    // Classic chill wide muzzle & soft blush
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 178, 44, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    // Cute tiny tangerine on top of capybara head? Wait, better keep head clean for accessories!
  } else if (sp === 'jaguar') {
    ctx.fillStyle = c2;
    for (const [sx, sy] of [
      [64, 128],
      [176, 128],
      [74, 186],
      [166, 186],
      [120, 114],
    ]) {
      ctx.beginPath();
      ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (sp === 'toucan') {
    // White throat/cheek patch
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(120, 170, 56, 38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(90, 146, 16, 0, Math.PI * 2);
    ctx.arc(150, 146, 16, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'blueMacaw') {
    // Iconic bright yellow/white macaw eye cheek patch + forehead crest
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.ellipse(90, 152, 22, 16, 0, 0, Math.PI * 2);
    ctx.ellipse(150, 152, 22, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'alligator') {
    // Pale green jaw & cute nostrils ridge
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 186, 56, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'coati') {
    // Dark raccoon-like mask & cream eye spots
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(92, 150, 22, 16, -0.15, 0, Math.PI * 2);
    ctx.ellipse(148, 150, 22, 16, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f5ebe0';
    ctx.beginPath();
    ctx.ellipse(120, 180, 26, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'sloth') {
    // Cute cream sloth face mask + signature dark teardrop eye patches!
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 166, 62, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5c4636';
    ctx.beginPath();
    ctx.ellipse(90, 152, 21, 15, -0.28, 0, Math.PI * 2);
    ctx.ellipse(150, 152, 21, 15, 0.28, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'goldenLionTamarin') {
    // Fiery golden mane halo + cute warm peach face inside
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 152, 54, 46, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d99b72';
    ctx.beginPath();
    ctx.ellipse(120, 156, 36, 32, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'parrot') {
    // Yellow crown + white eye rings
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 114, 34, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(90, 148, 16, 0, Math.PI * 2);
    ctx.arc(150, 148, 16, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'pinkDolphin') {
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 184, 44, 24, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'armadillo') {
    // Armored forehead shield plates
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 120, 56, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(64, 122);
    ctx.quadraticCurveTo(120, 134, 176, 122);
    ctx.stroke();
  } else if (sp === 'penguin') {
    // White heart-shaped penguin face mask
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.arc(96, 156, 34, 0, Math.PI * 2);
    ctx.arc(144, 156, 34, 0, Math.PI * 2);
    ctx.ellipse(120, 182, 54, 28, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'zebra') {
    // Crisp zebra face stripes + cute upright mohawk mane
    ctx.fillStyle = c2;
    for (const [x0, y0, x1, y1] of [
      [42, 130, 74, 140],
      [42, 156, 70, 160],
      [198, 130, 166, 140],
      [198, 156, 170, 160],
    ]) {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x1, y1 + 9);
      ctx.lineTo(x0, y0 + 9);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.ellipse(120, 184, 34, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'monkey') {
    // Peach monkey face mask
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.arc(98, 146, 26, 0, Math.PI * 2);
    ctx.arc(142, 146, 26, 0, Math.PI * 2);
    ctx.ellipse(120, 176, 46, 26, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'cow') {
    // Dairy cow patches on top + wide pink muzzle
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(72, 128, 22, 18, 0.2, 0, Math.PI * 2);
    ctx.ellipse(164, 122, 18, 15, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fbcfe8';
    ctx.beginPath();
    ctx.ellipse(120, 184, 42, 24, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'sheep') {
    // Cozy warm peach face inside fluffy wool cloud!
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 166, 46, 36, 0, 0, Math.PI * 2);
    ctx.fill();
    // Fluffy wool bangs
    ctx.fillStyle = c1;
    for (const bx of [86, 108, 132, 154]) {
      ctx.beginPath();
      ctx.arc(bx, 122, 15, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (sp === 'fox') {
    // Classic crisp white fox cheek bibs!
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(40, 170);
    ctx.quadraticCurveTo(88, 160, 120, 188);
    ctx.quadraticCurveTo(152, 160, 200, 170);
    ctx.lineTo(200, 214);
    ctx.lineTo(40, 214);
    ctx.closePath();
    ctx.fill();
  } else if (sp === 'owl') {
    // Big round owl facial discs
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.arc(92, 152, 27, 0, Math.PI * 2);
    ctx.arc(148, 152, 27, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (sp === 'polarBear') {
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(120, 178, 30, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  // Stroke outer head contour
  traceHead(ctx, sp);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.stroke();

  // Eyes (custom chill eyes for capybara & huge round owl eyes, glossy cartoon eyes for the rest)
  if (sp === 'capybara') {
    // Signature zen relaxed half-lidded capybara eyes!
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    for (const ex of [90, 150]) {
      ctx.beginPath();
      ctx.moveTo(ex - 11, 146);
      ctx.lineTo(ex + 11, 146);
      ctx.stroke();
      if (!blink) {
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(ex, 150, 4.5, 0, Math.PI);
        ctx.fill();
      }
    }
  } else if (sp === 'owl') {
    if (blink) {
      drawStandardEyes(ctx, true, false, 152);
    } else {
      for (const ex of [92, 148]) {
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(ex, 152, 13.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#1f1924';
        ctx.beginPath();
        ctx.arc(ex, 152, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ex - 3, 148, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (sp === 'sloth') {
    drawStandardEyes(ctx, blink, true, 151);
  } else {
    drawStandardEyes(ctx, blink, true, 149);
  }

  // Cheeks
  ctx.fillStyle = CHEEK;
  ctx.globalAlpha = opacity * 0.55;
  ctx.beginPath();
  ctx.ellipse(68, 168, 9, 5.5, 0, 0, Math.PI * 2);
  ctx.ellipse(172, 168, 9, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = opacity;

  // Signature noses / beaks / trunks / snouts
  if (sp === 'toucan') {
    // Huge colorful curved Tucano beak!
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(106, 158);
    ctx.quadraticCurveTo(162, 150, 178, 176);
    ctx.quadraticCurveTo(164, 192, 108, 184);
    ctx.closePath();
    ctx.fillStyle = '#fb923c';
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#fde047';
    ctx.fillRect(102, 152, 34, 38);
    ctx.fillStyle = '#1f1924';
    ctx.beginPath();
    ctx.arc(174, 176, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  } else if (sp === 'blueMacaw' || sp === 'parrot') {
    ctx.fillStyle = sp === 'blueMacaw' ? '#f8fafc' : '#fde047';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(108, 158);
    ctx.quadraticCurveTo(120, 150, 132, 158);
    ctx.quadraticCurveTo(132, 182, 120, 188);
    ctx.quadraticCurveTo(108, 182, 108, 158);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(120, 180, 6.5, 0, Math.PI);
    ctx.fill();
  } else if (sp === 'owl' || sp === 'penguin') {
    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(110, 160);
    ctx.lineTo(130, 160);
    ctx.lineTo(120, 178);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (sp === 'elephant') {
    // Cute curling elephant trunk!
    ctx.fillStyle = c1;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(108, 154);
    ctx.quadraticCurveTo(106, 196, 130, 198);
    ctx.quadraticCurveTo(148, 198, 146, 180);
    ctx.quadraticCurveTo(144, 170, 134, 174);
    ctx.quadraticCurveTo(134, 184, 127, 184);
    ctx.quadraticCurveTo(122, 182, 128, 154);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Cute ivory mini tusks
    ctx.fillStyle = '#fefce8';
    ctx.beginPath();
    ctx.moveTo(96, 168);
    ctx.quadraticCurveTo(84, 182, 92, 188);
    ctx.quadraticCurveTo(102, 182, 104, 170);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(144, 168);
    ctx.quadraticCurveTo(156, 182, 148, 188);
    ctx.quadraticCurveTo(138, 182, 136, 170);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (sp === 'alligator') {
    // Cute wide alligator smile with friendly rounded white teeth!
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(76, 182);
    ctx.quadraticCurveTo(120, 196, 164, 182);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    for (const tx of [92, 110, 130, 148]) {
      ctx.beginPath();
      ctx.moveTo(tx - 5, 185);
      ctx.lineTo(tx, 195);
      ctx.lineTo(tx + 5, 185);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.arc(106, 166, 3.5, 0, Math.PI * 2);
    ctx.arc(134, 166, 3.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'piggy') {
    // Iconic pink oval snout with two nostrils
    ctx.fillStyle = c2;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(120, 170, 22, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(112, 170, 3.6, 5.2, 0, 0, Math.PI * 2);
    ctx.ellipse(128, 170, 3.6, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'cow') {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(106, 176, 4.2, 3.2, -0.2, 0, Math.PI * 2);
    ctx.ellipse(134, 176, 4.2, 3.2, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(120, 185, 10, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  } else if (sp === 'anteater' || sp === 'coati') {
    // Long tapering snout nose!
    ctx.fillStyle = sp === 'anteater' ? c2 : '#f5ebe0';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(106, 164);
    ctx.quadraticCurveTo(120, 198, 134, 164);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1f1924';
    ctx.beginPath();
    ctx.arc(120, 184, 6, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp === 'pinkDolphin') {
    // Cute rounded dolphin beak + happy smile
    ctx.fillStyle = c1;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(120, 172, 16, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(120, 176, 12, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  } else {
    // Classic cute button nose & w-smile (capybara, jaguar, sloth, tamarin, armadillo, polarBear, zebra, monkey, bunny, sheep, fox, turtle)
    ctx.fillStyle = sp === 'bunny' || sp === 'sheep' ? '#f472b6' : INK;
    ctx.beginPath();
    ctx.ellipse(120, 165, sp === 'capybara' || sp === 'polarBear' ? 9 : 7, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(120, 170);
    ctx.lineTo(120, 176);
    ctx.moveTo(109, 177);
    ctx.quadraticCurveTo(115, 184, 120, 177);
    ctx.quadraticCurveTo(125, 184, 131, 177);
    ctx.stroke();

    if (sp === 'bunny') {
      // Tiny cute white bunny teeth
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.fillRect(114, 180, 6, 6);
      ctx.strokeRect(114, 180, 6, 6);
      ctx.fillRect(120, 180, 6, 6);
      ctx.strokeRect(120, 180, 6, 6);
    }
  }

  // Cute front paws
  const pawFill =
    sp === 'jaguar' || sp === 'fox'
      ? c2
      : sp === 'sloth'
        ? '#f5ebe0'
        : sp === 'penguin'
          ? '#f59e0b'
          : sp === 'polarBear' || sp === 'bunny' || sp === 'sheep'
            ? '#ffffff'
            : sp === 'coati' || sp === 'anteater'
              ? c2
              : c1;
  drawRoundedPaws(ctx, pawFill);

  // Cute 3 little sloth claws
  if (sp === 'sloth') {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    for (const px of [90, 150]) {
      for (const dx of [-5, 0, 5]) {
        ctx.beginPath();
        ctx.moveTo(px + dx, 217);
        ctx.lineTo(px + dx, 223);
        ctx.stroke();
      }
    }
  }

  ctx.restore();
  return true;
}
