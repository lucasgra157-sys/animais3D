import { AnimalSpecies, WobbleCatConfig } from '../types/studio';
import {
  drawNewAnimalFaceDetails,
  getNewAnimalShapeSpec,
  paintNewAnimalBoxFace,
  paintNewAnimalTailInsideClip,
  traceNewAnimalHeadBasePath,
  traceNewAnimalLeftEarPath,
  traceNewAnimalRightEarPath,
  traceNewAnimalTailPath,
} from './newAnimalsPainter';

export const INK = '#3b3340';

export type HeadShapeKind =
  | 'cat'
  | 'pointyDog'
  | 'pugCornerEars'
  | 'floppyDog'
  | 'chickenComb'
  | 'chickTuft'
  | 'mouseHead'
  | 'lionHead'
  | 'hippoHead'
  | 'peacockHead'
  | 'beeHead'
  | 'chameleonHead'
  | 'giraffeHead'
  | 'manedWolfHead'
  | 'butterflyHead';
export type TailShapeKind =
  | 'catTail'
  | 'puffTail'
  | 'sickleTail'
  | 'spiralTail'
  | 'wagTail'
  | 'featherTail'
  | 'mouseTail'
  | 'lionTail'
  | 'hippoTail'
  | 'peacockFanTail'
  | 'beeWingTail'
  | 'chameleonTail'
  | 'giraffeTail'
  | 'manedWolfTail'
  | 'butterflyWingTail';

export interface AnimalShapeSpec {
  headShape: HeadShapeKind;
  tailShape: TailShapeKind;
  headSvgPath: string;
  tailSvgPath: string;
  headVb: [number, number, number, number];
  tailVb: [number, number, number, number];
}

// Unified bounds so 3D ExtrudeGeometry UVs never clip wide dog ears, chicken combs, or feather tails
const COMMON_HEAD_VB: [number, number, number, number] = [14, 60, 212, 160];
const GIRAFFE_HEAD_VB: [number, number, number, number] = [14, 4, 212, 216];
const MANED_WOLF_HEAD_VB: [number, number, number, number] = [14, 4, 212, 152];
const COMMON_TAIL_VB: [number, number, number, number] = [86, 24, 86, 142];
const MANED_WOLF_TAIL_VB: [number, number, number, number] = [86, 6, 86, 114];
const PEACOCK_TAIL_VB: [number, number, number, number] = [18, 16, 206, 152];
const BEE_TAIL_VB: [number, number, number, number] = [44, 52, 154, 114];
const BUTTERFLY_TAIL_VB: [number, number, number, number] = [12, 22, 216, 152];

const HEAD_PATHS: Record<HeadShapeKind, string> = {
  cat: 'M40 190L40 150Q40 134 46 128L47 80Q48 70 58 75L100 107L140 107L182 75Q192 70 193 80L194 128Q200 134 200 150L200 190Q200 212 178 212L62 212Q40 212 40 190Z',
  pointyDog:
    'M40 188L40 150Q40 136 45 128L39 74Q39 64 52 72L96 105L144 105L188 72Q201 64 201 74L195 128Q200 136 200 150L200 188Q200 212 174 212L66 212Q40 212 40 188Z',
  pugCornerEars:
    'M40 188L40 152L24 142Q18 128 32 120L54 112Q78 103 120 103Q162 103 186 112L208 120Q222 128 216 142L200 152L200 188Q200 212 174 212L66 212Q40 212 40 188Z',
  floppyDog:
    'M40 188L40 176L24 172Q18 156 26 134Q34 114 54 110Q80 103 120 103Q160 103 186 110Q206 114 214 134Q222 156 216 172L200 176L200 188Q200 212 174 212L66 212Q40 212 40 188Z',
  chickenComb:
    'M42 188L42 152Q42 106 94 104Q96 72 110 83Q120 64 132 83Q146 72 148 104Q198 106 198 152L198 188Q198 212 172 212L68 212Q42 212 42 188Z',
  chickTuft:
    'M44 188L44 154Q44 108 102 104Q106 76 118 90Q126 68 136 90Q142 82 144 104Q196 108 196 154L196 188Q196 212 170 212L70 212Q44 212 44 188Z',
  mouseHead:
    'M40 188L40 154Q40 138 42 126C22 114 22 72 56 66C80 62 94 82 92 106Q120 100 148 106C146 82 160 62 184 66C218 72 218 114 198 126Q200 138 200 154L200 188Q200 212 174 212L66 212Q40 212 40 188Z',
  lionHead:
    'M56 204Q38 204 36 186Q22 174 28 154Q18 134 32 118C24 98 34 72 56 72C70 72 78 84 82 94Q100 80 120 84Q140 80 158 94C162 84 170 72 184 72C206 72 216 98 208 118Q222 134 212 154Q218 174 204 186Q202 204 184 204Q164 214 142 210Q120 215 98 210Q76 214 56 204Z',
  hippoHead:
    'M34 186Q26 164 38 140Q46 124 52 112C44 96 50 76 64 76C78 76 84 90 84 104Q120 98 156 104C156 90 162 76 176 76C190 76 196 96 188 112Q194 124 202 140Q214 164 206 186Q204 212 174 212L66 212Q36 212 34 186Z',
  peacockHead:
    'M44 188L44 152Q44 108 98 106Q92 86 96 76Q102 68 108 78L113 102Q114 76 116 68Q120 62 124 68Q126 76 127 102L132 78Q138 68 144 76Q148 86 142 106Q196 108 196 152L196 188Q196 212 170 212L70 212Q44 212 44 188Z',
  beeHead:
    'M42 188L42 152Q42 122 76 110Q64 92 60 82C52 74 58 64 68 64C78 64 82 74 74 82Q78 94 88 106Q120 100 152 106Q162 94 166 82C158 74 162 64 172 64C182 64 188 74 180 82Q176 92 164 110Q198 122 198 152L198 188Q198 212 172 212L68 212Q42 212 42 188Z',
  chameleonHead:
    'M42 188L42 152Q42 114 88 106Q96 82 108 91Q120 70 132 91Q144 82 152 106Q198 114 198 152L198 188Q198 212 172 212L68 212Q42 212 42 188Z',
  giraffeHead:
    'M68 84Q68 72 70 63Q42 66 39 50Q48 39 74 46Q82 40 91 37L88 24C83 18 87 10 95 10C103 10 107 18 101 24L103 34Q120 31 137 34L139 24C133 18 137 10 145 10C153 10 157 18 152 24L149 37Q158 40 166 46Q192 39 201 50Q198 66 170 63Q172 72 172 84Q172 106 137 104L140 204Q140 212 132 212L108 212Q100 212 100 204L103 104Q68 106 68 84Z',
  manedWolfHead:
    'M48 112Q46 92 52 76L46 20Q47 10 59 17L93 56Q106 50 120 53Q134 50 147 56L181 17Q193 10 194 20L188 76Q194 92 192 112Q190 144 156 146L84 146Q50 144 48 112Z',
  butterflyHead:
    'M42 188L42 152Q42 122 76 110Q62 92 52 80C42 72 48 62 59 64C69 66 72 78 64 82Q74 94 88 106Q120 100 152 106Q166 94 176 82C168 78 171 66 181 64C192 62 198 72 188 80Q178 92 164 110Q198 122 198 152L198 188Q198 212 172 212L68 212Q42 212 42 188Z',
};

const TAIL_PATHS: Record<TailShapeKind, string> = {
  catTail:
    'M110 160C98 120 132 100 118 66C113 50 112 36 127 33C143 31 147 49 143 64C136 100 152 124 132 160Z',
  puffTail:
    'M108 158C96 130 96 80 114 66C128 54 148 66 144 92C140 116 142 138 132 158Z',
  sickleTail:
    'M112 158C100 124 102 74 128 48C146 32 166 44 156 66C148 82 132 82 132 102C132 122 140 140 132 158Z',
  spiralTail:
    'M110 158C102 128 100 84 122 70C144 58 162 76 154 98C148 118 136 128 132 158Z',
  wagTail:
    'M112 158C104 124 124 90 138 62C144 48 158 52 154 68C148 96 138 128 132 158Z',
  featherTail:
    'M110 158C96 126 92 78 110 64C120 56 126 70 128 84C132 60 144 48 156 58C168 68 158 96 146 110C156 100 168 104 164 122C160 138 142 148 132 158Z',
  mouseTail:
    'M115 158C104 134 108 112 124 94C140 76 138 56 126 46C120 40 124 32 134 34C152 38 156 64 138 88C124 106 120 128 131 158Z',
  lionTail:
    'M114 158C104 128 110 98 124 74C112 60 120 34 140 32C156 36 160 60 140 76C126 102 122 128 128 158Z',
  hippoTail:
    'M114 158C104 134 106 108 116 90C112 76 122 64 134 64C146 64 152 78 144 94C138 114 136 136 130 158Z',
  peacockFanTail:
    'M110 158Q72 152 38 132C24 122 24 100 42 96Q52 94 50 86C36 74 48 54 70 60Q76 62 78 54C74 36 92 26 106 40Q110 44 114 38C114 22 128 22 128 38Q132 44 136 40C150 26 168 36 164 54Q166 62 172 60C194 54 206 74 192 86Q190 94 200 96C218 100 218 122 204 132Q170 152 132 158Z',
  beeWingTail:
    'M112 158Q88 144 64 126C48 110 52 72 78 68C98 64 110 86 116 112Q121 106 126 112C132 86 144 64 164 68C190 72 194 110 178 126Q154 144 130 158Z',
  chameleonTail:
    'M112 158C96 124 94 64 124 44C152 26 172 52 166 84C160 112 142 126 132 158Z',
  giraffeTail:
    'M115 158C108 130 112 102 126 80C114 66 120 40 136 38C152 40 156 66 138 82C128 106 126 130 130 158Z',
  manedWolfTail:
    'M110 108C96 82 104 42 126 18C142 6 164 18 156 44C148 70 142 88 132 108Z',
  butterflyWingTail:
    'M114 158C88 172 52 170 40 148C30 130 44 114 64 112C20 100 16 42 54 28C86 18 110 56 116 98Q120 106 124 98C130 56 154 18 186 28C224 42 220 100 176 112C196 114 210 130 200 148C188 170 152 172 126 158Z',
};

