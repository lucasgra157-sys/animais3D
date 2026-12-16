import {
  AnimalPackMode,
  AnimalSpecies,
  AnimationMeta,
  CatAccessory,
  CatPattern,
  CatSoloAnimationId,
  ScenarioMeta,
  SoloAnimationMeta,
  WobbleCatConfig,
} from '../types/studio';

export const SPECIES_OPTIONS: Array<{ id: AnimalSpecies; label: string }> = [
  { id: 'cat', label: 'Gatinho' },
  { id: 'corgi', label: 'Corgi' },
  { id: 'pug', label: 'Pug' },
  { id: 'husky', label: 'Husky' },
  { id: 'dalmatian', label: 'Dálmata' },
  { id: 'beagle', label: 'Caramelo' },
  { id: 'chicken', label: 'Galinha' },
  { id: 'chick', label: 'Pintinho' },
  { id: 'mouse', label: 'Ratinho' },
  { id: 'lion', label: 'Leão' },
  { id: 'hippo', label: 'Hipopótamo' },
  { id: 'peacock', label: 'Pavão' },
  { id: 'bee', label: 'Abelha' },
  { id: 'chameleon', label: 'Camaleão' },
  { id: 'giraffe', label: 'Girafa' },
  { id: 'manedWolf', label: 'Lobo-Guará' },
  { id: 'butterfly', label: 'Borboleta' },
];

export const DOG_BREEDS: AnimalSpecies[] = ['corgi', 'pug', 'husky', 'dalmatian', 'beagle'];
export const CHICKEN_BREEDS: AnimalSpecies[] = ['chicken', 'chick'];
export const MOUSE_BREEDS: AnimalSpecies[] = ['mouse'];
export const LION_BREEDS: AnimalSpecies[] = ['lion'];
export const HIPPO_BREEDS: AnimalSpecies[] = ['hippo'];
export const PEACOCK_BREEDS: AnimalSpecies[] = ['peacock'];
export const BEE_BREEDS: AnimalSpecies[] = ['bee'];
export const CHAMELEON_BREEDS: AnimalSpecies[] = ['chameleon'];
export const GIRAFFE_BREEDS: AnimalSpecies[] = ['giraffe'];
export const MANED_WOLF_BREEDS: AnimalSpecies[] = ['manedWolf'];
export const BUTTERFLY_BREEDS: AnimalSpecies[] = ['butterfly'];

export function isDogSpecies(species?: AnimalSpecies): boolean {
  return Boolean(species && DOG_BREEDS.includes(species));
}

export function isChickenSpecies(species?: AnimalSpecies): boolean {
  return Boolean(species && CHICKEN_BREEDS.includes(species));
}

export function isMouseSpecies(species?: AnimalSpecies): boolean {
  return Boolean(species && MOUSE_BREEDS.includes(species));
}

export function isLionSpecies(species?: AnimalSpecies): boolean {
  return Boolean(species && LION_BREEDS.includes(species));
}

export function isHippoSpecies(species?: AnimalSpecies): boolean {
  return Boolean(species && HIPPO_BREEDS.includes(species));
}

export function isPeacockSpecies(species?: AnimalSpecies): boolean {
  return Boolean(species && PEACOCK_BREEDS.includes(species));
}

export function isBeeSpecies(species?: AnimalSpecies): boolean {
  return Boolean(species && BEE_BREEDS.includes(species));
}

export function isChameleonSpecies(species?: AnimalSpecies): boolean {
  return Boolean(species && CHAMELEON_BREEDS.includes(species));
}

export function isGiraffeSpecies(species?: AnimalSpecies): boolean {
  return Boolean(species && GIRAFFE_BREEDS.includes(species));
}

export function isManedWolfSpecies(species?: AnimalSpecies): boolean {
  return Boolean(species && MANED_WOLF_BREEDS.includes(species));
}

export function isButterflySpecies(species?: AnimalSpecies): boolean {
  return Boolean(species && BUTTERFLY_BREEDS.includes(species));
}

const CAT_NAMES = [
  'Laranjinha',
  'Mimi',
  'Mel',
  'Sombra',
  'Nuvem',
  'Menta',
  'Pipoca',
  'Pudim',
  'Jujuba',
  'Paçoca',
  'Algodão',
  'Amora',
  'Bolinha',
  'Floquinho',
  'Biscoito',
  'Moranguinho',
  'Caramelo',
  'Pitoco',
  'Estrela',
  'Chiclete',
];

const DOG_NAMES = [
  'Toby',
  'Rex',
  'Bidu',
  'Pipoca',
  'Paçoca',
  'Caramelo',
  'Pingo',
  'Totó',
  'Bob',
  'Cacau',
  'Thor',
  'Teddy',
  'Chico',
  'Bolinha',
  'Snoopy',
  'Fred',
  'Duque',
  'Zeca',
  'Nico',
  'Biscoito',
];

const CHICKEN_NAMES = [
  'Cocoricó',
  'Zazá',
  'Carijó',
  'Pipoca',
  'Amarelinha',
  'Piuí',
  'Giselda',
  'Clotilde',
  'Fubá',
  'Canela',
  'Maricota',
  'Milho',
  'Lolita',
  'Peninha',
  'Dourada',
  'Tica',
];

const MOUSE_NAMES = [
  'Queijinho',
  'Bigode',
  'Pipoca',
  'Lili',
  'Tico',
  'Zuzu',
  'Pitoco',
  'Algodão',
  'Amendoim',
  'Fofinho',
  'Bolinha',
  'Chico',
  'Mimi',
  'Fubá',
  'Nuvem',
  'Pingo',
];

const LION_NAMES = [
  'Simba',
  'Leo',
  'Juba',
  'Solzinho',
  'Reizinho',
  'Dourado',
  'Trovão',
  'Zimba',
  'Nala',
  'Mel',
  'Canela',
  'Valente',
  'Léo',
  'Bolinha',
  'Pipoca',
  'Rugido',
];

const HIPPO_NAMES = [
  'Bento',
  'Bolota',
  'Pipoca',
  'Lulu',
  'Jujuba',
  'Amora',
  'Mimo',
  'Pudim',
  'Balú',
  'Nuvem',
  'Mel',
  'Bolinha',
  'Chico',
  'Tutu',
  'Fofinho',
  'Pingo',
];

const PEACOCK_NAMES = [
  'Real',
  'Safira',
  'Esmeralda',
  'Violeta',
  'Brilhante',
  'Cristal',
  'Turquesa',
  'Aurora',
  'Celeste',
  'Estrela',
  'Diamante',
  'Pluma',
  'Íris',
  'Luzia',
  'Arco',
];

const BEE_NAMES = [
  'Mel',
  'Zuzu',
  'Jasmim',
  'Florzinha',
  'Pólen',
  'Néctar',
  'Margarida',
  'Zumbinha',
  'Colmeia',
  'Girassol',
  'Tulipa',
  'Rosa',
  'Lírio',
  'Docinho',
  'Favinha',
];

const CHAMELEON_NAMES = [
  'Arco',
  'Léo',
  'Folhinha',
  'Esmeralda',
  'Turquesa',
  'Íris',
  'Menta',
  'Cromado',
  'Verdejo',
  'Kiko',
  'Zuzu',
  'Pipoca',
  'Solzinho',
  'Bolinha',
  'Camaleãozinho',
];

const GIRAFFE_NAMES = [
  'Gigi',
  'Pescoçuda',
  'Mel',
  'Pintinha',
  'Sol',
  'Canela',
  'Pipoca',
  'Nuvem',
  'Amora',
  'Zaza',
  'Dourada',
  'Fofinha',
  'Caramelo',
  'Estrela',
  'Bolinha',
];

const MANED_WOLF_NAMES = [
  'Guará',
  'Cerrado',
  'Ruivo',
  'Canela',
  'Pampa',
  'Fogo',
  'Trovão',
  'Mel',
  'Valente',
  'Saci',
  'Alecrim',
  'Solzinho',
  'Pipoca',
  'Lobo',
  'Bolinha',
];

const BUTTERFLY_NAMES = [
  'Borboletinha',
  'Bella',
  'Violeta',
  'Flor',
  'Arco',
  'Lili',
  'Celeste',
  'Aurora',
  'Pétala',
  'Mel',
  'Rubi',
  'Brisa',
  'Margarida',
  'Jasmim',
  'Safira',
];

interface PaletteSwatch {
  c1: string;
  c2: string;
  tail: string;
  label: string;
}

const KIDS_PALETTES: PaletteSwatch[] = [
  { c1: '#f6a27a', c2: '#ffd59a', tail: '#f6a27a', label: 'Laranja' },
  { c1: '#f48fb1', c2: '#a9abb6', tail: '#f48fb1', label: 'Rosa' },
  { c1: '#9a6248', c2: '#f7d23c', tail: '#f7d23c', label: 'Caramelo' },
  { c1: '#8f98ab', c2: '#cbd5e1', tail: '#8f98ab', label: 'Cinza' },
  { c1: '#b9a3f2', c2: '#f5b5d8', tail: '#b9a3f2', label: 'Lilás' },
  { c1: '#7fd8b6', c2: '#f5a6c6', tail: '#7fd8b6', label: 'Menta' },
  { c1: '#6cc5f0', c2: '#ffe07d', tail: '#6cc5f0', label: 'Azul Céu' },
  { c1: '#ff7d6b', c2: '#ffd166', tail: '#ff7d6b', label: 'Coral' },
  { c1: '#f9c74f', c2: '#f48fb1', tail: '#f9c74f', label: 'Amarelo' },
  { c1: '#a0e469', c2: '#6cc5f0', tail: '#a0e469', label: 'Verde Limão' },
  { c1: '#f27298', c2: '#7fd8b6', tail: '#f27298', label: 'Morango' },
  { c1: '#84a9ff', c2: '#ffb5e8', tail: '#84a9ff', label: 'Azul Anil' },
];

const DOG_BREED_DEFAULTS: Record<
  Exclude<
    AnimalSpecies,
    | 'cat'
    | 'chicken'
    | 'chick'
    | 'mouse'
    | 'lion'
    | 'hippo'
    | 'peacock'
    | 'bee'
    | 'chameleon'
    | 'giraffe'
    | 'manedWolf'
    | 'butterfly'
  >,
  PaletteSwatch[]
> = {
  corgi: [
    { c1: '#e68436', c2: '#ffffff', tail: '#e68436', label: 'Corgi Laranja' },
    { c1: '#f59e0b', c2: '#fff7ed', tail: '#f59e0b', label: 'Dourado' },
    { c1: '#fb7185', c2: '#fff1f2', tail: '#fb7185', label: 'Coral' },
  ],
  pug: [
    { c1: '#dfc092', c2: '#33292a', tail: '#dfc092', label: 'Bege' },
    { c1: '#e9cfa4', c2: '#3b3032', tail: '#e9cfa4', label: 'Creme' },
    { c1: '#b89f8d', c2: '#2d2427', tail: '#b89f8d', label: 'Capuccino' },
  ],
  husky: [
    { c1: '#6b7e92', c2: '#ffffff', tail: '#6b7e92', label: 'Cinza Azulado' },
    { c1: '#4c5b6e', c2: '#ffffff', tail: '#4c5b6e', label: 'Grafite' },
    { c1: '#60a5fa', c2: '#ffffff', tail: '#60a5fa', label: 'Azul Celeste' },
  ],
  dalmatian: [
    { c1: '#2f2936', c2: '#ffffff', tail: '#2f2936', label: 'Pintado' },
    { c1: '#8b5a3c', c2: '#ffffff', tail: '#8b5a3c', label: 'Marrom' },
    { c1: '#ec4899', c2: '#ffffff', tail: '#ec4899', label: 'Rosa Pintado' },
  ],
  beagle: [
    { c1: '#f1b952', c2: '#a8643a', tail: '#f1b952', label: 'Caramelo' },
    { c1: '#e8984c', c2: '#7c4527', tail: '#e8984c', label: 'Mel' },
    { c1: '#f9c74f', c2: '#8f5534', tail: '#f9c74f', label: 'Amarelo' },
  ],
};

const CHICKEN_BREED_DEFAULTS: Record<'chicken' | 'chick', PaletteSwatch[]> = {
  chicken: [
    { c1: '#ffffff', c2: '#ef4444', tail: '#fef08a', label: 'Branca' },
    { c1: '#f59e0b', c2: '#ef4444', tail: '#d97706', label: 'Dourada' },
    { c1: '#9ca3af', c2: '#ef4444', tail: '#6b7280', label: 'Carijó' },
    { c1: '#b46a46', c2: '#ef4444', tail: '#8b4e30', label: 'Canela' },
    { c1: '#f9a8d4', c2: '#ec4899', tail: '#f472b6', label: 'Rosa' },
    { c1: '#7dd3fc', c2: '#f43f5e', tail: '#38bdf8', label: 'Azul Céu' },
  ],
  chick: [
    { c1: '#fde047', c2: '#f59e0b', tail: '#facc15', label: 'Amarelinho' },
    { c1: '#fed7aa', c2: '#fb923c', tail: '#fdba74', label: 'Pêssego' },
    { c1: '#fbcfe8', c2: '#f472b6', tail: '#f9a8d4', label: 'Rosinha' },
  ],
};

const MOUSE_BREED_DEFAULTS: PaletteSwatch[] = [
  { c1: '#9ca3af', c2: '#f9a8d4', tail: '#f9a8d4', label: 'Cinza' },
  { c1: '#f3f4f6', c2: '#fda4af', tail: '#fda4af', label: 'Branco' },
  { c1: '#d9a066', c2: '#fbcfe8', tail: '#f9a8d4', label: 'Caramelo' },
  { c1: '#c4b5fd', c2: '#f9a8d4', tail: '#f472b6', label: 'Lilás' },
  { c1: '#93c5fd', c2: '#f9a8d4', tail: '#f9a8d4', label: 'Azul' },
  { c1: '#f9a8d4', c2: '#fce7f3', tail: '#f472b6', label: 'Rosa' },
];

const LION_BREED_DEFAULTS: PaletteSwatch[] = [
  { c1: '#fbbf24', c2: '#b45309', tail: '#fbbf24', label: 'Dourado' },
  { c1: '#fb923c', c2: '#9a3412', tail: '#fb923c', label: 'Laranja' },
  { c1: '#f59e0b', c2: '#78350f', tail: '#f59e0b', label: 'Mel' },
  { c1: '#fde68a', c2: '#d97706', tail: '#fde68a', label: 'Creme' },
  { c1: '#f87171', c2: '#be123c', tail: '#f87171', label: 'Coral' },
  { c1: '#eab308', c2: '#854d0e', tail: '#eab308', label: 'Amarelo' },
];