export function getAnimalShapeSpec(species: AnimalSpecies = 'cat'): AnimalShapeSpec {
  const newSpec = getNewAnimalShapeSpec(species);
  if (newSpec) {
    return {
      headShape: 'cat',
      tailShape: 'catTail',
      headSvgPath: newSpec.headSvgPath,
      tailSvgPath: newSpec.tailSvgPath,
      headVb: newSpec.headVb,
      tailVb: newSpec.tailVb,
    };
  }
  if (species === 'chicken') {
    return {
      headShape: 'chickenComb',
      tailShape: 'featherTail',
      headSvgPath: HEAD_PATHS.chickenComb,
      tailSvgPath: TAIL_PATHS.featherTail,
      headVb: COMMON_HEAD_VB,
      tailVb: COMMON_TAIL_VB,
    };
  }
  if (species === 'mouse') {
    return {
      headShape: 'mouseHead',
      tailShape: 'mouseTail',
      headSvgPath: HEAD_PATHS.mouseHead,
      tailSvgPath: TAIL_PATHS.mouseTail,
      headVb: COMMON_HEAD_VB,
      tailVb: COMMON_TAIL_VB,
    };
  }
  if (species === 'lion') {
    return {
      headShape: 'lionHead',
      tailShape: 'lionTail',
      headSvgPath: HEAD_PATHS.lionHead,
      tailSvgPath: TAIL_PATHS.lionTail,
      headVb: COMMON_HEAD_VB,
      tailVb: COMMON_TAIL_VB,
    };
  }
  if (species === 'hippo') {
    return {
      headShape: 'hippoHead',
      tailShape: 'hippoTail',
      headSvgPath: HEAD_PATHS.hippoHead,
      tailSvgPath: TAIL_PATHS.hippoTail,
      headVb: COMMON_HEAD_VB,
      tailVb: COMMON_TAIL_VB,
    };
  }
  if (species === 'peacock') {
    return {
      headShape: 'peacockHead',
      tailShape: 'peacockFanTail',
      headSvgPath: HEAD_PATHS.peacockHead,
      tailSvgPath: TAIL_PATHS.peacockFanTail,
      headVb: COMMON_HEAD_VB,
      tailVb: PEACOCK_TAIL_VB,
    };
  }
  if (species === 'bee') {
    return {
      headShape: 'beeHead',
      tailShape: 'beeWingTail',
      headSvgPath: HEAD_PATHS.beeHead,
      tailSvgPath: TAIL_PATHS.beeWingTail,
      headVb: COMMON_HEAD_VB,
      tailVb: BEE_TAIL_VB,
    };
  }
  if (species === 'chameleon') {
    return {
      headShape: 'chameleonHead',
      tailShape: 'chameleonTail',
      headSvgPath: HEAD_PATHS.chameleonHead,
      tailSvgPath: TAIL_PATHS.chameleonTail,
      headVb: COMMON_HEAD_VB,
      tailVb: COMMON_TAIL_VB,
    };
  }
  if (species === 'giraffe') {
    return {
      headShape: 'giraffeHead',
      tailShape: 'giraffeTail',
      headSvgPath: HEAD_PATHS.giraffeHead,
      tailSvgPath: TAIL_PATHS.giraffeTail,
      headVb: GIRAFFE_HEAD_VB,
      tailVb: COMMON_TAIL_VB,
    };
  }
  if (species === 'manedWolf') {
    return {
      headShape: 'manedWolfHead',
      tailShape: 'manedWolfTail',
      headSvgPath: HEAD_PATHS.manedWolfHead,
      tailSvgPath: TAIL_PATHS.manedWolfTail,
      headVb: MANED_WOLF_HEAD_VB,
      tailVb: MANED_WOLF_TAIL_VB,
    };
  }
  if (species === 'butterfly') {
    return {
      headShape: 'butterflyHead',
      tailShape: 'butterflyWingTail',
      headSvgPath: HEAD_PATHS.butterflyHead,
      tailSvgPath: TAIL_PATHS.butterflyWingTail,
      headVb: COMMON_HEAD_VB,
      tailVb: BUTTERFLY_TAIL_VB,
    };
  }
  if (species === 'chick') {
    return {
      headShape: 'chickTuft',
      tailShape: 'puffTail',
      headSvgPath: HEAD_PATHS.chickTuft,
      tailSvgPath: TAIL_PATHS.puffTail,
      headVb: COMMON_HEAD_VB,
      tailVb: COMMON_TAIL_VB,
    };
  }
  if (species === 'corgi') {
    return {
      headShape: 'pointyDog',
      tailShape: 'puffTail',
      headSvgPath: HEAD_PATHS.pointyDog,
      tailSvgPath: TAIL_PATHS.puffTail,
      headVb: COMMON_HEAD_VB,
      tailVb: COMMON_TAIL_VB,
    };
  }
  if (species === 'husky') {
    return {
      headShape: 'pointyDog',
      tailShape: 'sickleTail',
      headSvgPath: HEAD_PATHS.pointyDog,
      tailSvgPath: TAIL_PATHS.sickleTail,
      headVb: COMMON_HEAD_VB,
      tailVb: COMMON_TAIL_VB,
    };
  }
  if (species === 'pug') {
    return {
      headShape: 'pugCornerEars',
      tailShape: 'spiralTail',
      headSvgPath: HEAD_PATHS.pugCornerEars,
      tailSvgPath: TAIL_PATHS.spiralTail,
      headVb: COMMON_HEAD_VB,
      tailVb: COMMON_TAIL_VB,
    };
  }
  if (species === 'dalmatian' || species === 'beagle') {
    return {
      headShape: 'floppyDog',
      tailShape: 'wagTail',
      headSvgPath: HEAD_PATHS.floppyDog,
      tailSvgPath: TAIL_PATHS.wagTail,
      headVb: COMMON_HEAD_VB,
      tailVb: COMMON_TAIL_VB,
    };
  }
  return {
    headShape: 'cat',
    tailShape: 'catTail',
    headSvgPath: HEAD_PATHS.cat,
    tailSvgPath: TAIL_PATHS.catTail,
    headVb: COMMON_HEAD_VB,
    tailVb: COMMON_TAIL_VB,
  };
}

export function traceRoundedRect(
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

export function traceTailPath(ctx: CanvasRenderingContext2D, species: AnimalSpecies = 'cat') {
  if (traceNewAnimalTailPath(ctx, species)) return;
  const { tailShape } = getAnimalShapeSpec(species);
  ctx.beginPath();
  if (tailShape === 'puffTail') {
    ctx.moveTo(108, 158);
    ctx.bezierCurveTo(96, 130, 96, 80, 114, 66);
    ctx.bezierCurveTo(128, 54, 148, 66, 144, 92);
    ctx.bezierCurveTo(140, 116, 142, 138, 132, 158);
  } else if (tailShape === 'sickleTail') {
    ctx.moveTo(112, 158);
    ctx.bezierCurveTo(100, 124, 102, 74, 128, 48);
    ctx.bezierCurveTo(146, 32, 166, 44, 156, 66);
    ctx.bezierCurveTo(148, 82, 132, 82, 132, 102);
    ctx.bezierCurveTo(132, 122, 140, 140, 132, 158);
  } else if (tailShape === 'spiralTail') {
    ctx.moveTo(110, 158);
    ctx.bezierCurveTo(102, 128, 100, 84, 122, 70);
    ctx.bezierCurveTo(144, 58, 162, 76, 154, 98);
    ctx.bezierCurveTo(148, 118, 136, 128, 132, 158);
  } else if (tailShape === 'wagTail') {
    ctx.moveTo(112, 158);
    ctx.bezierCurveTo(104, 124, 124, 90, 138, 62);
    ctx.bezierCurveTo(144, 48, 158, 52, 154, 68);
    ctx.bezierCurveTo(148, 96, 138, 128, 132, 158);
  } else if (tailShape === 'featherTail') {
    ctx.moveTo(110, 158);
    ctx.bezierCurveTo(96, 126, 92, 78, 110, 64);
    ctx.bezierCurveTo(120, 56, 126, 70, 128, 84);
    ctx.bezierCurveTo(132, 60, 144, 48, 156, 58);
    ctx.bezierCurveTo(168, 68, 158, 96, 146, 110);
    ctx.bezierCurveTo(156, 100, 168, 104, 164, 122);
    ctx.bezierCurveTo(160, 138, 142, 148, 132, 158);
  } else if (tailShape === 'mouseTail') {
    ctx.moveTo(115, 158);
    ctx.bezierCurveTo(104, 134, 108, 112, 124, 94);
    ctx.bezierCurveTo(140, 76, 138, 56, 126, 46);
    ctx.bezierCurveTo(120, 40, 124, 32, 134, 34);
    ctx.bezierCurveTo(152, 38, 156, 64, 138, 88);
    ctx.bezierCurveTo(124, 106, 120, 128, 131, 158);
  } else if (tailShape === 'lionTail') {
    ctx.moveTo(114, 158);
    ctx.bezierCurveTo(104, 128, 110, 98, 124, 74);
    ctx.bezierCurveTo(112, 60, 120, 34, 140, 32);
    ctx.bezierCurveTo(156, 36, 160, 60, 140, 76);
    ctx.bezierCurveTo(126, 102, 122, 128, 128, 158);
  } else if (tailShape === 'hippoTail') {
    ctx.moveTo(114, 158);
    ctx.bezierCurveTo(104, 134, 106, 108, 116, 90);
    ctx.bezierCurveTo(112, 76, 122, 64, 134, 64);
    ctx.bezierCurveTo(146, 64, 152, 78, 144, 94);
    ctx.bezierCurveTo(138, 114, 136, 136, 130, 158);
  } else if (tailShape === 'peacockFanTail') {
    ctx.moveTo(110, 158);
    ctx.quadraticCurveTo(72, 152, 38, 132);
    ctx.bezierCurveTo(24, 122, 24, 100, 42, 96);
    ctx.quadraticCurveTo(52, 94, 50, 86);
    ctx.bezierCurveTo(36, 74, 48, 54, 70, 60);
    ctx.quadraticCurveTo(76, 62, 78, 54);
    ctx.bezierCurveTo(74, 36, 92, 26, 106, 40);
    ctx.quadraticCurveTo(110, 44, 114, 38);
    ctx.bezierCurveTo(114, 22, 128, 22, 128, 38);
    ctx.quadraticCurveTo(132, 44, 136, 40);
    ctx.bezierCurveTo(150, 26, 168, 36, 164, 54);
    ctx.quadraticCurveTo(166, 62, 172, 60);
    ctx.bezierCurveTo(194, 54, 206, 74, 192, 86);
    ctx.quadraticCurveTo(190, 94, 200, 96);
    ctx.bezierCurveTo(218, 100, 218, 122, 204, 132);
    ctx.quadraticCurveTo(170, 152, 132, 158);
  } else if (tailShape === 'beeWingTail') {
    ctx.moveTo(112, 158);
    ctx.quadraticCurveTo(88, 144, 64, 126);
    ctx.bezierCurveTo(48, 110, 52, 72, 78, 68);
    ctx.bezierCurveTo(98, 64, 110, 86, 116, 112);
    ctx.quadraticCurveTo(121, 106, 126, 112);
    ctx.bezierCurveTo(132, 86, 144, 64, 164, 68);
    ctx.bezierCurveTo(190, 72, 194, 110, 178, 126);
    ctx.quadraticCurveTo(154, 144, 130, 158);
  } else if (tailShape === 'chameleonTail') {
    ctx.moveTo(112, 158);
    ctx.bezierCurveTo(96, 124, 94, 64, 124, 44);
    ctx.bezierCurveTo(152, 26, 172, 52, 166, 84);
    ctx.bezierCurveTo(160, 112, 142, 126, 132, 158);
  } else if (tailShape === 'giraffeTail') {
    ctx.moveTo(115, 158);
    ctx.bezierCurveTo(108, 130, 112, 102, 126, 80);
    ctx.bezierCurveTo(114, 66, 120, 40, 136, 38);
    ctx.bezierCurveTo(152, 40, 156, 66, 138, 82);
    ctx.bezierCurveTo(128, 106, 126, 130, 130, 158);
  } else if (tailShape === 'manedWolfTail') {
    ctx.moveTo(110, 108);
    ctx.bezierCurveTo(96, 82, 104, 42, 126, 18);
    ctx.bezierCurveTo(142, 6, 164, 18, 156, 44);
    ctx.bezierCurveTo(148, 70, 142, 88, 132, 108);
  } else if (tailShape === 'butterflyWingTail') {
    ctx.moveTo(114, 158);
    ctx.bezierCurveTo(88, 172, 52, 170, 40, 148);
    ctx.bezierCurveTo(30, 130, 44, 114, 64, 112);
    ctx.bezierCurveTo(20, 100, 16, 42, 54, 28);
    ctx.bezierCurveTo(86, 18, 110, 56, 116, 98);
    ctx.quadraticCurveTo(120, 106, 124, 98);
    ctx.bezierCurveTo(130, 56, 154, 18, 186, 28);
    ctx.bezierCurveTo(224, 42, 220, 100, 176, 112);
    ctx.bezierCurveTo(196, 114, 210, 130, 200, 148);
    ctx.bezierCurveTo(188, 170, 152, 172, 126, 158);
  } else {
    ctx.moveTo(110, 160);
    ctx.bezierCurveTo(98, 120, 132, 100, 118, 66);
    ctx.bezierCurveTo(113, 50, 112, 36, 127, 33);
    ctx.bezierCurveTo(143, 31, 147, 49, 143, 64);
    ctx.bezierCurveTo(136, 100, 152, 124, 132, 160);
  }
  ctx.closePath();
}

export function traceHeadBasePath(ctx: CanvasRenderingContext2D, species: AnimalSpecies = 'cat') {
  if (traceNewAnimalHeadBasePath(ctx, species)) return;
  ctx.beginPath();
  if (species === 'cat') {
    ctx.moveTo(40, 150);
    ctx.quadraticCurveTo(40, 108, 88, 106);
    ctx.lineTo(152, 106);
    ctx.quadraticCurveTo(200, 108, 200, 150);
    ctx.lineTo(200, 190);
    ctx.quadraticCurveTo(200, 212, 178, 212);
    ctx.lineTo(62, 212);
    ctx.quadraticCurveTo(40, 212, 40, 190);
  } else if (species === 'chicken' || species === 'chick') {
    const lx = species === 'chick' ? 44 : 42;
    const rx = species === 'chick' ? 196 : 198;
    ctx.moveTo(lx, 153);
    ctx.quadraticCurveTo(lx, 105, 120, 104);
    ctx.quadraticCurveTo(rx, 105, rx, 153);
    ctx.lineTo(rx, 188);
    ctx.quadraticCurveTo(rx, 212, rx - 26, 212);
    ctx.lineTo(lx + 26, 212);
    ctx.quadraticCurveTo(lx, 212, lx, 188);
  } else if (species === 'mouse') {
    // Plump mouse face
    ctx.moveTo(40, 154);
    ctx.quadraticCurveTo(40, 102, 120, 102);
    ctx.quadraticCurveTo(200, 102, 200, 154);
    ctx.lineTo(200, 188);
    ctx.quadraticCurveTo(200, 212, 174, 212);
    ctx.lineTo(66, 212);
    ctx.quadraticCurveTo(40, 212, 40, 188);
  } else if (species === 'lion') {
    // Fluffy scalloped lion mane contour
    ctx.moveTo(56, 204);
    ctx.quadraticCurveTo(38, 204, 36, 186);
    ctx.quadraticCurveTo(22, 174, 28, 154);
    ctx.quadraticCurveTo(18, 134, 32, 118);
    ctx.quadraticCurveTo(48, 96, 82, 94);
    ctx.quadraticCurveTo(100, 80, 120, 84);
    ctx.quadraticCurveTo(140, 80, 158, 94);
    ctx.quadraticCurveTo(192, 96, 208, 118);
    ctx.quadraticCurveTo(222, 134, 212, 154);
    ctx.quadraticCurveTo(218, 174, 204, 186);
    ctx.quadraticCurveTo(202, 204, 184, 204);
    ctx.quadraticCurveTo(164, 214, 142, 210);
    ctx.quadraticCurveTo(120, 215, 98, 210);
    ctx.quadraticCurveTo(76, 214, 56, 204);
  } else if (species === 'hippo') {
    // Pear-shaped chubby hippo face with wide adorable snout cheeks
    ctx.moveTo(52, 112);
    ctx.quadraticCurveTo(120, 96, 188, 112);
    ctx.quadraticCurveTo(194, 124, 202, 140);
    ctx.quadraticCurveTo(214, 164, 206, 186);
    ctx.quadraticCurveTo(204, 212, 174, 212);
    ctx.lineTo(66, 212);
    ctx.quadraticCurveTo(36, 212, 34, 186);
    ctx.quadraticCurveTo(26, 164, 38, 140);
    ctx.quadraticCurveTo(46, 124, 52, 112);
  } else if (species === 'peacock') {
    // Sleek plump peacock bird face
    ctx.moveTo(44, 152);
    ctx.quadraticCurveTo(44, 106, 120, 105);
    ctx.quadraticCurveTo(196, 106, 196, 152);
    ctx.lineTo(196, 188);
    ctx.quadraticCurveTo(196, 212, 170, 212);
    ctx.lineTo(70, 212);
    ctx.quadraticCurveTo(44, 212, 44, 188);
  } else if (species === 'bee') {
    // Plump adorable round honeybee face
    ctx.moveTo(42, 152);
    ctx.quadraticCurveTo(42, 105, 120, 104);
    ctx.quadraticCurveTo(198, 105, 198, 152);
    ctx.lineTo(198, 188);
    ctx.quadraticCurveTo(198, 212, 172, 212);
    ctx.lineTo(68, 212);
    ctx.quadraticCurveTo(42, 212, 42, 188);
  } else if (species === 'chameleon') {
    // Rounded cute chameleon head base
    ctx.moveTo(42, 152);
    ctx.quadraticCurveTo(42, 106, 120, 105);
    ctx.quadraticCurveTo(198, 106, 198, 152);
    ctx.lineTo(198, 188);
    ctx.quadraticCurveTo(198, 212, 172, 212);
    ctx.lineTo(68, 212);
    ctx.quadraticCurveTo(42, 212, 42, 188);
  } else if (species === 'giraffe') {
    // Long slender giraffe neck + tall rounded giraffe head + two cute ossicones
    ctx.moveTo(68, 84);
    ctx.quadraticCurveTo(68, 44, 91, 37);
    ctx.lineTo(88, 24);
    ctx.bezierCurveTo(83, 18, 87, 10, 95, 10);
    ctx.bezierCurveTo(103, 10, 107, 18, 101, 24);
    ctx.lineTo(103, 34);
    ctx.quadraticCurveTo(120, 31, 137, 34);
    ctx.lineTo(139, 24);
    ctx.bezierCurveTo(133, 18, 137, 10, 145, 10);
    ctx.bezierCurveTo(153, 10, 157, 18, 152, 24);
    ctx.lineTo(149, 37);
    ctx.quadraticCurveTo(172, 44, 172, 84);
    ctx.quadraticCurveTo(172, 106, 137, 104);
    ctx.lineTo(140, 204);
    ctx.quadraticCurveTo(140, 212, 132, 212);
    ctx.lineTo(108, 212);
    ctx.quadraticCurveTo(100, 212, 100, 204);
    ctx.lineTo(103, 104);
    ctx.quadraticCurveTo(68, 106, 68, 84);
  } else if (species === 'manedWolf') {
    // Sleek maned-wolf head sitting on raised chest
    ctx.moveTo(48, 112);
    ctx.quadraticCurveTo(48, 53, 120, 53);
    ctx.quadraticCurveTo(192, 53, 192, 112);
    ctx.quadraticCurveTo(190, 144, 156, 146);
    ctx.lineTo(84, 146);
    ctx.quadraticCurveTo(50, 144, 48, 112);
  } else if (species === 'butterfly') {
    // Plump cute rounded butterfly face
    ctx.moveTo(42, 152);
    ctx.quadraticCurveTo(42, 105, 120, 104);
    ctx.quadraticCurveTo(198, 105, 198, 152);
    ctx.lineTo(198, 188);
    ctx.quadraticCurveTo(198, 212, 172, 212);
    ctx.lineTo(68, 212);
    ctx.quadraticCurveTo(42, 212, 42, 188);
  } else {
    // Slightly fuller plump puppy face
    ctx.moveTo(40, 152);
    ctx.quadraticCurveTo(40, 103, 120, 103);
    ctx.quadraticCurveTo(200, 103, 200, 152);
    ctx.lineTo(200, 188);
    ctx.quadraticCurveTo(200, 212, 174, 212);
    ctx.lineTo(66, 212);
    ctx.quadraticCurveTo(40, 212, 40, 188);
  }
  ctx.closePath();
}

export function traceLeftEarPath(ctx: CanvasRenderingContext2D, species: AnimalSpecies = 'cat') {
  if (traceNewAnimalLeftEarPath(ctx, species)) return;
  ctx.beginPath();
  if (species === 'mouse') {
    // Big round cute mouse ear (left)
    ctx.moveTo(42, 126);
    ctx.bezierCurveTo(22, 114, 22, 72, 56, 66);
    ctx.bezierCurveTo(80, 62, 94, 82, 92, 106);
  } else if (species === 'chicken') {
    // Red chicken comb (crista) on top of head
    ctx.moveTo(94, 106);
    ctx.quadraticCurveTo(96, 72, 110, 83);
    ctx.quadraticCurveTo(120, 64, 132, 83);
    ctx.quadraticCurveTo(146, 72, 148, 106);
  } else if (species === 'chick') {
    // Cute fuzzy feather tuft on top of chick head
    ctx.moveTo(102, 106);
    ctx.quadraticCurveTo(106, 76, 118, 90);
    ctx.quadraticCurveTo(126, 68, 136, 90);
    ctx.quadraticCurveTo(142, 82, 144, 106);
  } else if (species === 'peacock') {
    // Royal 3-plume peacock crown crest (penacho)
    ctx.moveTo(98, 106);
    ctx.quadraticCurveTo(92, 86, 96, 76);
    ctx.quadraticCurveTo(102, 68, 108, 78);
    ctx.lineTo(113, 104);
    ctx.quadraticCurveTo(114, 76, 116, 68);
    ctx.quadraticCurveTo(120, 62, 124, 68);
    ctx.quadraticCurveTo(126, 76, 127, 104);
    ctx.lineTo(132, 78);
    ctx.quadraticCurveTo(138, 68, 144, 76);
    ctx.quadraticCurveTo(148, 86, 142, 106);
  } else if (species === 'bee') {
    // Left bee antenna with bobble tip
    ctx.moveTo(76, 110);
    ctx.quadraticCurveTo(64, 92, 60, 82);
    ctx.bezierCurveTo(52, 74, 58, 64, 68, 64);
    ctx.bezierCurveTo(78, 64, 82, 74, 74, 82);
    ctx.quadraticCurveTo(78, 94, 88, 106);
  } else if (species === 'butterfly') {
    // Left butterfly curled-tip antenna
    ctx.moveTo(76, 110);
    ctx.quadraticCurveTo(62, 92, 52, 80);
    ctx.bezierCurveTo(42, 72, 48, 62, 59, 64);
    ctx.bezierCurveTo(69, 66, 72, 78, 64, 82);
    ctx.quadraticCurveTo(74, 94, 88, 106);
  } else if (species === 'chameleon') {
    // Cute scalloped chameleon dorsal head crest (crista)
    ctx.moveTo(88, 107);
    ctx.quadraticCurveTo(96, 82, 108, 91);
    ctx.quadraticCurveTo(120, 70, 132, 91);
    ctx.quadraticCurveTo(144, 82, 152, 107);
  } else if (species === 'giraffe') {
    // Cute leaf-shaped giraffe ear (left)
    ctx.moveTo(72, 47);
    ctx.quadraticCurveTo(48, 39, 39, 50);
    ctx.quadraticCurveTo(42, 66, 70, 63);
  } else if (species === 'manedWolf') {
    // Extra-tall pointed Lobo-Guará ear (left)
    ctx.moveTo(50, 82);
    ctx.lineTo(46, 20);
    ctx.quadraticCurveTo(47, 10, 59, 17);
    ctx.lineTo(95, 58);
  } else if (species === 'corgi' || species === 'husky') {
    ctx.moveTo(44, 132);
    ctx.lineTo(39, 74);
    ctx.quadraticCurveTo(39, 64, 52, 72);
    ctx.lineTo(96, 106);
  } else if (species === 'pug') {
    ctx.moveTo(52, 114);
    ctx.lineTo(24, 122);
    ctx.quadraticCurveTo(18, 128, 26, 144);
    ctx.lineTo(44, 146);
  } else if (species === 'dalmatian' || species === 'beagle') {
    ctx.moveTo(48, 112);
    ctx.quadraticCurveTo(22, 120, 20, 154);
    ctx.quadraticCurveTo(20, 178, 38, 174);
    ctx.lineTo(46, 150);
  } else if (species === 'lion') {
    // Round lion cub ear peeking out from top-left of mane
    ctx.moveTo(32, 118);
    ctx.bezierCurveTo(24, 98, 34, 72, 56, 72);
    ctx.bezierCurveTo(70, 72, 78, 84, 82, 94);
    ctx.quadraticCurveTo(56, 102, 32, 118);
  } else if (species === 'hippo') {
    // Small rounded oval hippo ear (left)
    ctx.moveTo(52, 112);
    ctx.bezierCurveTo(44, 96, 50, 76, 64, 76);
    ctx.bezierCurveTo(78, 76, 84, 90, 84, 104);
    ctx.quadraticCurveTo(68, 106, 52, 112);
  } else {
    ctx.moveTo(46, 132);
    ctx.lineTo(47, 80);
    ctx.quadraticCurveTo(48, 70, 58, 75);
    ctx.lineTo(100, 108);
  }
  ctx.closePath();
}

export function traceRightEarPath(ctx: CanvasRenderingContext2D, species: AnimalSpecies = 'cat') {
  if (traceNewAnimalRightEarPath(ctx, species)) return;
  ctx.beginPath();
  if (species === 'mouse') {
    // Big round cute mouse ear (right)
    ctx.moveTo(198, 126);
    ctx.bezierCurveTo(218, 114, 218, 72, 184, 66);
    ctx.bezierCurveTo(160, 62, 146, 82, 148, 106);
  } else if (
    species === 'chicken' ||
    species === 'chick' ||
    species === 'peacock' ||
    species === 'chameleon'
  ) {
    // No separate right ear (crest/comb/tuft is traced in traceLeftEarPath)
    ctx.moveTo(120, 130);
  } else if (species === 'bee') {
    // Right bee antenna with bobble tip
    ctx.moveTo(164, 110);
    ctx.quadraticCurveTo(176, 92, 180, 82);
    ctx.bezierCurveTo(188, 74, 182, 64, 172, 64);
    ctx.bezierCurveTo(162, 64, 158, 74, 166, 82);
    ctx.quadraticCurveTo(162, 94, 152, 106);
  } else if (species === 'butterfly') {
    // Right butterfly curled-tip antenna
    ctx.moveTo(164, 110);
    ctx.quadraticCurveTo(178, 92, 188, 80);
    ctx.bezierCurveTo(198, 72, 192, 62, 181, 64);
    ctx.bezierCurveTo(171, 66, 168, 78, 176, 82);
    ctx.quadraticCurveTo(166, 94, 152, 106);
  } else if (species === 'giraffe') {
    // Cute leaf-shaped giraffe ear (right)
    ctx.moveTo(168, 47);
    ctx.quadraticCurveTo(192, 39, 201, 50);
    ctx.quadraticCurveTo(198, 66, 170, 63);
  } else if (species === 'manedWolf') {
    // Extra-tall pointed Lobo-Guará ear (right)
    ctx.moveTo(190, 82);
    ctx.lineTo(194, 20);
    ctx.quadraticCurveTo(193, 10, 181, 17);
    ctx.lineTo(145, 58);
  } else if (species === 'corgi' || species === 'husky') {
    ctx.moveTo(196, 132);
    ctx.lineTo(201, 74);
    ctx.quadraticCurveTo(201, 64, 188, 72);
    ctx.lineTo(144, 106);
  } else if (species === 'pug') {
    ctx.moveTo(188, 114);
    ctx.lineTo(216, 122);
    ctx.quadraticCurveTo(222, 128, 214, 144);
    ctx.lineTo(196, 146);
  } else if (species === 'dalmatian' || species === 'beagle') {
    ctx.moveTo(192, 112);
    ctx.quadraticCurveTo(218, 120, 220, 154);
    ctx.quadraticCurveTo(220, 178, 202, 174);
    ctx.lineTo(194, 150);
  } else if (species === 'lion') {
    // Round lion cub ear peeking out from top-right of mane
    ctx.moveTo(208, 118);
    ctx.bezierCurveTo(216, 98, 206, 72, 184, 72);
    ctx.bezierCurveTo(170, 72, 162, 84, 158, 94);
    ctx.quadraticCurveTo(184, 102, 208, 118);
  } else if (species === 'hippo') {
    // Small rounded oval hippo ear (right)
    ctx.moveTo(188, 112);
    ctx.bezierCurveTo(196, 96, 190, 76, 176, 76);
    ctx.bezierCurveTo(162, 76, 156, 90, 156, 104);
    ctx.quadraticCurveTo(172, 106, 188, 112);
  } else {
    ctx.moveTo(194, 132);
    ctx.lineTo(193, 80);
    ctx.quadraticCurveTo(192, 70, 182, 75);
    ctx.lineTo(140, 108);
  }
  ctx.closePath();
}

function traceCombinedHeadClip(ctx: CanvasRenderingContext2D, species: AnimalSpecies) {
  ctx.beginPath();
  traceLeftEarPath(ctx, species);
  ctx.save();
  // combine paths cleanly by tracing head after ears in subpaths
  ctx.restore();
}

export function paintAnimalTailInsideClip(
  ctx: CanvasRenderingContext2D,
  rawCfg: WobbleCatConfig
) {
  if (paintNewAnimalTailInsideClip(ctx, rawCfg)) return;
  const cfg = rawCfg.isGolden
    ? { ...rawCfg, c1: '#fbbf24', c2: '#b45309', tail: '#f59e0b' }
    : rawCfg;
  const species = cfg.species ?? 'cat';
  const p = cfg.pattern;

  if (species === 'corgi') {
    ctx.fillStyle = cfg.c1;
    ctx.fillRect(80, 20, 90, 150);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(124, 72, 18, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === 'husky') {
    ctx.fillStyle = cfg.c1;
    ctx.fillRect(80, 20, 90, 150);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(144, 58, 15, 16, 0.3, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === 'pug') {
    ctx.fillStyle = cfg.c1;
    ctx.fillRect(80, 20, 90, 150);
    // Cinnamon roll spiral inside pug tail
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(130, 90, 13, -0.4, Math.PI * 1.45);
    ctx.stroke();
  } else if (species === 'dalmatian') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(80, 20, 90, 150);
    ctx.fillStyle = cfg.c1;
    ctx.beginPath();
    ctx.arc(136, 76, 8, 0, Math.PI * 2);
    ctx.arc(124, 114, 9, 0, Math.PI * 2);
    ctx.arc(130, 142, 7, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === 'beagle') {
    ctx.fillStyle = cfg.c1;
    ctx.fillRect(80, 20, 90, 150);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(80, 20, 90, 56);
  } else if (species === 'mouse') {
    ctx.fillStyle = cfg.tail || '#f9a8d4';
    ctx.fillRect(80, 20, 95, 150);
    // Soft highlight along the slender pink mouse tail
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(121, 150);
    ctx.bezierCurveTo(114, 124, 120, 104, 132, 86);
    ctx.bezierCurveTo(144, 68, 142, 48, 132, 42);
    ctx.stroke();
  } else if (species === 'lion') {
    // Golden lion tail stem + mane-colored fluffy tip
    ctx.fillStyle = cfg.c1;
    ctx.fillRect(80, 20, 95, 150);
    ctx.fillStyle = cfg.c2 || '#b45309';
    ctx.beginPath();
    ctx.ellipse(136, 54, 24, 24, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === 'hippo') {
    // Short chubby hippo paddle tail
    ctx.fillStyle = cfg.tail || cfg.c1;
    ctx.fillRect(80, 20, 95, 150);
    ctx.fillStyle = cfg.c2 || '#ddd6fe';
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.ellipse(131, 78, 11, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  } else if (species === 'peacock') {
    // Majestic 7-plume peacock fan tail with iridescent feather eyes (ocelos)
    ctx.fillStyle = cfg.tail || '#10b981';
    ctx.fillRect(14, 12, 215, 160);

    // Subtle radial feather quills from tail base
    const featherEyes: Array<[number, number, number]> = [
      [42, 114, -0.82],
      [62, 74, -0.52],
      [91, 47, -0.26],
      [121, 38, 0],
      [151, 47, 0.26],
      [180, 74, 0.52],
      [200, 114, 0.82],
    ];

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    featherEyes.forEach(([ex, ey]) => {
      ctx.beginPath();
      ctx.moveTo(121, 154);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    });

    // Iridescent golden-turquoise-sapphire eyespots on every lobe
    featherEyes.forEach(([ex, ey, rot]) => {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(rot);

      // Gold-lime outer halo
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, 11, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Bright cyan-teal ring
      ctx.fillStyle = cfg.c2 || '#22d3ee';
      ctx.beginPath();
      ctx.ellipse(0, 0.5, 7.6, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      // Deep sapphire core
      ctx.fillStyle = cfg.c1 === '#f8fafc' ? '#3b82f6' : '#1e3a8a';
      ctx.beginPath();
      ctx.ellipse(0, 1.5, 4.4, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glossy highlight dot
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-1.4, -0.4, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  } else if (species === 'bee') {
    // Translucent fluttering honeybee wings behind body
    ctx.fillStyle = cfg.tail || '#bae6fd';
    ctx.fillRect(40, 48, 165, 120);

    // Shimmering wing highlight lobes & veins
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.ellipse(84, 94, 18, 12, -0.5, 0, Math.PI * 2);
    ctx.ellipse(158, 94, 18, 12, 0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(114, 144);
    ctx.quadraticCurveTo(96, 112, 74, 94);
    ctx.moveTo(128, 144);
    ctx.quadraticCurveTo(146, 112, 168, 94);
    ctx.stroke();
  } else if (species === 'chameleon') {
    // Curled spiral chameleon tail with colorful stripe & swirl lines
    ctx.fillStyle = cfg.tail || cfg.c1 || '#16a34a';
    ctx.fillRect(80, 20, 95, 150);

    // Colorful chameleon tail stripes
    ctx.fillStyle = cfg.c2 || '#fde047';
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.ellipse(115, 116, 16, 7, -0.35, 0, Math.PI * 2);
    ctx.ellipse(144, 60, 14, 7, 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Classic spiral swirl inside curled tail
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(133, 74, 17, -0.25, Math.PI * 1.45);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(133, 74, 8, Math.PI * 0.45, Math.PI * 1.75);
    ctx.stroke();
  } else if (species === 'giraffe') {
    // Slender giraffe tail ending in a fluffy brown/c2 tuft
    ctx.fillStyle = cfg.tail || cfg.c1 || '#fbbf24';
    ctx.fillRect(80, 20, 95, 150);
    ctx.fillStyle = cfg.c2 || '#92400e';
    ctx.beginPath();
    ctx.ellipse(135, 58, 18, 22, 0.15, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === 'manedWolf') {
    // Rufous-orange bushy Lobo-Guará tail with iconic white tip
    ctx.fillStyle = cfg.tail || cfg.c1 || '#ea580c';
    ctx.fillRect(80, 0, 96, 120);
    ctx.fillStyle = cfg.c2 || '#292129';
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.ellipse(121, 95, 11, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    // Crisp white/cream brush tip
    ctx.fillStyle = '#fffaf0';
    ctx.beginPath();
    ctx.ellipse(142, 24, 24, 24, 0.35, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === 'butterfly') {
    // Vibrant big symmetrical butterfly wings with classic dark rim & colorful spots/bands
    ctx.fillStyle = cfg.tail || cfg.c1 || '#fb923c';
    ctx.fillRect(10, 18, 222, 160);

    // Subtle dark outer monarch-style wing border clipped cleanly inside wing edge
    ctx.save();
    traceTailPath(ctx, 'butterfly');
    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.restore();

    // Inner upper forewing panels
    ctx.fillStyle = cfg.c1 || '#fb923c';
    for (const [wx, wy, rx, ry, rot] of [
      [62, 66, 26, 20, -0.45],
      [178, 66, 26, 20, 0.45],
    ] as const) {
      ctx.beginPath();
      ctx.ellipse(wx, wy, rx, ry, rot, 0, Math.PI * 2);
      ctx.fill();
    }

    // Pattern details on butterfly wings
    if (p === 'tabby') {
      // Bold colorful horizontal/diagonal wing bands
      ctx.fillStyle = cfg.c2 || '#fef08a';
      ctx.beginPath();
      ctx.ellipse(58, 56, 20, 9, -0.5, 0, Math.PI * 2);
      ctx.ellipse(182, 56, 20, 9, 0.5, 0, Math.PI * 2);
      ctx.ellipse(60, 138, 17, 9, 0.35, 0, Math.PI * 2);
      ctx.ellipse(180, 138, 17, 9, -0.35, 0, Math.PI * 2);
      ctx.fill();
    } else if (p === 'calico') {
      // Playful polka dots on forewings & hindwings
      ctx.fillStyle = cfg.c2 || '#fef08a';
      for (const [dx, dy, dr] of [
        [52, 50, 9],
        [78, 70, 7.5],
        [46, 84, 6.5],
        [188, 50, 9],
        [162, 70, 7.5],
        [194, 84, 6.5],
        [60, 142, 8.5],
        [180, 142, 8.5],
      ] as const) {
        ctx.beginPath();
        ctx.arc(dx, dy, dr, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Classic glowing eye-spots & teardrops on upper and lower lobes
      ctx.fillStyle = cfg.c2 || '#fef08a';
      for (const [ex, ey, rx, ry, rot] of [
        [56, 56, 15, 12, -0.4],
        [184, 56, 15, 12, 0.4],
        [58, 138, 11, 10, 0.3],
        [182, 138, 11, 10, -0.3],
      ] as const) {
        ctx.beginPath();
        ctx.ellipse(ex, ey, rx, ry, rot, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Crisp white sparkle dots along wing tips
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    for (const [sx, sy, sr] of [
      [38, 42, 4.2],
      [202, 42, 4.2],
      [28, 66, 3.2],
      [212, 66, 3.2],
      [44, 146, 3.6],
      [196, 146, 3.6],
    ] as const) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Delicate dark wing veins radiating from center
    ctx.strokeStyle = 'rgba(59, 51, 64, 0.34)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(114, 112);
    ctx.quadraticCurveTo(84, 82, 52, 56);
    ctx.moveTo(126, 112);
    ctx.quadraticCurveTo(156, 82, 188, 56);
    ctx.moveTo(112, 134);
    ctx.quadraticCurveTo(82, 140, 56, 140);
    ctx.moveTo(128, 134);
    ctx.quadraticCurveTo(158, 140, 184, 140);
    ctx.stroke();
  } else if (species === 'chicken' || species === 'chick') {
    ctx.fillStyle = cfg.tail;
    ctx.fillRect(80, 20, 95, 150);
    // Feather accent ribs inside tail plume
    ctx.strokeStyle = cfg.c1;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(118, 152);
    ctx.quadraticCurveTo(108, 104, 114, 78);
    ctx.moveTo(126, 152);
    ctx.quadraticCurveTo(136, 96, 148, 72);
    ctx.stroke();
  } else {
    // Cat
    if (p === 'tabby') {
      ctx.fillStyle = cfg.c1;
      for (const y of [38, 70, 102, 134]) {
        ctx.fillRect(90, y, 70, 14);
      }
    } else if (p === 'calico') {
      ctx.fillStyle = cfg.tail;
      ctx.fillRect(90, 20, 70, 58);
      ctx.fillStyle = cfg.c1;
      ctx.beginPath();
      ctx.ellipse(108, 116, 18, 16, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = cfg.c1;
      ctx.fillRect(90, 20, 70, 150);
      ctx.fillStyle = cfg.tail;
      ctx.fillRect(90, 20, 70, 46);
    }
  }
}

export function paintAnimalBoxFace(
  ctx: CanvasRenderingContext2D,
  rawCfg: WobbleCatConfig,
  opacity = 1
) {
  if (paintNewAnimalBoxFace(ctx, rawCfg, opacity)) return;
  const cfg = rawCfg.isGolden
    ? { ...rawCfg, c1: '#fbbf24', c2: '#b45309', tail: '#f59e0b' }
    : rawCfg;
  const species = cfg.species ?? 'cat';
  const p = cfg.pattern;

  if (species === 'chicken' || species === 'chick') {
    ctx.fillStyle = cfg.c1;
    ctx.globalAlpha = 0.96 * opacity;
    ctx.fillRect(62, 140, 116, 82);

    if (species === 'chicken' && p === 'tabby') {
      // Carijó speckled feather waves
      ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
      for (let ry = 152; ry <= 206; ry += 18) {
        for (let rx = 74; rx <= 166; rx += 22) {
          ctx.beginPath();
          ctx.arc(rx + ((ry / 18) % 2) * 8, ry, 6, 0, Math.PI);
          ctx.fill();
        }
      }
    } else if (species === 'chicken' && p === 'calico') {
      ctx.fillStyle = cfg.tail;
      ctx.globalAlpha = 0.7 * opacity;
      ctx.beginPath();
      ctx.arc(92, 186, 16, 0, Math.PI * 2);
      ctx.arc(150, 174, 14, 0, Math.PI * 2);
      ctx.fill();
    }

    // Folded cute paper wings on left & right sides of box body
    ctx.globalAlpha = opacity;
    ctx.fillStyle = cfg.tail || cfg.c1;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(73, 184, 12, 22, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(167, 184, 12, 22, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (species === 'mouse') {
    ctx.fillStyle = cfg.c1;
    ctx.globalAlpha = 0.94 * opacity;
    ctx.fillRect(62, 140, 116, 82);

    if (p === 'tabby') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(72 + i * 26, 140, 10, 82);
      }
    } else if (p === 'calico') {
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.72 * opacity;
      ctx.beginPath();
      ctx.ellipse(120, 188, 36, 26, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle paper joint peg dot on lower-right cube face
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(166, 204, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (species === 'lion') {
    ctx.fillStyle = cfg.c1;
    ctx.globalAlpha = 0.95 * opacity;
    ctx.fillRect(62, 140, 116, 82);

    // Cute scalloped lion chest mane bib at top of cube body
    ctx.fillStyle = cfg.c2 || '#b45309';
    ctx.beginPath();
    ctx.arc(82, 150, 20, 0, Math.PI * 2);
    ctx.arc(120, 156, 24, 0, Math.PI * 2);
    ctx.arc(158, 150, 20, 0, Math.PI * 2);
    ctx.fill();

    // Soft cream tummy oval
    ctx.fillStyle = '#fef3c7';
    ctx.globalAlpha = 0.72 * opacity;
    ctx.beginPath();
    ctx.ellipse(120, 198, 28, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle paper joint peg dot on lower-right cube face
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(166, 204, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (species === 'hippo') {
    ctx.fillStyle = cfg.c1;
    ctx.globalAlpha = 0.95 * opacity;
    ctx.fillRect(62, 140, 116, 82);

    // Chubby pastel hippo belly oval
    ctx.fillStyle = cfg.c2 || '#ddd6fe';
    ctx.globalAlpha = 0.85 * opacity;
    ctx.beginPath();
    ctx.ellipse(120, 188, 36, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle paper joint peg dot on lower-right cube face
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(166, 204, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (species === 'peacock') {
    ctx.fillStyle = cfg.c1;
    ctx.globalAlpha = 0.96 * opacity;
    ctx.fillRect(62, 140, 116, 82);

    // Scalloped iridescent peacock breast plumage waves
    ctx.fillStyle = cfg.c2 || '#22d3ee';
    ctx.globalAlpha = 0.45 * opacity;
    for (let ry = 166; ry <= 204; ry += 18) {
      for (let rx = 80; rx <= 160; rx += 20) {
        ctx.beginPath();
        ctx.arc(rx + ((ry / 18) % 2) * 8, ry, 7, 0, Math.PI);
        ctx.fill();
      }
    }

    // Folded cute jewel-toned peacock wings on left & right sides
    ctx.globalAlpha = opacity;
    ctx.fillStyle = cfg.tail || '#10b981';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(73, 186, 12, 23, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(167, 186, 12, 23, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (species === 'bee') {
    // Classic golden & dark-cocoa horizontal bee stripes on cube body
    ctx.fillStyle = cfg.c1 || '#fbbf24';
    ctx.globalAlpha = 0.96 * opacity;
    ctx.fillRect(62, 140, 116, 82);

    ctx.fillStyle = cfg.c2 || '#3b3340';
    ctx.fillRect(62, 155, 116, 14);
    ctx.fillRect(62, 183, 116, 14);

    // Cute folded pastel wing tips at left & right edges
    ctx.globalAlpha = opacity;
    ctx.fillStyle = cfg.tail || '#bae6fd';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(72, 174, 10, 19, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(168, 174, 10, 19, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Subtle paper joint peg dot
    ctx.fillStyle = '#ffffff';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(166, 206, 4.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (species === 'chameleon') {
    // Vibrant chameleon body with optional rainbow bands or polka spots
    ctx.fillStyle = cfg.c1 || '#22c55e';
    ctx.globalAlpha = 0.96 * opacity;
    ctx.fillRect(62, 140, 116, 82);

    if (p === 'tabby') {
      ctx.fillStyle = cfg.c2 || '#fde047';
      ctx.globalAlpha = 0.85 * opacity;
      for (const bx of [76, 113, 150]) {
        ctx.fillRect(bx, 140, 14, 82);
      }
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.fillRect(94, 140, 11, 82);
      ctx.fillRect(131, 140, 11, 82);
    } else if (p === 'calico') {
      ctx.fillStyle = cfg.c2 || '#fde047';
      ctx.globalAlpha = 0.88 * opacity;
      for (const [sx, sy, sr] of [
        [82, 162, 10],
        [120, 154, 11],
        [156, 166, 9],
        [98, 194, 9],
        [140, 192, 10],
      ]) {
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Soft lighter belly oval
    ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
    ctx.globalAlpha = opacity;
    ctx.beginPath();
    ctx.ellipse(120, 198, 34, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle paper joint peg dot
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(166, 204, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (species === 'giraffe') {
    // Golden giraffe cube body with warm giraffe spots on flanks
    ctx.fillStyle = cfg.c1 || '#fbbf24';
    ctx.globalAlpha = 0.96 * opacity;
    ctx.fillRect(62, 140, 116, 82);

    ctx.fillStyle = cfg.c2 || '#92400e';
    ctx.globalAlpha = 0.88 * opacity;
    for (const [sx, sy, rx, ry, rot] of [
      [78, 158, 11, 9, -0.25],
      [161, 160, 11, 9, 0.25],
      [82, 192, 10, 11, 0.2],
      [154, 191, 10, 9, -0.2],
    ]) {
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, ry, rot, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle paper joint peg dot
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(166, 204, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (species === 'manedWolf') {
    // Raised rufous Lobo-Guará box body (y = 82..152) with dark dorsal mane & white chest bib
    ctx.fillStyle = cfg.c1 || '#ea580c';
    ctx.globalAlpha = 0.96 * opacity;
    ctx.fillRect(66, 82, 108, 70);

    // Dark shoulder mane patches on upper left & right flanks
    ctx.fillStyle = cfg.c2 || '#292129';
    ctx.globalAlpha = 0.9 * opacity;
    ctx.beginPath();
    ctx.ellipse(76, 94, 22, 18, -0.3, 0, Math.PI * 2);
    ctx.ellipse(164, 94, 22, 18, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Cream/white chest bib
    ctx.fillStyle = '#fffaf0';
    ctx.globalAlpha = 0.92 * opacity;
    ctx.beginPath();
    ctx.ellipse(120, 104, 26, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle paper joint peg dot on lower-right cube face
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(162, 140, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (species === 'butterfly') {
    // Colorful plump butterfly body cube with cozy belly oval & folded lower wing scallops
    ctx.fillStyle = cfg.c1 || '#fb923c';
    ctx.globalAlpha = 0.96 * opacity;
    ctx.fillRect(62, 140, 116, 82);

    // Soft bright pastel belly oval & segment bands
    ctx.fillStyle = cfg.c2 || '#fef08a';
    ctx.globalAlpha = 0.72 * opacity;
    ctx.beginPath();
    ctx.ellipse(120, 188, 30, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(59, 51, 64, 0.25)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(96, 178);
    ctx.quadraticCurveTo(120, 184, 144, 178);
    ctx.moveTo(94, 194);
    ctx.quadraticCurveTo(120, 200, 146, 194);
    ctx.stroke();

    // Cute folded wing edge accents on left & right cube edges
    ctx.globalAlpha = opacity;
    ctx.fillStyle = cfg.tail || cfg.c1 || '#f97316';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(70, 176, 10, 20, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(170, 176, 10, 20, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Subtle paper joint peg dot
    ctx.fillStyle = '#ffffff';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(166, 206, 4.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (species === 'dalmatian') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(62, 140, 116, 82);
    ctx.fillStyle = cfg.c1;
    ctx.beginPath();
    ctx.arc(82, 174, 11, 0, Math.PI * 2);
    ctx.arc(154, 166, 12, 0, Math.PI * 2);
    ctx.arc(124, 198, 9, 0, Math.PI * 2);
    ctx.arc(76, 204, 7, 0, Math.PI * 2);
    ctx.fill();
  } else if (species !== 'cat') {
    // Clean solid color paper cube body like the reference dogs image
    ctx.fillStyle = cfg.c1;
    ctx.globalAlpha = 0.92 * opacity;
    ctx.fillRect(62, 140, 116, 82);
    // Subtle paper joint peg dot on the lower-right side of the cube
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(166, 204, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (p === 'tabby') {
    ctx.fillStyle = cfg.c1;
    ctx.globalAlpha = 0.55 * opacity;
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(66 + i * 20, 140, 9, 82);
    }
  } else if (p === 'calico') {
    ctx.globalAlpha = 0.6 * opacity;
    ctx.fillStyle = cfg.c1;
    ctx.beginPath();
    ctx.arc(84, 168, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(160, 154, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = cfg.c2;
    ctx.beginPath();
    ctx.arc(150, 190, 20, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = cfg.c1;
    ctx.globalAlpha = 0.5 * opacity;
    ctx.fillRect(62, 140, 116, 82);
  }
}

export function drawAnimalFaceDetails(
  ctx: CanvasRenderingContext2D,
  rawCfg: WobbleCatConfig,
  opacity: number,
  blink: boolean
) {
  if (
    drawNewAnimalFaceDetails(
      ctx,
      rawCfg,
      opacity,
      blink,
      traceHeadBasePath,
      traceLeftEarPath,
      traceRightEarPath
    )
  ) {
    return;
  }
  const cfg = rawCfg.isGolden
    ? { ...rawCfg, c1: '#fbbf24', c2: '#b45309', tail: '#f59e0b' }
    : rawCfg;
  const species = cfg.species ?? 'cat';
  const p = cfg.pattern;
  const c1 = cfg.c1;
  const c2 = cfg.c2;

  if (species === 'cat') {
    // Original Cat rendering
    const earFill = p === 'calico' ? '#ffffff' : c1;
    ctx.fillStyle = earFill;
    traceLeftEarPath(ctx, 'cat');
    ctx.fill();
    traceRightEarPath(ctx, 'cat');
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    traceHeadBasePath(ctx, 'cat');
    ctx.fill();

    ctx.save();
    traceHeadBasePath(ctx, 'cat');
    ctx.clip();
    if (p === 'tabby') {
      ctx.fillStyle = c1;
      traceRoundedRect(ctx, 111, 104, 18, 30, 9);
      ctx.fill();

      ctx.save();
      ctx.translate(91, 117);
      ctx.rotate(-0.14);
      traceRoundedRect(ctx, -7.5, -11, 15, 22, 7.5);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(149, 117);
      ctx.rotate(0.14);
      traceRoundedRect(ctx, -7.5, -11, 15, 22, 7.5);
      ctx.fill();
      ctx.restore();

      traceRoundedRect(ctx, 34, 148, 22, 10, 5);
      ctx.fill();
      traceRoundedRect(ctx, 34, 164, 18, 9, 4.5);
      ctx.fill();
      traceRoundedRect(ctx, 184, 148, 22, 10, 5);
      ctx.fill();
      traceRoundedRect(ctx, 188, 164, 18, 9, 4.5);
      ctx.fill();
    } else if (p === 'calico') {
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.ellipse(58, 108, 42, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.ellipse(192, 132, 34, 44, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Inner pink cat ears
    ctx.fillStyle = '#ffc3d5';
    ctx.beginPath();
    ctx.moveTo(54, 124);
    ctx.lineTo(55, 90);
    ctx.lineTo(86, 110);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(186, 124);
    ctx.lineTo(185, 90);
    ctx.lineTo(154, 110);
    ctx.closePath();
    ctx.fill();

    // Cat paws
    const pawL = c1;
    const pawR = p === 'calico' ? c2 : c1;
    ctx.lineWidth = 2;
    ctx.strokeStyle = INK;
    ctx.fillStyle = pawL;
    ctx.beginPath();
    ctx.ellipse(82, 205, 17, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = pawR;
    ctx.beginPath();
    ctx.ellipse(158, 205, 17, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cheeks
    ctx.save();
    ctx.fillStyle = '#ffb1c7';
    ctx.globalAlpha = 0.85 * opacity;
    ctx.beginPath();
    ctx.ellipse(68, 171, 12, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(172, 171, 12, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Eyes
    drawCartoonEyes(ctx, blink, false);

    // Cat nose & mouth
    ctx.fillStyle = '#f4829f';
    ctx.beginPath();
    ctx.ellipse(120, 166, 4.5, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(112, 172);
    ctx.quadraticCurveTo(116, 178.5, 120, 172);
    ctx.quadraticCurveTo(124, 178.5, 128, 172);
    ctx.stroke();

    // Whiskers
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(50, 162);
    ctx.lineTo(72, 164);
    ctx.moveTo(50, 171);
    ctx.lineTo(72, 169);
    ctx.moveTo(190, 162);
    ctx.lineTo(168, 164);
    ctx.moveTo(190, 171);
    ctx.lineTo(168, 169);
    ctx.stroke();
    return;
  }

  // =========================================================================
  // WOBBLE CHICKENS & CHICKS (Galinha & Pintinho)
  // =========================================================================
  if (species === 'chicken' || species === 'chick') {
    // 1. Comb / feather tuft on top
    ctx.fillStyle = species === 'chicken' ? c2 || '#ef4444' : c2 || '#f59e0b';
    traceLeftEarPath(ctx, species);
    ctx.fill();

    // 2. Plump round chicken head
    ctx.fillStyle = c1;
    traceHeadBasePath(ctx, species);
    ctx.fill();

    // Optional carijó or speckled markings clipped inside head
    ctx.save();
    traceHeadBasePath(ctx, species);
    ctx.clip();
    if (species === 'chicken' && p === 'tabby') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      for (const [fx, fy] of [
        [72, 124],
        [168, 124],
        [56, 152],
        [184, 152],
      ]) {
        ctx.beginPath();
        ctx.arc(fx, fy, 11, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (species === 'chicken' && p === 'calico') {
      ctx.fillStyle = cfg.tail;
      ctx.globalAlpha = 0.72 * opacity;
      ctx.beginPath();
      ctx.arc(64, 124, 24, 0, Math.PI * 2);
      ctx.arc(178, 134, 20, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 3. Cute orange chicken feet at bottom corners
    ctx.fillStyle = '#fb923c';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    for (const fx of [72, 168]) {
      ctx.beginPath();
      ctx.ellipse(fx, 206, 13, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 4. Rosy blush cheeks
    ctx.save();
    ctx.fillStyle = '#ff8fab';
    ctx.globalAlpha = 0.85 * opacity;
    ctx.beginPath();
    ctx.ellipse(66, 170, 11, 7, 0, 0, Math.PI * 2);
    ctx.ellipse(174, 170, 11, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5. Big glossy eyes
    drawCartoonEyes(ctx, blink, true);

    // 6. Red wattle (barbela) under beak for grown chickens
    if (species === 'chicken') {
      ctx.fillStyle = c2 || '#ef4444';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(114, 184, 5.5, 8.5, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(126, 184, 5.5, 8.5, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 7. Bright orange diamond/triangle chicken beak
    ctx.fillStyle = '#fb923c';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(106, 164);
    ctx.lineTo(120, 154);
    ctx.lineTo(134, 164);
    ctx.lineTo(120, 177);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Beak smile line
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(109, 165);
    ctx.quadraticCurveTo(120, 170, 131, 165);
    ctx.stroke();
    return;
  }

  // =========================================================================
  // WOBBLE MICE (Ratinho)
  // =========================================================================
  if (species === 'mouse') {
    // 1. Big round mouse ears
    ctx.fillStyle = c1;
    traceLeftEarPath(ctx, 'mouse');
    ctx.fill();
    traceRightEarPath(ctx, 'mouse');
    ctx.fill();

    // Soft pastel pink inner ears
    ctx.fillStyle = c2 || '#f9a8d4';
    ctx.beginPath();
    ctx.ellipse(58, 93, 18, 17, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(182, 93, 18, 17, 0.25, 0, Math.PI * 2);
    ctx.fill();

    // 2. Plump mouse head
    ctx.fillStyle = c1;
    traceHeadBasePath(ctx, 'mouse');
    ctx.fill();

    // Optional fur pattern clipped inside head
    ctx.save();
    traceHeadBasePath(ctx, 'mouse');
    ctx.clip();
    if (p === 'tabby') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      traceRoundedRect(ctx, 112, 102, 16, 26, 8);
      ctx.fill();
      traceRoundedRect(ctx, 90, 106, 12, 20, 6);
      ctx.fill();
      traceRoundedRect(ctx, 138, 106, 12, 20, 6);
      ctx.fill();
    } else if (p === 'calico') {
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.78 * opacity;
      ctx.beginPath();
      ctx.ellipse(120, 184, 52, 32, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Cute soft muzzle highlight
    ctx.save();
    ctx.fillStyle = '#fff5f7';
    ctx.globalAlpha = 0.75 * opacity;
    ctx.beginPath();
    ctx.ellipse(120, 176, 36, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Cute pink mouse paws at bottom corners
    ctx.fillStyle = c2 || '#f9a8d4';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.ellipse(66, 202, 13, 9, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(174, 202, 13, 9, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 4. Rosy blush cheeks
    ctx.save();
    ctx.fillStyle = '#ff8fab';
    ctx.globalAlpha = 0.85 * opacity;
    ctx.beginPath();
    ctx.ellipse(65, 171, 11, 7, 0, 0, Math.PI * 2);
    ctx.ellipse(175, 171, 11, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5. Big glossy cartoon eyes
    drawCartoonEyes(ctx, blink, true);

    // 6. Cute pink heart/button mouse nose + shine dot
    ctx.fillStyle = '#f472b6';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.ellipse(120, 164, 8, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(117.5, 162, 2.5, 1.3, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Happy :3 smile
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(108, 174);
    ctx.quadraticCurveTo(114, 181, 120, 174);
    ctx.quadraticCurveTo(126, 181, 132, 174);
    ctx.stroke();

    // 7. Crisp curved mouse whiskers
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(46, 160);
    ctx.quadraticCurveTo(64, 159, 78, 164);
    ctx.moveTo(43, 169);
    ctx.quadraticCurveTo(62, 168, 77, 170);
    ctx.moveTo(48, 178);
    ctx.quadraticCurveTo(64, 176, 78, 175);

    ctx.moveTo(194, 160);
    ctx.quadraticCurveTo(176, 159, 162, 164);
    ctx.moveTo(197, 169);
    ctx.quadraticCurveTo(178, 168, 163, 170);
    ctx.moveTo(192, 178);
    ctx.quadraticCurveTo(176, 176, 162, 175);
    ctx.stroke();
    return;
  }

  // =========================================================================
  // WOBBLE LIONS (Leão)
  // =========================================================================
  if (species === 'lion') {
    // 1. Round lion cub ears peeking behind mane
    ctx.fillStyle = c1;
    traceLeftEarPath(ctx, 'lion');
    ctx.fill();
    traceRightEarPath(ctx, 'lion');
    ctx.fill();

    // Cream inner ears
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.ellipse(54, 88, 11, 10, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(186, 88, 11, 10, 0.35, 0, Math.PI * 2);
    ctx.fill();

    // 2. Fluffy scalloped mane
    ctx.fillStyle = c2 || '#b45309';
    traceHeadBasePath(ctx, 'lion');
    ctx.fill();

    // 3. Cute golden lion face inside the mane
    ctx.fillStyle = c1;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(56, 152);
    ctx.quadraticCurveTo(56, 109, 120, 109);
    ctx.quadraticCurveTo(184, 109, 184, 152);
    ctx.lineTo(184, 178);
    ctx.quadraticCurveTo(184, 200, 160, 200);
    ctx.lineTo(80, 200);
    ctx.quadraticCurveTo(56, 200, 56, 178);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cream muzzle cushion
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.ellipse(120, 174, 34, 19, 0, 0, Math.PI * 2);
    ctx.fill();

    // 4. Cute lion paws resting on bottom corners
    ctx.fillStyle = c1;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(72, 198, 14, 9, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(168, 198, 14, 9, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 5. Rosy blush cheeks
    ctx.save();
    ctx.fillStyle = '#ff8fab';
    ctx.globalAlpha = 0.85 * opacity;
    ctx.beginPath();
    ctx.ellipse(73, 167, 10, 6.5, 0, 0, Math.PI * 2);
    ctx.ellipse(167, 167, 10, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 6. Big glossy cartoon eyes
    drawCartoonEyes(ctx, blink, true);

    // 7. Cute rounded triangular lion nose + shine dot
    ctx.fillStyle = '#78350f';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(111, 161);
    ctx.quadraticCurveTo(120, 158, 129, 161);
    ctx.quadraticCurveTo(126, 170, 120, 171);
    ctx.quadraticCurveTo(114, 170, 111, 161);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(117, 162, 2.5, 1.2, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Happy :3 cub smile
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(120, 171);
    ctx.lineTo(120, 175);
    ctx.moveTo(108, 175);
    ctx.quadraticCurveTo(114, 182, 120, 175);
    ctx.quadraticCurveTo(126, 182, 132, 175);
    ctx.stroke();

    // Lion whiskers
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(64, 164);
    ctx.lineTo(84, 167);
    ctx.moveTo(64, 173);
    ctx.lineTo(84, 173);
    ctx.moveTo(176, 164);
    ctx.lineTo(156, 167);
    ctx.moveTo(176, 173);
    ctx.lineTo(156, 173);
    ctx.stroke();
    return;
  }

  // =========================================================================
  // WOBBLE HIPPOS (Hipopótamo)
  // =========================================================================
  if (species === 'hippo') {
    // 1. Small rounded oval hippo ears
    ctx.fillStyle = c1;
    traceLeftEarPath(ctx, 'hippo');
    ctx.fill();
    traceRightEarPath(ctx, 'hippo');
    ctx.fill();

    // Pastel inner ear ovals
    ctx.fillStyle = c2 || '#ddd6fe';
    ctx.beginPath();
    ctx.ellipse(65, 92, 9, 10, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(175, 92, 9, 10, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // 2. Chubby pear-shaped hippo head
    ctx.fillStyle = c1;
    traceHeadBasePath(ctx, 'hippo');
    ctx.fill();

    // 3. Cute big glossy cartoon eyes sitting on the upper forehead
    ctx.save();
    ctx.translate(0, -10);
    drawCartoonEyes(ctx, blink, true);
    ctx.restore();

    // 4. Big plump pastel hippo snout oval
    ctx.fillStyle = c2 || '#ddd6fe';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(120, 180, 68, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rosy blush cheeks on sides of snout
    ctx.save();
    ctx.fillStyle = '#ff8fab';
    ctx.globalAlpha = 0.85 * opacity;
    ctx.beginPath();
    ctx.ellipse(58, 173, 10, 6.5, 0, 0, Math.PI * 2);
    ctx.ellipse(182, 173, 10, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5. Two cute hippo nostrils + tiny shine dots
    for (const [nx, ny, rot] of [
      [96, 170, -0.25],
      [144, 170, 0.25],
    ]) {
      ctx.save();
      ctx.translate(nx, ny);
      ctx.rotate(rot);
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.ellipse(0, 0, 7, 4.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath();
      ctx.ellipse(-2, -1.3, 2.2, 1.1, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 6. Two adorable tiny rounded white hippo teeth + wide friendly smile
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    for (const tx of [96, 144]) {
      ctx.beginPath();
      ctx.roundRect(tx - 6.5, 189, 13, 10, [2, 2, 5, 5]);
      ctx.fill();
      ctx.stroke();
    }

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(82, 186);
    ctx.quadraticCurveTo(120, 198, 158, 186);
    ctx.stroke();

    // 7. Cute chunky hippo paws at bottom corners
    ctx.fillStyle = c1;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(58, 203, 14, 9.5, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(182, 203, 14, 9.5, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    return;
  }

  // =========================================================================
  // WOBBLE PEACOCKS (Pavão)
  // =========================================================================
  if (species === 'peacock') {
    // 1. Royal 3-feather peacock crest (penacho) on top of head
    ctx.fillStyle = c1;
    traceLeftEarPath(ctx, 'peacock');
    ctx.fill();

    // Jewel-toned crest teardrop tips
    for (const [cxTip, cyTip, fill] of [
      [101, 79, c2 || '#22d3ee'],
      [120, 70, '#fde047'],
      [139, 79, c2 || '#22d3ee'],
    ] as const) {
      ctx.fillStyle = fill;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cxTip, cyTip, 5.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 2. Sleek plump peacock head
    ctx.fillStyle = c1;
    traceHeadBasePath(ctx, 'peacock');
    ctx.fill();

    // Classic cute white curved eye-mask cheek patches
    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = 0.92 * opacity;
    ctx.beginPath();
    ctx.ellipse(83, 154, 24, 17, -0.18, 0, Math.PI * 2);
    ctx.ellipse(157, 154, 24, 17, 0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = opacity;

    // 3. Cute orange bird feet at bottom corners
    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    for (const fx of [58, 182]) {
      ctx.beginPath();
      ctx.ellipse(fx, 204, 13, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 4. Glossy cartoon eyes
    drawCartoonEyes(ctx, blink, true);

    // 5. Rosy cheeks
    ctx.save();
    ctx.fillStyle = '#ff8fab';
    ctx.globalAlpha = 0.85 * opacity;
    ctx.beginPath();
    ctx.ellipse(61, 171, 9.5, 6.2, 0, 0, Math.PI * 2);
    ctx.ellipse(179, 171, 9.5, 6.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 6. Bright golden-amber peacock beak
    ctx.fillStyle = '#fbbf24';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(106, 170);
    ctx.quadraticCurveTo(120, 160, 134, 170);
    ctx.quadraticCurveTo(124, 188, 120, 190);
    ctx.quadraticCurveTo(116, 188, 106, 170);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Specular dot & gentle beak smile line
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath();
    ctx.ellipse(116, 169, 3.2, 1.8, -0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(110, 173);
    ctx.quadraticCurveTo(120, 179, 130, 173);
    ctx.stroke();
    return;
  }

  // =========================================================================
  // WOBBLE BEES (Abelha)
  // =========================================================================
  if (species === 'bee') {
    // 1. Cute bee antennas with glowing bobble tips
    ctx.fillStyle = c2 || '#3b3340';
    traceLeftEarPath(ctx, 'bee');
    ctx.fill();
    traceRightEarPath(ctx, 'bee');
    ctx.fill();

    // Antenna bobble color accents
    for (const [ax, ay] of [
      [67, 73],
      [173, 73],
    ] as const) {
      ctx.fillStyle = c1 || '#fbbf24';
      ctx.beginPath();
      ctx.arc(ax, ay, 7.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.beginPath();
      ctx.arc(ax - 2, ay - 2, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Plump sunny bee head
    ctx.fillStyle = c1 || '#fbbf24';
    traceHeadBasePath(ctx, 'bee');
    ctx.fill();

    // Soft cute forehead bee-cap stripe inside head
    ctx.save();
    traceHeadBasePath(ctx, 'bee');
    ctx.clip();
    ctx.fillStyle = c2 || '#3b3340';
    ctx.fillRect(42, 102, 156, 22);
    ctx.restore();

    // 3. Cute glossy cartoon eyes
    drawCartoonEyes(ctx, blink, true);

    // 4. Rosy blush cheeks
    ctx.save();
    ctx.fillStyle = '#ff8fab';
    ctx.globalAlpha = 0.85 * opacity;
    ctx.beginPath();
    ctx.ellipse(62, 171, 10, 6.5, 0, 0, Math.PI * 2);
    ctx.ellipse(178, 171, 10, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5. Sweet smiling mouth & tiny happy tongue
    ctx.fillStyle = '#ff6b8b';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(106, 172);
    ctx.quadraticCurveTo(120, 189, 134, 172);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 6. Cute tiny dark-cocoa paws gripping the bottom edge
    ctx.fillStyle = c2 || '#3b3340';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    for (const px of [58, 182]) {
      ctx.beginPath();
      ctx.ellipse(px, 203, 12, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    return;
  }

  // =========================================================================
  // WOBBLE CHAMELEONS (Camaleão)
  // =========================================================================
  if (species === 'chameleon') {
    // 1. Scalloped dorsal head crest (crista)
    ctx.fillStyle = c2 || '#fde047';
    traceLeftEarPath(ctx, 'chameleon');
    ctx.fill();

    // 2. Plump chameleon head
    ctx.fillStyle = c1 || '#22c55e';
    traceHeadBasePath(ctx, 'chameleon');
    ctx.fill();

    // Pattern markings clipped cleanly inside head
    ctx.save();
    traceHeadBasePath(ctx, 'chameleon');
    ctx.clip();
    if (p === 'tabby') {
      ctx.fillStyle = c2 || '#fde047';
      ctx.globalAlpha = 0.72 * opacity;
      traceRoundedRect(ctx, 112, 103, 16, 24, 8);
      ctx.fill();
      traceRoundedRect(ctx, 40, 126, 26, 12, 6);
      ctx.fill();
      traceRoundedRect(ctx, 174, 126, 26, 12, 6);
      ctx.fill();
    } else if (p === 'calico') {
      ctx.fillStyle = c2 || '#fde047';
      ctx.globalAlpha = 0.8 * opacity;
      ctx.beginPath();
      ctx.arc(62, 124, 11, 0, Math.PI * 2);
      ctx.arc(178, 124, 11, 0, Math.PI * 2);
      ctx.arc(120, 118, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    // Soft bright chin/muzzle highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.globalAlpha = opacity;
    ctx.beginPath();
    ctx.ellipse(120, 192, 54, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Iconic chameleon turret eye domes framing the glossy eyes
    for (const ex of [91, 149]) {
      ctx.fillStyle = c1 || '#22c55e';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(ex, 150, 20.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.fillStyle = c2 || '#fde047';
      ctx.globalAlpha = 0.55 * opacity;
      ctx.beginPath();
      ctx.arc(ex, 150, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 4. Glossy cartoon eyes centered inside the turret domes
    drawCartoonEyes(ctx, blink, true);

    // 5. Rosy blush cheeks
    ctx.save();
    ctx.fillStyle = '#ff8fab';
    ctx.globalAlpha = 0.88 * opacity;
    ctx.beginPath();
    ctx.ellipse(63, 176, 10, 6.2, 0, 0, Math.PI * 2);
    ctx.ellipse(177, 176, 10, 6.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 6. Cute tiny chameleon nostrils
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(114, 166, 2.5, 0, Math.PI * 2);
    ctx.arc(126, 166, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // 7. Wide cheerful smile + playful curled pink chameleon tongue
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(100, 177);
    ctx.quadraticCurveTo(120, 191, 140, 177);
    ctx.stroke();

    // Playful tiny curled pink tongue peeking from right corner of smile
    ctx.fillStyle = '#ff6b8b';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(127, 182);
    ctx.quadraticCurveTo(138, 196, 148, 188);
    ctx.arc(146, 184, 5.5, 0.6, Math.PI * 1.8, true);
    ctx.quadraticCurveTo(136, 188, 130, 180);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 8. Cute little chameleon mitten paws gripping bottom corners
    ctx.fillStyle = c2 || '#fde047';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    for (const [px, rot] of [
      [62, -0.25],
      [178, 0.25],
    ] as const) {
      ctx.beginPath();
      ctx.ellipse(px, 203, 13, 8.5, rot, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    return;
  }

  // =========================================================================
  // WOBBLE GIRAFFES (Girafa com Pescoço Longo)
  // =========================================================================
  if (species === 'giraffe') {
    // 1. Leaf-shaped giraffe ears
    ctx.fillStyle = c1 || '#fbbf24';
    traceLeftEarPath(ctx, 'giraffe');
    ctx.fill();
    traceRightEarPath(ctx, 'giraffe');
    ctx.fill();

    ctx.fillStyle = '#fbcfe8';
    ctx.beginPath();
    ctx.ellipse(54, 53, 11, 5.5, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(186, 53, 11, 5.5, 0.15, 0, Math.PI * 2);
    ctx.fill();

    // 2. Long giraffe neck + head + ossicones base
    ctx.fillStyle = c1 || '#fbbf24';
    traceHeadBasePath(ctx, 'giraffe');
    ctx.fill();

    // 3. Giraffe spots running up the long neck, forehead spots, & dark ossicone tufts
    ctx.save();
    traceHeadBasePath(ctx, 'giraffe');
    ctx.clip();
    ctx.fillStyle = c2 || '#92400e';
    ctx.globalAlpha = 0.9 * opacity;
    // Ossicone knob tufts
    ctx.beginPath();
    ctx.arc(95, 17, 11, 0, Math.PI * 2);
    ctx.arc(145, 17, 11, 0, Math.PI * 2);
    ctx.fill();

    // Forehead & long-neck giraffe spots
    for (const [sx, sy, rx, ry, rot] of [
      [120, 42, 9, 6.5, 0],
      [75, 58, 7.5, 6, -0.2],
      [165, 58, 7.5, 6, 0.2],
      [113, 120, 9.5, 8, -0.15],
      [128, 141, 10, 8.5, 0.2],
      [112, 164, 10, 9, -0.2],
      [128, 186, 9.5, 8.5, 0.15],
    ]) {
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, ry, rot, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Tiny glossy highlights on ossicone tips
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.beginPath();
    ctx.arc(92.5, 14.5, 2.6, 0, Math.PI * 2);
    ctx.arc(142.5, 14.5, 2.6, 0, Math.PI * 2);
    ctx.fill();

    // 4. Big glossy cartoon eyes inside the upper giraffe head
    ctx.save();
    ctx.translate(0, -86);
    drawCartoonEyes(ctx, blink, true);
    ctx.restore();

    // 5. Rosy blush cheeks
    ctx.save();
    ctx.fillStyle = '#ff8fab';
    ctx.globalAlpha = 0.85 * opacity;
    ctx.beginPath();
    ctx.ellipse(78, 77, 8.5, 5.2, 0, 0, Math.PI * 2);
    ctx.ellipse(162, 77, 8.5, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 6. Big cute cream/warm giraffe snout oval
    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.ellipse(120, 89, 32, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Two cute nostrils + gentle smile
    ctx.fillStyle = c2 || '#92400e';
    ctx.beginPath();
    ctx.ellipse(110, 84, 3.6, 2.6, -0.25, 0, Math.PI * 2);
    ctx.ellipse(130, 84, 3.6, 2.6, 0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(106, 93);
    ctx.quadraticCurveTo(120, 102, 134, 93);
    ctx.stroke();

    // 7. Cute giraffe hooves at bottom corners of the box body
    ctx.fillStyle = c2 || '#92400e';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    for (const [px, rot] of [
      [66, -0.2],
      [174, 0.2],
    ] as const) {
      ctx.beginPath();
      ctx.ellipse(px, 203, 12.5, 8.5, rot, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    return;
  }

  // =========================================================================
  // WOBBLE MANED WOLVES (Lobo-Guará com Pernas Compridas)
  // =========================================================================
  if (species === 'manedWolf') {
    // 1. Extra-tall pointed Lobo-Guará ears with dark rims & cream inner tufts
    ctx.fillStyle = c2 || '#292129';
    traceLeftEarPath(ctx, 'manedWolf');
    ctx.fill();
    traceRightEarPath(ctx, 'manedWolf');
    ctx.fill();

    // Warm cream/white fluffy inner ears
    ctx.fillStyle = '#fff7ed';
    ctx.beginPath();
    ctx.moveTo(56, 70);
    ctx.lineTo(54, 24);
    ctx.lineTo(86, 56);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(184, 70);
    ctx.lineTo(186, 24);
    ctx.lineTo(154, 56);
    ctx.closePath();
    ctx.fill();

    // 2. Head base fill
    ctx.fillStyle = c1 || '#ea580c';
    traceHeadBasePath(ctx, 'manedWolf');
    ctx.fill();

    // 3. Classic Lobo-Guará mask: dark mane crest, white lower cheeks/chin, dark muzzle tip
    ctx.save();
    traceHeadBasePath(ctx, 'manedWolf');
    ctx.clip();

    // Dark mane crest on top-center forehead
    ctx.fillStyle = c2 || '#292129';
    ctx.beginPath();
    ctx.moveTo(106, 50);
    ctx.lineTo(134, 50);
    ctx.lineTo(125, 76);
    ctx.lineTo(120, 82);
    ctx.lineTo(115, 76);
    ctx.closePath();
    ctx.fill();

    // Crisp white/cream cheek & throat fur mask
    ctx.fillStyle = '#fffaf0';
    ctx.beginPath();
    ctx.moveTo(42, 108);
    ctx.quadraticCurveTo(78, 100, 104, 114);
    ctx.quadraticCurveTo(120, 104, 136, 114);
    ctx.quadraticCurveTo(162, 100, 198, 108);
    ctx.lineTo(198, 152);
    ctx.lineTo(42, 152);
    ctx.closePath();
    ctx.fill();

    // Iconic dark-brown/black pointed muzzle tip
    ctx.fillStyle = c2 || '#292129';
    ctx.beginPath();
    ctx.ellipse(120, 117, 17, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4. Big glossy cartoon eyes sitting cleanly on upper face
    ctx.save();
    ctx.translate(0, -55);
    drawCartoonEyes(ctx, blink, true);
    ctx.restore();

    // 5. Rosy blush cheeks
    ctx.save();
    ctx.fillStyle = '#ff8fab';
    ctx.globalAlpha = 0.86 * opacity;
    ctx.beginPath();
    ctx.ellipse(69, 112, 9.5, 6, 0, 0, Math.PI * 2);
    ctx.ellipse(171, 112, 9.5, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 6. Sleek black nose + shine dot + cheerful smile & tiny tongue
    ctx.fillStyle = '#18121b';
    ctx.beginPath();
    ctx.ellipse(120, 112, 7.5, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(117.5, 110, 2.3, 1.2, -0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#f8e6de';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(110, 121);
    ctx.quadraticCurveTo(115, 126, 120, 121);
    ctx.quadraticCurveTo(125, 126, 130, 121);
    ctx.stroke();

    ctx.fillStyle = '#ff6b8b';
    ctx.beginPath();
    ctx.ellipse(120, 128, 5, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  // =========================================================================
  // WOBBLE BUTTERFLIES (Borboleta)
  // =========================================================================
  if (species === 'butterfly') {
    // 1. Graceful curled-tip butterfly antennae
    ctx.fillStyle = INK;
    traceLeftEarPath(ctx, 'butterfly');
    ctx.fill();
    traceRightEarPath(ctx, 'butterfly');
    ctx.fill();

    // Glowing colored club tips on each antenna
    for (const [ax, ay] of [
      [58, 72],
      [182, 72],
    ] as const) {
      ctx.fillStyle = c2 || '#fef08a';
      ctx.beginPath();
      ctx.arc(ax, ay, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ax - 1.8, ay - 1.8, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Plump cute butterfly head
    ctx.fillStyle = c1 || '#fb923c';
    traceHeadBasePath(ctx, 'butterfly');
    ctx.fill();

    // Soft pastel heart/crown forehead spot inside head
    ctx.save();
    traceHeadBasePath(ctx, 'butterfly');
    ctx.clip();
    ctx.fillStyle = c2 || '#fef08a';
    ctx.globalAlpha = 0.65 * opacity;
    ctx.beginPath();
    ctx.ellipse(112, 113, 12, 10, -0.3, 0, Math.PI * 2);
    ctx.ellipse(128, 113, 12, 10, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Cute glossy cartoon eyes
    drawCartoonEyes(ctx, blink, true);

    // 4. Rosy blush cheeks
    ctx.save();
    ctx.fillStyle = '#ff8fab';
    ctx.globalAlpha = 0.85 * opacity;
    ctx.beginPath();
    ctx.ellipse(62, 171, 10, 6.5, 0, 0, Math.PI * 2);
    ctx.ellipse(178, 171, 10, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5. Sweet smiling mouth & tiny happy tongue
    ctx.fillStyle = '#ff6b8b';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(106, 172);
    ctx.quadraticCurveTo(120, 189, 134, 172);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 6. Cute little butterfly paws gripping the bottom edge
    ctx.fillStyle = c2 || '#fef08a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    for (const px of [58, 182]) {
      ctx.beginPath();
      ctx.ellipse(px, 203, 11.5, 8.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    return;
  }

  // =========================================================================
  // WOBBLE DOGS (Corgi, Pug, Husky, Dalmatian, Beagle)
  // =========================================================================
  const earColor =
    species === 'pug'
      ? c2 || '#33292a'
      : species === 'beagle'
        ? c2 || '#a8643a'
        : species === 'dalmatian'
          ? '#ffffff'
          : c1;

  // Ears fill
  ctx.fillStyle = earColor;
  traceLeftEarPath(ctx, species);
  ctx.fill();
  traceRightEarPath(ctx, species);
  ctx.fill();

  if (species === 'dalmatian') {
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.arc(32, 146, 8, 0, Math.PI * 2);
    ctx.arc(208, 140, 9, 0, Math.PI * 2);
    ctx.arc(204, 164, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Head base fill
  ctx.fillStyle = species === 'dalmatian' || species === 'husky' ? '#ffffff' : c1;
  traceHeadBasePath(ctx, species);
  ctx.fill();

  // Breed-specific face fur patterns clipped cleanly inside head
  ctx.save();
  traceHeadBasePath(ctx, species);
  ctx.clip();

  if (species === 'corgi') {
    // Classic orange Corgi with white forehead blaze and white cheeks/muzzle
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(107, 102);
    ctx.lineTo(133, 102);
    ctx.lineTo(140, 142);
    ctx.quadraticCurveTo(174, 152, 206, 170);
    ctx.lineTo(206, 216);
    ctx.lineTo(34, 216);
    ctx.lineTo(34, 170);
    ctx.quadraticCurveTo(66, 152, 100, 142);
    ctx.closePath();
    ctx.fill();
  } else if (species === 'husky') {
    // Slate blue-gray cap with classic widow's peak & white lower face
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.moveTo(34, 100);
    ctx.lineTo(206, 100);
    ctx.lineTo(206, 174);
    ctx.quadraticCurveTo(192, 134, 160, 128);
    ctx.quadraticCurveTo(138, 126, 120, 146);
    ctx.quadraticCurveTo(102, 126, 80, 128);
    ctx.quadraticCurveTo(48, 134, 34, 174);
    ctx.closePath();
    ctx.fill();

    // Cute tiny husky brow dots
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(92, 127, 7, 4.5, -0.2, 0, Math.PI * 2);
    ctx.ellipse(148, 127, 7, 4.5, 0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === 'pug') {
    // Pug dark muzzle oval + cute forehead wrinkle lines
    ctx.fillStyle = c2 || '#33292a';
    ctx.beginPath();
    ctx.ellipse(120, 179, 36, 23, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(102, 118);
    ctx.quadraticCurveTo(120, 112, 138, 118);
    ctx.moveTo(108, 126);
    ctx.quadraticCurveTo(120, 121, 132, 126);
    ctx.stroke();
  } else if (species === 'dalmatian') {
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.arc(88, 150, 17, 0, Math.PI * 2); // Eye patch
    ctx.arc(154, 118, 10, 0, Math.PI * 2);
    ctx.arc(178, 184, 11, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === 'beagle') {
    // Golden caramel pup with soft cream muzzle
    ctx.fillStyle = '#fff5e1';
    ctx.beginPath();
    ctx.ellipse(120, 184, 52, 29, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Inner ears for upright dogs (corgi & husky)
  if (species === 'corgi' || species === 'husky') {
    ctx.fillStyle = species === 'corgi' ? '#f8d3b8' : '#f7b2c4';
    ctx.beginPath();
    ctx.moveTo(50, 122);
    ctx.lineTo(47, 83);
    ctx.lineTo(84, 107);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(190, 122);
    ctx.lineTo(193, 83);
    ctx.lineTo(156, 107);
    ctx.closePath();
    ctx.fill();
  }

  // Cute round puppy paws resting on bottom corners (like in the photo)
  const dogPawColor =
    species === 'pug'
      ? c1
      : species === 'beagle'
        ? '#fff5e1'
        : '#ffffff';
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = INK;
  ctx.fillStyle = dogPawColor;
  ctx.beginPath();
  ctx.ellipse(62, 201, 13, 10, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(178, 201, 13, 10, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Rosy pink oval blush cheeks
  ctx.save();
  ctx.fillStyle = '#ff8fab';
  ctx.globalAlpha = 0.9 * opacity;
  ctx.beginPath();
  ctx.ellipse(65, 171, 11, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(175, 171, 11, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Big glossy dog eyes (like the photo!)
  drawCartoonEyes(ctx, blink, true);

  // Cute puppy snout: rounded black nose + happy open smile + pink tongue
  const isPugDarkMuzzle = species === 'pug';
  ctx.fillStyle = '#1f1924';
  ctx.beginPath();
  ctx.ellipse(120, 165, 9.5, 6.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tiny nose specular highlight
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(117, 162.8, 3, 1.5, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Happy mouth + pink tongue
  ctx.fillStyle = isPugDarkMuzzle ? '#17111a' : '#3a222b';
  ctx.strokeStyle = isPugDarkMuzzle ? '#f5d0c5' : INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(106, 175);
  ctx.quadraticCurveTo(120, 194, 134, 175);
  ctx.quadraticCurveTo(120, 179, 106, 175);
  ctx.closePath();
  ctx.fill();

  // Pink tongue peeking out
  ctx.fillStyle = '#ff6b8b';
  ctx.beginPath();
  ctx.ellipse(120, 183, 6.5, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Upper smile curve
  ctx.strokeStyle = isPugDarkMuzzle ? '#f3d9ca' : INK;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(104, 174);
  ctx.quadraticCurveTo(112, 180, 120, 174);
  ctx.quadraticCurveTo(128, 180, 136, 174);
  ctx.stroke();

  // Inner ear fold lines on pug/floppy ears
  if (species === 'pug' || species === 'dalmatian' || species === 'beagle') {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    traceLeftEarPath(ctx, species);
    ctx.stroke();
    traceRightEarPath(ctx, species);
    ctx.stroke();
  }
}

function drawCartoonEyes(ctx: CanvasRenderingContext2D, blink: boolean, dogStyle: boolean) {
  if (blink) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(92, 152, 8, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(148, 152, 8, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    return;
  }

  if (dogStyle) {
    // Big glossy paper-toy puppy eyes with crisp white rim & double sparkles
    for (const ex of [91, 149]) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(ex, 150, 11.5, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#1f1924';
      ctx.beginPath();
      ctx.ellipse(ex, 151, 8.8, 10.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Primary sparkle
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex - 2.8, 146.5, 3.4, 0, Math.PI * 2);
      ctx.fill();
      // Secondary tiny sparkle
      ctx.beginPath();
      ctx.arc(ex + 3.2, 153.5, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(92, 152, 6.5, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(148, 152, 6.5, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(94, 148, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(150, 148, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawManedWolfLegs(
  ctx: CanvasRenderingContext2D,
  cfg: WobbleCatConfig,
  opacity: number,
  mysterySilhouette = false
) {
  const c1 = cfg.isGolden ? '#fbbf24' : cfg.c1 || '#ea580c';
  const c2 = cfg.isGolden ? '#92400e' : cfg.c2 || '#292129';

  const legs: Array<{ x: number; y: number; w: number; h: number; back: boolean }> = [
    { x: 85, y: 146, w: 10, h: 70, back: true },
    { x: 145, y: 146, w: 10, h: 70, back: true },
    { x: 70, y: 144, w: 12, h: 76, back: false },
    { x: 158, y: 144, w: 12, h: 76, back: false },
  ];

  legs.forEach((leg) => {
    ctx.save();
    ctx.globalAlpha = opacity;
    traceRoundedRect(ctx, leg.x, leg.y, leg.w, leg.h, 5);
    if (mysterySilhouette) {
      ctx.fillStyle = '#2a2235';
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();
      return;
    }

    ctx.save();
    ctx.clip();
    // Upper rufous thigh
    ctx.fillStyle = c1;
    ctx.fillRect(leg.x - 2, leg.y - 2, leg.w + 4, 24);
    // Long iconic dark Lobo-Guará lower stocking
    ctx.fillStyle = c2;
    ctx.fillRect(leg.x - 2, leg.y + 20, leg.w + 4, leg.h);
    if (leg.back) {
      ctx.fillStyle = 'rgba(20, 12, 24, 0.26)';
      ctx.fillRect(leg.x - 2, leg.y - 2, leg.w + 4, leg.h + 4);
    }
    ctx.restore();

    traceRoundedRect(ctx, leg.x, leg.y, leg.w, leg.h, 5);
    ctx.strokeStyle = INK;
    ctx.lineWidth = leg.back ? 2.1 : 2.5;
    ctx.stroke();

    // Cute rounded paw at bottom of each leg
    const pawY = leg.y + leg.h - 2.5;
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(leg.x + leg.w / 2, pawY, leg.back ? 7.2 : 9, leg.back ? 4.2 : 5, 0, 0, Math.PI * 2);
    ctx.fill();
    if (leg.back) {
      ctx.fillStyle = 'rgba(20, 12, 24, 0.26)';
      ctx.fill();
    }
    ctx.stroke();
    ctx.restore();
  });
}

export function strokeManedWolfLegsSticker(ctx: CanvasRenderingContext2D) {
  for (const [x, y, w, h] of [
    [85, 146, 10, 70],
    [145, 146, 10, 70],
    [70, 144, 12, 76],
    [158, 144, 12, 76],
  ]) {
    traceRoundedRect(ctx, x, y, w, h, 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h - 2.5, 8.5, 4.8, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

export function drawGlassesAccessory(
  ctx: CanvasRenderingContext2D,
  species: AnimalSpecies = 'cat'
) {
  ctx.save();
  if (species === 'giraffe') {
    ctx.translate(0, -86);
  } else if (species === 'manedWolf') {
    ctx.translate(0, -55);
  }
  // Cool kids sunglasses ("Óculos de sol")
  ctx.strokeStyle = '#1f1924';
  ctx.lineWidth = 3.2;
  ctx.fillStyle = 'rgba(28, 22, 36, 0.88)';

  // Temple arms
  ctx.beginPath();
  ctx.moveTo(64, 147);
  ctx.lineTo(75, 149);
  ctx.moveTo(165, 149);
  ctx.lineTo(176, 147);
  ctx.stroke();

  // Left dark lens + colorful coral rim
  ctx.beginPath();
  ctx.roundRect(74, 136, 36, 26, 9);
  ctx.fill();
  ctx.strokeStyle = '#f0527f';
  ctx.lineWidth = 3.2;
  ctx.stroke();

  // Right dark lens
  ctx.beginPath();
  ctx.roundRect(130, 136, 36, 26, 9);
  ctx.fill();
  ctx.stroke();

  // Glossy white sunglass reflections
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(81, 143);
  ctx.lineTo(90, 155);
  ctx.moveTo(137, 143);
  ctx.lineTo(146, 155);
  ctx.stroke();

  // Bridge
  ctx.strokeStyle = '#f0527f';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(110, 147);
  ctx.quadraticCurveTo(120, 142, 130, 147);
  ctx.stroke();
  ctx.restore();
}