const HIPPO_BREED_DEFAULTS: PaletteSwatch[] = [
  { c1: '#a78bfa', c2: '#ddd6fe', tail: '#a78bfa', label: 'Lilás' },
  { c1: '#94a3b8', c2: '#e2e8f0', tail: '#94a3b8', label: 'Cinza' },
  { c1: '#60a5fa', c2: '#dbeafe', tail: '#60a5fa', label: 'Azul' },
  { c1: '#f472b6', c2: '#fce7f3', tail: '#f472b6', label: 'Rosa' },
  { c1: '#34d399', c2: '#d1fae5', tail: '#34d399', label: 'Menta' },
  { c1: '#c084fc', c2: '#f3e8ff', tail: '#c084fc', label: 'Lavanda' },
];

const PEACOCK_BREED_DEFAULTS: PaletteSwatch[] = [
  { c1: '#0284c7', c2: '#22d3ee', tail: '#10b981', label: 'Azul Real' },
  { c1: '#0d9488', c2: '#fde047', tail: '#22c55e', label: 'Esmeralda' },
  { c1: '#7c3aed', c2: '#f472b6', tail: '#38bdf8', label: 'Violeta' },
  { c1: '#2563eb', c2: '#a3e635', tail: '#14b8a6', label: 'Safira' },
  { c1: '#ec4899', c2: '#fde047', tail: '#a855f7', label: 'Rosa Real' },
  { c1: '#f8fafc', c2: '#93c5fd', tail: '#bae6fd', label: 'Branco' },
];

const BEE_BREED_DEFAULTS: PaletteSwatch[] = [
  { c1: '#fbbf24', c2: '#3b3340', tail: '#bae6fd', label: 'Mel' },
  { c1: '#fde047', c2: '#78350f', tail: '#e0f2fe', label: 'Amarela' },
  { c1: '#fb923c', c2: '#431407', tail: '#fed7aa', label: 'Laranja' },
  { c1: '#f472b6', c2: '#500724', tail: '#fce7f3', label: 'Rosa' },
  { c1: '#a78bfa', c2: '#3b0764', tail: '#ede9fe', label: 'Lilás' },
  { c1: '#34d399', c2: '#064e3b', tail: '#d1fae5', label: 'Menta' },
];

const CHAMELEON_BREED_DEFAULTS: PaletteSwatch[] = [
  { c1: '#22c55e', c2: '#fde047', tail: '#16a34a', label: 'Verde Limão' },
  { c1: '#06b6d4', c2: '#f472b6', tail: '#0891b2', label: 'Turquesa' },
  { c1: '#a855f7', c2: '#a3e635', tail: '#9333ea', label: 'Violeta' },
  { c1: '#f97316', c2: '#38bdf8', tail: '#ea580c', label: 'Laranja' },
  { c1: '#ec4899', c2: '#fde047', tail: '#db2777', label: 'Rosa' },
  { c1: '#3b82f6', c2: '#34d399', tail: '#2563eb', label: 'Azul' },
];

const GIRAFFE_BREED_DEFAULTS: PaletteSwatch[] = [
  { c1: '#fbbf24', c2: '#92400e', tail: '#fbbf24', label: 'Dourada' },
  { c1: '#fde047', c2: '#b45309', tail: '#fde047', label: 'Amarela' },
  { c1: '#fdba74', c2: '#9a3412', tail: '#fdba74', label: 'Caramelo' },
  { c1: '#f9a8d4', c2: '#be185d', tail: '#f9a8d4', label: 'Rosa' },
  { c1: '#7dd3fc', c2: '#0369a1', tail: '#7dd3fc', label: 'Azul Céu' },
  { c1: '#a7f3d0', c2: '#047857', tail: '#a7f3d0', label: 'Menta' },
];

const MANED_WOLF_BREED_DEFAULTS: PaletteSwatch[] = [
  { c1: '#ea580c', c2: '#292129', tail: '#ea580c', label: 'Ruivo' },
  { c1: '#f97316', c2: '#3b2f35', tail: '#f97316', label: 'Laranja' },
  { c1: '#d97706', c2: '#2b2129', tail: '#d97706', label: 'Caramelo' },
  { c1: '#fbbf24', c2: '#451a03', tail: '#fbbf24', label: 'Dourado' },
  { c1: '#fb7185', c2: '#4c1d3d', tail: '#fb7185', label: 'Coral' },
  { c1: '#a855f7', c2: '#2e1065', tail: '#a855f7', label: 'Violeta' },
];

const BUTTERFLY_BREED_DEFAULTS: PaletteSwatch[] = [
  { c1: '#fb923c', c2: '#fef08a', tail: '#f97316', label: 'Laranja' },
  { c1: '#38bdf8', c2: '#e0f2fe', tail: '#2563eb', label: 'Azul Morpho' },
  { c1: '#f472b6', c2: '#fde047', tail: '#ec4899', label: 'Rosa' },
  { c1: '#a855f7', c2: '#f9a8d4', tail: '#7c3aed', label: 'Violeta' },
  { c1: '#fde047', c2: '#fb7185', tail: '#f59e0b', label: 'Amarela' },
  { c1: '#34d399', c2: '#fef08a', tail: '#10b981', label: 'Menta' },
];

const PATTERNS: CatPattern[] = ['tabby', 'calico', 'plain'];

const ACCESSORIES: CatAccessory[] = ['none', 'none', 'bow', 'crown', 'partyHat', 'glasses', 'starClip'];

export const SOLO_ANIMATIONS: SoloAnimationMeta[] = [
  { id: 'springWobble', label: 'Mola Maluca' },
  { id: 'bounceHop', label: 'Pulinho Alegre' },
  { id: 'peekaboo', label: 'Esconde-Esconde' },
  { id: 'jellyGroove', label: 'Dança Gelatina' },
  { id: 'acrobatSpin', label: 'Giro Acrobata' },
  { id: 'sideShuffle', label: 'Passinho Lateral' },
  { id: 'sleepyNod', label: 'Soneca Fofa' },
  { id: 'rocketHop', label: 'Salto Foguete' },
  { id: 'discoSpin', label: 'Passinho Disco' },
  { id: 'trampolineJump', label: 'Cama Elástica' },
  { id: 'shyPeek', label: 'Timidez Fofa' },
  { id: 'sillyWiggle', label: 'Balanço Sapeca' },
];

export const ANIMATION_FORMATS: AnimationMeta[] = [
  {
    id: 'randomMix',
    label: 'Cada Um Aleatório',
    description: 'Cada bichinho da turma ganha sua própria dança e movimento aleatório.',
  },
  {
    id: 'wobbleParade',
    label: 'Balanço Clássico',
    description: 'Molas suaves na cabeça e no rabo em onda contínua.',
  },
  {
    id: 'musicalBounce',
    label: 'Pula-Pula Musical',
    description: 'Saltinhos rítmicos com efeito elástico no ritmo da música.',
  },
  {
    id: 'peekabooBox',
    label: 'Esconde-Esconde',
    description: 'Os bichinhos se escondem na caixa e pulam de surpresa.',
  },
  {
    id: 'congaWave',
    label: 'Dança em Fila',
    description: 'Coreografia sincronizada balançando juntos de um lado ao outro.',
  },
  {
    id: 'magicEntrance',
    label: 'Desfile Mágico',
    description: 'Entrada um por um com balão de fala e brilho estelar.',
  },
  {
    id: 'confettiParty',
    label: 'Festa Confete',
    description: 'Celebração animada com chuva de confetes e giros alegres.',
  },
  {
    id: 'acrobatFlip',
    label: 'Cambalhota Alegre',
    description: 'Saltos altos com giro de 360° no ar e estrelas brilhantes.',
  },
  {
    id: 'jellyGroove',
    label: 'Dança Gelatina',
    description: 'Movimento elástico divertido esticando e balançando no beat.',
  },
  {
    id: 'sleepyBlink',
    label: 'Soneca Fofa',
    description: 'Balanço calminho com piscadinhas lentas e bolhinhas de Zzz.',
  },
  {
    id: 'rocketLaunch',
    label: 'Foguete Turma',
    description: 'Contagem regressiva e decolagem com rastros de estrelas.',
  },
  {
    id: 'trampolineParty',
    label: 'Cama Elástica',
    description: 'Pulos bem altos alternados com elástico e balões de "Boing!".',
  },
  {
    id: 'discoDance',
    label: 'Festa Disco',
    description: 'Luzes coloridas no palco com passinho animado no ritmo.',
  },
  {
    id: 'safariMarch',
    label: 'Marcha da Turma',
    description: 'Desfile alegre marcando o passo em sintonia pela cena.',
  },
  {
    id: 'rainbowPop',
    label: 'Onda Arco-Íris',
    description: 'Onda colorida da esquerda para a direita com pulos e falas.',
  },
];

export const SCENARIOS: ScenarioMeta[] = [
  {
    id: 'craftTable',
    label: 'Mesa de Madeira',
    description: 'A clássica mesa listrada de papelaria com bandeirinhas.',
    skyTop: '#fff3f0',
    skyBottom: '#ffe6de',
    floorColor: '#ecc89b',
    accentHex: '#f0527f',
  },
  {
    id: 'petShelter',
    label: 'Maquete Abrigo Pet',
    description: 'Maquete pop-up de papel com casinhas, caminha, potinhos e balcão.',
    skyTop: '#fde0eb',
    skyBottom: '#fff2f7',
    floorColor: '#bae6f7',
    accentHex: '#ec4899',
  },
  {
    id: 'chickenCoop',
    label: 'Galinheiro',
    description: 'Galinheiro na fazenda com telhadinho vermelho, palha e ovinhos.',
    skyTop: '#9ee3ff',
    skyBottom: '#e8f9ff',
    floorColor: '#4ade80',
    accentHex: '#ef4444',
  },
  {
    id: 'jungle',
    label: 'Selva',
    description: 'Floresta tropical com cipós, folhas gigantes, flores e raios de sol.',
    skyTop: '#a7f3d0',
    skyBottom: '#fef9c3',
    floorColor: '#22c55e',
    accentHex: '#16a34a',
  },
  {
    id: 'hippoLagoon',
    label: 'Lagoa dos Hippos',
    description: 'Lagoa turquesa com vitórias-régias, flores de lótus, taboas e bolhinhas na água.',
    skyTop: '#7dd3fc',
    skyBottom: '#fef9c3',
    floorColor: '#38bdf8',
    accentHex: '#0284c7',
  },
  {
    id: 'flowerGarden',
    label: 'Jardim das Flores',
    description: 'Campo florido colorido com uma flor gigante para cada abelhinha pousar.',
    skyTop: '#bae6fd',
    skyBottom: '#fef9c3',
    floorColor: '#4ade80',
    accentHex: '#ec4899',
  },
  {
    id: 'openSky',
    label: 'Céu Aberto',
    description: 'Céu azul radiante com sol dourado, nuvens fofas, arco-íris suave e pássaros voando.',
    skyTop: '#38bdf8',
    skyBottom: '#e0f2fe',
    floorColor: '#ffffff',
    accentHex: '#0284c7',
  },
  {
    id: 'rainbowRoom',
    label: 'Quarto Arco-Íris',
    description: 'Céu pastel com arco-íris gigante, nuvens fofas e tapete.',
    skyTop: '#dff4ff',
    skyBottom: '#f2fbff',
    floorColor: '#ffe3ec',
    accentHex: '#38bdf8',
  },
  {
    id: 'sunnyMeadow',
    label: 'Jardim Ensolarado',
    description: 'Colinas verdes, sol sorridente, margaridas e borboletas.',
    skyTop: '#bae6fd',
    skyBottom: '#e0f7ff',
    floorColor: '#86efac',
    accentHex: '#22c55e',
  },
  {
    id: 'candyLand',
    label: 'Festa dos Doces',
    description: 'Pirulitos gigantes, granulado colorido e chão xadrez.',
    skyTop: '#ffe0f0',
    skyBottom: '#fff5fa',
    floorColor: '#bbf7d0',
    accentHex: '#ec4899',
  },
  {
    id: 'starrySpace',
    label: 'Espaço Fofo',
    description: 'Céu estrelado, lua sorridente e planetas em tons pastéis.',
    skyTop: '#1e1b4b',
    skyBottom: '#312e81',
    floorColor: '#4338ca',
    accentHex: '#fbbf24',
  },
  {
    id: 'oceanBubbles',
    label: 'Fundo do Mar',
    description: 'Águas turquesa, corais coloridos, bolhas e areia macia.',
    skyTop: '#0ea5e9',
    skyBottom: '#67e8f9',
    floorColor: '#fde68a',
    accentHex: '#06b6d4',
  },
];

function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}

export function pickRandomSoloAnim(): CatSoloAnimationId {
  return SOLO_ANIMATIONS[Math.floor(Math.random() * SOLO_ANIMATIONS.length)].id;
}

export function defaultPaletteForSpecies(species: AnimalSpecies): PaletteSwatch {
  if (species === 'cat') {
    return KIDS_PALETTES[0];
  }
  if (species === 'chicken' || species === 'chick') {
    return CHICKEN_BREED_DEFAULTS[species][0];
  }
  if (species === 'mouse') {
    return MOUSE_BREED_DEFAULTS[0];
  }
  if (species === 'lion') {
    return LION_BREED_DEFAULTS[0];
  }
  if (species === 'hippo') {
    return HIPPO_BREED_DEFAULTS[0];
  }
  if (species === 'peacock') {
    return PEACOCK_BREED_DEFAULTS[0];
  }
  if (species === 'bee') {
    return BEE_BREED_DEFAULTS[0];
  }
  if (species === 'chameleon') {
    return CHAMELEON_BREED_DEFAULTS[0];
  }
  if (species === 'giraffe') {
    return GIRAFFE_BREED_DEFAULTS[0];
  }
  if (species === 'manedWolf') {
    return MANED_WOLF_BREED_DEFAULTS[0];
  }
  if (species === 'butterfly') {
    return BUTTERFLY_BREED_DEFAULTS[0];
  }
  return DOG_BREED_DEFAULTS[species][0];
}

export function createRandomCat(
  index = 0,
  usedNames: Set<string> = new Set(),
  modeOrSpecies: AnimalPackMode | AnimalSpecies = 'cats'
): WobbleCatConfig {
  let species: AnimalSpecies = 'cat';
  if (modeOrSpecies === 'cats') {
    species = 'cat';
  } else if (modeOrSpecies === 'dogs') {
    species = DOG_BREEDS[index < DOG_BREEDS.length ? index : Math.floor(Math.random() * DOG_BREEDS.length)];
  } else if (modeOrSpecies === 'chickens') {
    species = index % 4 === 3 ? 'chick' : 'chicken';
  } else if (modeOrSpecies === 'mice') {
    species = 'mouse';
  } else if (modeOrSpecies === 'lions') {
    species = 'lion';
  } else if (modeOrSpecies === 'hippos') {
    species = 'hippo';
  } else if (modeOrSpecies === 'peacocks') {
    species = 'peacock';
  } else if (modeOrSpecies === 'bees') {
    species = 'bee';
  } else if (modeOrSpecies === 'chameleons') {
    species = 'chameleon';
  } else if (modeOrSpecies === 'giraffes') {
    species = 'giraffe';
  } else if (modeOrSpecies === 'manedWolves') {
    species = 'manedWolf';
  } else if (modeOrSpecies === 'butterflies') {
    species = 'butterfly';
  } else if (modeOrSpecies === 'mixed') {
    const slot = index % 12;
    if (slot === 0) species = 'cat';
    else if (slot === 1) species = DOG_BREEDS[Math.floor(Math.random() * DOG_BREEDS.length)];
    else if (slot === 2) species = index % 24 === 14 ? 'chick' : 'chicken';
    else if (slot === 3) species = 'mouse';
    else if (slot === 4) species = 'lion';
    else if (slot === 5) species = 'hippo';
    else if (slot === 6) species = 'peacock';
    else if (slot === 7) species = 'bee';
    else if (slot === 8) species = 'chameleon';
    else if (slot === 9) species = 'giraffe';
    else if (slot === 10) species = 'manedWolf';
    else species = 'butterfly';
  } else {
    species = modeOrSpecies;
  }

  const isDog = isDogSpecies(species);
  const isChicken = isChickenSpecies(species);
  const isMouse = isMouseSpecies(species);
  const isLion = isLionSpecies(species);
  const isHippo = isHippoSpecies(species);
  const isPeacock = isPeacockSpecies(species);
  const isBee = isBeeSpecies(species);
  const isChameleon = isChameleonSpecies(species);
  const isGiraffe = isGiraffeSpecies(species);
  const isManedWolf = isManedWolfSpecies(species);
  const isButterfly = isButterflySpecies(species);
  const rawNames = isButterfly
    ? BUTTERFLY_NAMES
    : isManedWolf
      ? MANED_WOLF_NAMES
      : isGiraffe
        ? GIRAFFE_NAMES
        : isChameleon
          ? CHAMELEON_NAMES
          : isBee
            ? BEE_NAMES
            : isPeacock
              ? PEACOCK_NAMES
              : isHippo
                ? HIPPO_NAMES
                : isLion
                  ? LION_NAMES
                  : isMouse
                    ? MOUSE_NAMES
                    : isChicken
                      ? CHICKEN_NAMES
                      : isDog
                        ? DOG_NAMES
                        : CAT_NAMES;
  const availableNames = rawNames.filter((n) => !usedNames.has(n));
  const namePool = availableNames.length > 0 ? availableNames : rawNames;
  const name = namePool[Math.floor(Math.random() * namePool.length)];
  usedNames.add(name);

  if (species === 'butterfly') {
    const swatch = BUTTERFLY_BREED_DEFAULTS[index % BUTTERFLY_BREED_DEFAULTS.length];
    const accessory = ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];
    const pattern: CatPattern = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
    return {
      id: `butterfly-${uid()}`,
      species: 'butterfly',
      name,
      pattern,
      c1: swatch.c1,
      c2: swatch.c2,
      tail: swatch.tail,
      colorLabel: swatch.label,
      accessory,
      soloAnim: pickRandomSoloAnim(),
    };
  }

  if (species === 'manedWolf') {
    const swatch = MANED_WOLF_BREED_DEFAULTS[index % MANED_WOLF_BREED_DEFAULTS.length];
    const accessory = ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];
    return {
      id: `wolf-${uid()}`,
      species: 'manedWolf',
      name,
      pattern: 'plain',
      c1: swatch.c1,
      c2: swatch.c2,
      tail: swatch.tail,
      colorLabel: swatch.label,
      accessory,
      soloAnim: pickRandomSoloAnim(),
    };
  }

  if (species === 'giraffe') {
    const swatch = GIRAFFE_BREED_DEFAULTS[index % GIRAFFE_BREED_DEFAULTS.length];
    const accessory = ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];
    return {
      id: `giraffe-${uid()}`,
      species: 'giraffe',
      name,
      pattern: 'plain',
      c1: swatch.c1,
      c2: swatch.c2,
      tail: swatch.tail,
      colorLabel: swatch.label,
      accessory,
      soloAnim: pickRandomSoloAnim(),
    };
  }

  if (species === 'chameleon') {
    const swatch = CHAMELEON_BREED_DEFAULTS[index % CHAMELEON_BREED_DEFAULTS.length];
    const accessory = ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];
    const pattern: CatPattern = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
    return {
      id: `chameleon-${uid()}`,
      species: 'chameleon',
      name,
      pattern,
      c1: swatch.c1,
      c2: swatch.c2,
      tail: swatch.tail,
      colorLabel: swatch.label,
      accessory,
      soloAnim: pickRandomSoloAnim(),
    };
  }

  if (species === 'bee') {
    const swatch = BEE_BREED_DEFAULTS[index % BEE_BREED_DEFAULTS.length];
    const accessory = ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];
    return {
      id: `bee-${uid()}`,
      species: 'bee',
      name,
      pattern: 'plain',
      c1: swatch.c1,
      c2: swatch.c2,
      tail: swatch.tail,
      colorLabel: swatch.label,
      accessory,
      soloAnim: pickRandomSoloAnim(),
    };
  }

  if (species === 'peacock') {
    const swatch = PEACOCK_BREED_DEFAULTS[index % PEACOCK_BREED_DEFAULTS.length];
    const accessory =
      index === 0 && Math.random() < 0.45
        ? 'crown'
        : ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];
    return {
      id: `peacock-${uid()}`,
      species: 'peacock',
      name,
      pattern: 'plain',
      c1: swatch.c1,
      c2: swatch.c2,
      tail: swatch.tail,
      colorLabel: swatch.label,
      accessory,
      soloAnim: pickRandomSoloAnim(),
    };
  }

  if (species === 'hippo') {
    const swatch = HIPPO_BREED_DEFAULTS[index % HIPPO_BREED_DEFAULTS.length];
    const accessory = ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];
    return {
      id: `hippo-${uid()}`,
      species: 'hippo',
      name,
      pattern: 'plain',
      c1: swatch.c1,
      c2: swatch.c2,
      tail: swatch.tail,
      colorLabel: swatch.label,
      accessory,
      soloAnim: pickRandomSoloAnim(),
    };
  }

  if (species === 'lion') {
    const swatch = LION_BREED_DEFAULTS[index % LION_BREED_DEFAULTS.length];
    const accessory =
      index === 0 && Math.random() < 0.55
        ? 'crown'
        : ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];
    return {
      id: `lion-${uid()}`,
      species: 'lion',
      name,
      pattern: 'plain',
      c1: swatch.c1,
      c2: swatch.c2,
      tail: swatch.tail,
      colorLabel: swatch.label,
      accessory,
      soloAnim: pickRandomSoloAnim(),
    };
  }

  if (species === 'mouse') {
    const swatch = MOUSE_BREED_DEFAULTS[index % MOUSE_BREED_DEFAULTS.length];
    const accessory = ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];
    const pattern: CatPattern = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
    return {
      id: `mouse-${uid()}`,
      species: 'mouse',
      name,
      pattern,
      c1: swatch.c1,
      c2: swatch.c2,
      tail: swatch.tail,
      colorLabel: swatch.label,
      accessory,
      soloAnim: pickRandomSoloAnim(),
    };
  }

  if (species === 'chicken' || species === 'chick') {
    const swatches = CHICKEN_BREED_DEFAULTS[species];
    const swatch = swatches[index % swatches.length];
    const accessory = ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];
    const pattern: CatPattern =
      species === 'chick' ? 'plain' : PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
    return {
      id: `hen-${uid()}`,
      species,
      name,
      pattern,
      c1: swatch.c1,
      c2: swatch.c2,
      tail: swatch.tail,
      colorLabel: swatch.label,
      accessory,
      soloAnim: pickRandomSoloAnim(),
    };
  }

  if (species !== 'cat') {
    const swatches = DOG_BREED_DEFAULTS[species];
    const swatch = swatches[index === 0 ? 0 : Math.floor(Math.random() * swatches.length)];
    const accessory = ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];
    return {
      id: `pet-${uid()}`,
      species,
      name,
      pattern: species === 'dalmatian' ? 'calico' : 'plain',
      c1: swatch.c1,
      c2: swatch.c2,
      tail: swatch.tail,
      colorLabel: swatch.label,
      accessory,
      soloAnim: pickRandomSoloAnim(),
    };
  }

  const palette = KIDS_PALETTES[Math.floor(Math.random() * KIDS_PALETTES.length)];
  const secondPalette = KIDS_PALETTES[Math.floor(Math.random() * KIDS_PALETTES.length)];
  const pattern = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];

  const useCustomMix = Math.random() < 0.35;
  const c1 = palette.c1;
  const c2 = useCustomMix ? secondPalette.c1 : palette.c2;
  const tail = pattern === 'tabby' ? c1 : useCustomMix ? secondPalette.tail : palette.tail;

  const accessory =
    index === 0 && Math.random() < 0.5
      ? 'crown'
      : ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];

  return {
    id: `cat-${uid()}`,
    species: 'cat',
    name,
    pattern,
    c1,
    c2,
    tail,
    colorLabel: palette.label,
    accessory,
    soloAnim: pickRandomSoloAnim(),
  };
}

export function generateRandomCats(
  count: number,
  mode: AnimalPackMode = 'cats'
): WobbleCatConfig[] {
  const used = new Set<string>();
  const pets: WobbleCatConfig[] = [];
  for (let i = 0; i < count; i++) {
    pets.push(createRandomCat(i, used, mode));
  }
  return pets;
}

export function randomizeCatAnimations(cats: WobbleCatConfig[]): WobbleCatConfig[] {
  return cats.map((cat) => ({
    ...cat,
    soloAnim: pickRandomSoloAnim(),
  }));
}

export function createInitialCats(
  count: number,
  mode: AnimalPackMode = 'cats'
): WobbleCatConfig[] {
  const starterCats: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'cat', name: 'Laranjinha', pattern: 'tabby', c1: '#f6a27a', c2: '#f6a27a', tail: '#f6a27a', colorLabel: 'Laranja', accessory: 'none', soloAnim: 'acrobatSpin' },
    { species: 'cat', name: 'Mimi', pattern: 'calico', c1: '#f48fb1', c2: '#a9abb6', tail: '#a9abb6', colorLabel: 'Rosa', accessory: 'bow', soloAnim: 'bounceHop' },
    { species: 'cat', name: 'Mel', pattern: 'calico', c1: '#9a6248', c2: '#f7d23c', tail: '#f7d23c', colorLabel: 'Caramelo', accessory: 'none', soloAnim: 'peekaboo' },
    { species: 'cat', name: 'Sombra', pattern: 'tabby', c1: '#8f98ab', c2: '#8f98ab', tail: '#8f98ab', colorLabel: 'Cinza', accessory: 'glasses', soloAnim: 'jellyGroove' },
    { species: 'cat', name: 'Nuvem', pattern: 'plain', c1: '#b9a3f2', c2: '#b9a3f2', tail: '#b9a3f2', colorLabel: 'Lilás', accessory: 'crown', soloAnim: 'rocketHop' },
    { species: 'cat', name: 'Menta', pattern: 'calico', c1: '#7fd8b6', c2: '#f5a6c6', tail: '#7fd8b6', colorLabel: 'Menta', accessory: 'starClip', soloAnim: 'sideShuffle' },
  ];

  const starterDogs: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'corgi', name: 'Toby', pattern: 'plain', c1: '#e68436', c2: '#ffffff', tail: '#e68436', colorLabel: 'Corgi Laranja', accessory: 'none', soloAnim: 'bounceHop' },
    { species: 'pug', name: 'Paçoca', pattern: 'plain', c1: '#dfc092', c2: '#33292a', tail: '#dfc092', colorLabel: 'Bege', accessory: 'none', soloAnim: 'springWobble' },
    { species: 'husky', name: 'Thor', pattern: 'plain', c1: '#6b7e92', c2: '#ffffff', tail: '#6b7e92', colorLabel: 'Cinza Azulado', accessory: 'none', soloAnim: 'acrobatSpin' },
    { species: 'dalmatian', name: 'Pingo', pattern: 'calico', c1: '#2f2936', c2: '#ffffff', tail: '#2f2936', colorLabel: 'Pintado', accessory: 'bow', soloAnim: 'jellyGroove' },
    { species: 'beagle', name: 'Caramelo', pattern: 'plain', c1: '#f1b952', c2: '#a8643a', tail: '#f1b952', colorLabel: 'Caramelo', accessory: 'partyHat', soloAnim: 'rocketHop' },
    { species: 'corgi', name: 'Pipoca', pattern: 'plain', c1: '#f59e0b', c2: '#fff7ed', tail: '#f59e0b', colorLabel: 'Dourado', accessory: 'crown', soloAnim: 'sideShuffle' },
  ];

  const starterChickens: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'chicken', name: 'Cocoricó', pattern: 'plain', c1: '#ffffff', c2: '#ef4444', tail: '#fef08a', colorLabel: 'Branca', accessory: 'none', soloAnim: 'bounceHop' },
    { species: 'chicken', name: 'Pipoca', pattern: 'plain', c1: '#f59e0b', c2: '#ef4444', tail: '#d97706', colorLabel: 'Dourada', accessory: 'bow', soloAnim: 'springWobble' },
    { species: 'chicken', name: 'Carijó', pattern: 'tabby', c1: '#9ca3af', c2: '#ef4444', tail: '#6b7280', colorLabel: 'Carijó', accessory: 'none', soloAnim: 'acrobatSpin' },
    { species: 'chick', name: 'Piuí', pattern: 'plain', c1: '#fde047', c2: '#f59e0b', tail: '#facc15', colorLabel: 'Amarelinho', accessory: 'crown', soloAnim: 'jellyGroove' },
    { species: 'chicken', name: 'Canela', pattern: 'calico', c1: '#b46a46', c2: '#ef4444', tail: '#8b4e30', colorLabel: 'Canela', accessory: 'partyHat', soloAnim: 'sideShuffle' },
    { species: 'chicken', name: 'Zazá', pattern: 'plain', c1: '#f9a8d4', c2: '#ec4899', tail: '#f472b6', colorLabel: 'Rosa', accessory: 'starClip', soloAnim: 'rocketHop' },
  ];

  const starterMice: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'mouse', name: 'Queijinho', pattern: 'plain', c1: '#9ca3af', c2: '#f9a8d4', tail: '#f9a8d4', colorLabel: 'Cinza', accessory: 'none', soloAnim: 'bounceHop' },
    { species: 'mouse', name: 'Lili', pattern: 'calico', c1: '#f3f4f6', c2: '#fda4af', tail: '#fda4af', colorLabel: 'Branco', accessory: 'bow', soloAnim: 'springWobble' },
    { species: 'mouse', name: 'Bigode', pattern: 'plain', c1: '#d9a066', c2: '#fbcfe8', tail: '#f9a8d4', colorLabel: 'Caramelo', accessory: 'glasses', soloAnim: 'acrobatSpin' },
    { species: 'mouse', name: 'Zuzu', pattern: 'tabby', c1: '#c4b5fd', c2: '#f9a8d4', tail: '#f472b6', colorLabel: 'Lilás', accessory: 'crown', soloAnim: 'jellyGroove' },
    { species: 'mouse', name: 'Tico', pattern: 'plain', c1: '#93c5fd', c2: '#f9a8d4', tail: '#f9a8d4', colorLabel: 'Azul', accessory: 'partyHat', soloAnim: 'sideShuffle' },
    { species: 'mouse', name: 'Pipoca', pattern: 'calico', c1: '#f9a8d4', c2: '#fce7f3', tail: '#f472b6', colorLabel: 'Rosa', accessory: 'starClip', soloAnim: 'rocketHop' },
  ];

  const starterLions: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'lion', name: 'Simba', pattern: 'plain', c1: '#fbbf24', c2: '#b45309', tail: '#fbbf24', colorLabel: 'Dourado', accessory: 'crown', soloAnim: 'trampolineJump' },
    { species: 'lion', name: 'Leo', pattern: 'plain', c1: '#fb923c', c2: '#9a3412', tail: '#fb923c', colorLabel: 'Laranja', accessory: 'none', soloAnim: 'discoSpin' },
    { species: 'lion', name: 'Solzinho', pattern: 'plain', c1: '#fde68a', c2: '#d97706', tail: '#fde68a', colorLabel: 'Creme', accessory: 'glasses', soloAnim: 'acrobatSpin' },
    { species: 'lion', name: 'Juba', pattern: 'plain', c1: '#f59e0b', c2: '#78350f', tail: '#f59e0b', colorLabel: 'Mel', accessory: 'partyHat', soloAnim: 'sillyWiggle' },
    { species: 'lion', name: 'Nala', pattern: 'plain', c1: '#f87171', c2: '#be123c', tail: '#f87171', colorLabel: 'Coral', accessory: 'bow', soloAnim: 'shyPeek' },
    { species: 'lion', name: 'Zimba', pattern: 'plain', c1: '#eab308', c2: '#854d0e', tail: '#eab308', colorLabel: 'Amarelo', accessory: 'starClip', soloAnim: 'rocketHop' },
  ];

  const starterHippos: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'hippo', name: 'Bento', pattern: 'plain', c1: '#a78bfa', c2: '#ddd6fe', tail: '#a78bfa', colorLabel: 'Lilás', accessory: 'none', soloAnim: 'bounceHop' },
    { species: 'hippo', name: 'Bolota', pattern: 'plain', c1: '#94a3b8', c2: '#e2e8f0', tail: '#94a3b8', colorLabel: 'Cinza', accessory: 'bow', soloAnim: 'jellyGroove' },
    { species: 'hippo', name: 'Pipoca', pattern: 'plain', c1: '#60a5fa', c2: '#dbeafe', tail: '#60a5fa', colorLabel: 'Azul', accessory: 'glasses', soloAnim: 'trampolineJump' },
    { species: 'hippo', name: 'Jujuba', pattern: 'plain', c1: '#f472b6', c2: '#fce7f3', tail: '#f472b6', colorLabel: 'Rosa', accessory: 'crown', soloAnim: 'discoSpin' },
    { species: 'hippo', name: 'Balú', pattern: 'plain', c1: '#34d399', c2: '#d1fae5', tail: '#34d399', colorLabel: 'Menta', accessory: 'partyHat', soloAnim: 'sillyWiggle' },
    { species: 'hippo', name: 'Amora', pattern: 'plain', c1: '#c084fc', c2: '#f3e8ff', tail: '#c084fc', colorLabel: 'Lavanda', accessory: 'starClip', soloAnim: 'shyPeek' },
  ];

  const starterPeacocks: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'peacock', name: 'Real', pattern: 'plain', c1: '#0284c7', c2: '#22d3ee', tail: '#10b981', colorLabel: 'Azul Real', accessory: 'crown', soloAnim: 'discoSpin' },
    { species: 'peacock', name: 'Esmeralda', pattern: 'plain', c1: '#0d9488', c2: '#fde047', tail: '#22c55e', colorLabel: 'Esmeralda', accessory: 'none', soloAnim: 'bounceHop' },
    { species: 'peacock', name: 'Violeta', pattern: 'plain', c1: '#7c3aed', c2: '#f472b6', tail: '#38bdf8', colorLabel: 'Violeta', accessory: 'bow', soloAnim: 'jellyGroove' },
    { species: 'peacock', name: 'Safira', pattern: 'plain', c1: '#2563eb', c2: '#a3e635', tail: '#14b8a6', colorLabel: 'Safira', accessory: 'glasses', soloAnim: 'trampolineJump' },
    { species: 'peacock', name: 'Cristal', pattern: 'plain', c1: '#ec4899', c2: '#fde047', tail: '#a855f7', colorLabel: 'Rosa Real', accessory: 'starClip', soloAnim: 'acrobatSpin' },
    { species: 'peacock', name: 'Aurora', pattern: 'plain', c1: '#f8fafc', c2: '#93c5fd', tail: '#bae6fd', colorLabel: 'Branco', accessory: 'partyHat', soloAnim: 'sillyWiggle' },
  ];

  const starterBees: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'bee', name: 'Mel', pattern: 'plain', c1: '#fbbf24', c2: '#3b3340', tail: '#bae6fd', colorLabel: 'Mel', accessory: 'none', soloAnim: 'bounceHop' },
    { species: 'bee', name: 'Zuzu', pattern: 'plain', c1: '#fde047', c2: '#78350f', tail: '#e0f2fe', colorLabel: 'Amarela', accessory: 'bow', soloAnim: 'jellyGroove' },
    { species: 'bee', name: 'Jasmim', pattern: 'plain', c1: '#fb923c', c2: '#431407', tail: '#fed7aa', colorLabel: 'Laranja', accessory: 'crown', soloAnim: 'trampolineJump' },
    { species: 'bee', name: 'Florzinha', pattern: 'plain', c1: '#f472b6', c2: '#500724', tail: '#fce7f3', colorLabel: 'Rosa', accessory: 'starClip', soloAnim: 'discoSpin' },
    { species: 'bee', name: 'Pólen', pattern: 'plain', c1: '#a78bfa', c2: '#3b0764', tail: '#ede9fe', colorLabel: 'Lilás', accessory: 'glasses', soloAnim: 'sillyWiggle' },
    { species: 'bee', name: 'Néctar', pattern: 'plain', c1: '#34d399', c2: '#064e3b', tail: '#d1fae5', colorLabel: 'Menta', accessory: 'partyHat', soloAnim: 'shyPeek' },
  ];

  const starterChameleons: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'chameleon', name: 'Arco', pattern: 'tabby', c1: '#22c55e', c2: '#fde047', tail: '#16a34a', colorLabel: 'Verde Limão', accessory: 'none', soloAnim: 'bounceHop' },
    { species: 'chameleon', name: 'Turquesa', pattern: 'calico', c1: '#06b6d4', c2: '#f472b6', tail: '#0891b2', colorLabel: 'Turquesa', accessory: 'bow', soloAnim: 'jellyGroove' },
    { species: 'chameleon', name: 'Íris', pattern: 'plain', c1: '#a855f7', c2: '#a3e635', tail: '#9333ea', colorLabel: 'Violeta', accessory: 'crown', soloAnim: 'discoSpin' },
    { species: 'chameleon', name: 'Léo', pattern: 'tabby', c1: '#f97316', c2: '#38bdf8', tail: '#ea580c', colorLabel: 'Laranja', accessory: 'glasses', soloAnim: 'trampolineJump' },
    { species: 'chameleon', name: 'Folhinha', pattern: 'calico', c1: '#ec4899', c2: '#fde047', tail: '#db2777', colorLabel: 'Rosa', accessory: 'starClip', soloAnim: 'sillyWiggle' },
    { species: 'chameleon', name: 'Kiko', pattern: 'plain', c1: '#3b82f6', c2: '#34d399', tail: '#2563eb', colorLabel: 'Azul', accessory: 'partyHat', soloAnim: 'shyPeek' },
  ];

  const starterGiraffes: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'giraffe', name: 'Gigi', pattern: 'plain', c1: '#fbbf24', c2: '#92400e', tail: '#fbbf24', colorLabel: 'Dourada', accessory: 'none', soloAnim: 'bounceHop' },
    { species: 'giraffe', name: 'Mel', pattern: 'plain', c1: '#fde047', c2: '#b45309', tail: '#fde047', colorLabel: 'Amarela', accessory: 'bow', soloAnim: 'jellyGroove' },
    { species: 'giraffe', name: 'Pintinha', pattern: 'plain', c1: '#fdba74', c2: '#9a3412', tail: '#fdba74', colorLabel: 'Caramelo', accessory: 'crown', soloAnim: 'trampolineJump' },
    { species: 'giraffe', name: 'Amora', pattern: 'plain', c1: '#f9a8d4', c2: '#be185d', tail: '#f9a8d4', colorLabel: 'Rosa', accessory: 'starClip', soloAnim: 'discoSpin' },
    { species: 'giraffe', name: 'Nuvem', pattern: 'plain', c1: '#7dd3fc', c2: '#0369a1', tail: '#7dd3fc', colorLabel: 'Azul Céu', accessory: 'glasses', soloAnim: 'sillyWiggle' },
    { species: 'giraffe', name: 'Sol', pattern: 'plain', c1: '#a7f3d0', c2: '#047857', tail: '#a7f3d0', colorLabel: 'Menta', accessory: 'partyHat', soloAnim: 'shyPeek' },
  ];

  const starterManedWolves: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'manedWolf', name: 'Guará', pattern: 'plain', c1: '#ea580c', c2: '#292129', tail: '#ea580c', colorLabel: 'Ruivo', accessory: 'none', soloAnim: 'bounceHop' },
    { species: 'manedWolf', name: 'Cerrado', pattern: 'plain', c1: '#f97316', c2: '#3b2f35', tail: '#f97316', colorLabel: 'Laranja', accessory: 'glasses', soloAnim: 'sideShuffle' },
    { species: 'manedWolf', name: 'Canela', pattern: 'plain', c1: '#d97706', c2: '#2b2129', tail: '#d97706', colorLabel: 'Caramelo', accessory: 'crown', soloAnim: 'trampolineJump' },
    { species: 'manedWolf', name: 'Pampa', pattern: 'plain', c1: '#fbbf24', c2: '#451a03', tail: '#fbbf24', colorLabel: 'Dourado', accessory: 'starClip', soloAnim: 'discoSpin' },
    { species: 'manedWolf', name: 'Fogo', pattern: 'plain', c1: '#fb7185', c2: '#4c1d3d', tail: '#fb7185', colorLabel: 'Coral', accessory: 'bow', soloAnim: 'jellyGroove' },
    { species: 'manedWolf', name: 'Trovão', pattern: 'plain', c1: '#a855f7', c2: '#2e1065', tail: '#a855f7', colorLabel: 'Violeta', accessory: 'partyHat', soloAnim: 'sillyWiggle' },
  ];

  const starterButterflies: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'butterfly', name: 'Borboletinha', pattern: 'plain', c1: '#fb923c', c2: '#fef08a', tail: '#f97316', colorLabel: 'Laranja', accessory: 'none', soloAnim: 'bounceHop' },
    { species: 'butterfly', name: 'Celeste', pattern: 'calico', c1: '#38bdf8', c2: '#e0f2fe', tail: '#2563eb', colorLabel: 'Azul Morpho', accessory: 'bow', soloAnim: 'jellyGroove' },
    { species: 'butterfly', name: 'Bella', pattern: 'plain', c1: '#f472b6', c2: '#fde047', tail: '#ec4899', colorLabel: 'Rosa', accessory: 'crown', soloAnim: 'discoSpin' },
    { species: 'butterfly', name: 'Violeta', pattern: 'tabby', c1: '#a855f7', c2: '#f9a8d4', tail: '#7c3aed', colorLabel: 'Violeta', accessory: 'starClip', soloAnim: 'trampolineJump' },
    { species: 'butterfly', name: 'Aurora', pattern: 'calico', c1: '#fde047', c2: '#fb7185', tail: '#f59e0b', colorLabel: 'Amarela', accessory: 'glasses', soloAnim: 'sillyWiggle' },
    { species: 'butterfly', name: 'Brisa', pattern: 'plain', c1: '#34d399', c2: '#fef08a', tail: '#10b981', colorLabel: 'Menta', accessory: 'partyHat', soloAnim: 'shyPeek' },
  ];

  const starter =
    mode === 'dogs'
      ? starterDogs
      : mode === 'chickens'
        ? starterChickens
        : mode === 'mice'
          ? starterMice
          : mode === 'lions'
            ? starterLions
            : mode === 'hippos'
              ? starterHippos
              : mode === 'peacocks'
                ? starterPeacocks
                : mode === 'bees'
                  ? starterBees
                  : mode === 'chameleons'
                    ? starterChameleons
                    : mode === 'giraffes'
                      ? starterGiraffes
                      : mode === 'manedWolves'
                        ? starterManedWolves
                        : mode === 'butterflies'
                          ? starterButterflies
                          : mode === 'mixed'
                            ? [
                                starterCats[0],
                                starterDogs[0],
                                starterChickens[0],
                                starterMice[0],
                                starterLions[0],
                                starterHippos[0],
                                starterPeacocks[0],
                                starterBees[0],
                                starterChameleons[0],
                                starterGiraffes[0],
                                starterManedWolves[0],
                                starterButterflies[0],
                              ]
                            : starterCats;

  const result: WobbleCatConfig[] = [];
  const used = new Set<string>();
  for (let i = 0; i < count; i++) {
    if (i < starter.length) {
      used.add(starter[i].name);
      result.push({ ...starter[i], id: `pet-${uid()}` });
    } else {
      result.push(createRandomCat(i, used, mode));
    }
  }
  return result;
}
