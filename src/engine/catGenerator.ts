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

export const NEW_24_SPECIES: AnimalSpecies[] = [
  'capybara',
  'jaguar',
  'toucan',
  'blueMacaw',
  'alligator',
  'coati',
  'anteater',
  'sloth',
  'goldenLionTamarin',
  'parrot',
  'pinkDolphin',
  'armadillo',
  'elephant',
  'penguin',
  'polarBear',
  'zebra',
  'monkey',
  'bunny',
  'piggy',
  'cow',
  'sheep',
  'fox',
  'owl',
  'turtle',
];

export const BRAZILIAN_SPECIES: AnimalSpecies[] = [
  'capybara',
  'jaguar',
  'toucan',
  'blueMacaw',
  'alligator',
  'coati',
  'anteater',
  'sloth',
  'goldenLionTamarin',
  'parrot',
  'pinkDolphin',
  'armadillo',
  'manedWolf',
];

// Brasileiros primeiro na lista de destaque para facilitar seleção
export const SPECIES_OPTIONS: Array<{ id: AnimalSpecies; label: string }> = [
  { id: 'capybara', label: 'Capivara' },
  { id: 'jaguar', label: 'Onça-pintada' },
  { id: 'toucan', label: 'Tucano' },
  { id: 'blueMacaw', label: 'Arara-azul' },
  { id: 'alligator', label: 'Jacaré' },
  { id: 'coati', label: 'Quati' },
  { id: 'anteater', label: 'Tamanduá' },
  { id: 'sloth', label: 'Bicho-preguiça' },
  { id: 'goldenLionTamarin', label: 'Mico-leão' },
  { id: 'parrot', label: 'Papagaio' },
  { id: 'pinkDolphin', label: 'Boto-cor-de-rosa' },
  { id: 'armadillo', label: 'Tatu' },
  { id: 'manedWolf', label: 'Lobo-Guará' },
  { id: 'elephant', label: 'Elefante' },
  { id: 'penguin', label: 'Pinguim' },
  { id: 'polarBear', label: 'Urso polar' },
  { id: 'zebra', label: 'Zebra' },
  { id: 'monkey', label: 'Macaco' },
  { id: 'bunny', label: 'Coelho' },
  { id: 'piggy', label: 'Porquinho' },
  { id: 'cow', label: 'Vaquinha' },
  { id: 'sheep', label: 'Ovelha' },
  { id: 'fox', label: 'Raposa' },
  { id: 'owl', label: 'Coruja' },
  { id: 'turtle', label: 'Tartaruga' },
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
export function isNew24Species(species?: AnimalSpecies): boolean {
  return Boolean(species && NEW_24_SPECIES.includes(species));
}

const SPECIES_NAMES: Record<AnimalSpecies, string[]> = {
  cat: ['Laranjinha', 'Mimi', 'Mel', 'Sombra', 'Nuvem', 'Menta', 'Pipoca', 'Pudim', 'Jujuba', 'Paçoca', 'Algodão', 'Amora', 'Bolinha', 'Floquinho'],
  corgi: ['Toby', 'Bidu', 'Pipoca', 'Paçoca', 'Teddy', 'Fred', 'Duque', 'Nico', 'Biscoito', 'Pingo', 'Cacau', 'Totó'],
  pug: ['Paçoca', 'Bolinha', 'Pudim', 'Chico', 'Fubá', 'Pitoco', 'Toby', 'Zeca', 'Bob', 'Thor'],
  husky: ['Thor', 'Sombra', 'Floco', 'Neve', 'Lobo', 'Rex', 'Trovão', 'Nuvem', 'Duque', 'Fred'],
  dalmatian: ['Pingo', 'Bolinha', 'Pipoca', 'Manchinha', 'Dominó', 'Zeca', 'Rex', 'Toby', 'Cacau'],
  beagle: ['Caramelo', 'Mel', 'Canela', 'Paçoca', 'Biscoito', 'Totó', 'Chico', 'Fred', 'Toby'],
  chicken: ['Cocoricó', 'Zazá', 'Carijó', 'Pipoca', 'Giselda', 'Clotilde', 'Fubá', 'Canela', 'Maricota', 'Peninha', 'Dourada', 'Tica'],
  chick: ['Piuí', 'Amarelinho', 'Milho', 'Fubá', 'Pipoca', 'Lolita', 'Solzinho', 'Bolinha'],
  mouse: ['Queijinho', 'Bigode', 'Pipoca', 'Lili', 'Tico', 'Zuzu', 'Pitoco', 'Algodão', 'Amendoim', 'Fofinho', 'Mimi', 'Fubá'],
  lion: ['Simba', 'Leo', 'Juba', 'Solzinho', 'Reizinho', 'Dourado', 'Trovão', 'Zimba', 'Nala', 'Mel', 'Canela', 'Valente'],
  hippo: ['Bento', 'Bolota', 'Pipoca', 'Lulu', 'Jujuba', 'Amora', 'Mimo', 'Pudim', 'Balú', 'Nuvem', 'Chico', 'Tutu'],
  peacock: ['Real', 'Safira', 'Esmeralda', 'Violeta', 'Brilhante', 'Cristal', 'Turquesa', 'Aurora', 'Celeste', 'Estrela', 'Pluma', 'Íris'],
  bee: ['Mel', 'Zuzu', 'Jasmim', 'Florzinha', 'Pólen', 'Néctar', 'Margarida', 'Zumbinha', 'Colmeia', 'Girassol', 'Tulipa', 'Rosa'],
  chameleon: ['Arco', 'Léo', 'Folhinha', 'Esmeralda', 'Turquesa', 'Íris', 'Menta', 'Cromado', 'Verdejo', 'Kiko', 'Zuzu', 'Pipoca'],
  giraffe: ['Gigi', 'Pescoçuda', 'Mel', 'Pintinha', 'Sol', 'Canela', 'Pipoca', 'Nuvem', 'Amora', 'Zaza', 'Dourada', 'Fofinha'],
  manedWolf: ['Guará', 'Cerrado', 'Ruivo', 'Canela', 'Pampa', 'Fogo', 'Trovão', 'Mel', 'Valente', 'Saci', 'Alecrim', 'Solzinho'],
  butterfly: ['Borboletinha', 'Bella', 'Violeta', 'Flor', 'Arco', 'Lili', 'Celeste', 'Aurora', 'Pétala', 'Mel', 'Rubi', 'Brisa'],
  capybara: ['Capi', 'Zen', 'Laranjinha', 'Bento', 'Pantaninho', 'Tangerina', 'Maracujá', 'Chico', 'Bolota', 'Fofura', 'Coco', 'Pipoca', 'Cajá', 'Bambu'],
  jaguar: ['Pintada', 'Juma', 'Trovão', 'Amazônia', 'Sol', 'Raio', 'Valente', 'Dourada', 'Sombra', 'Yara', 'Tupã', 'Nala'],
  toucan: ['Tuco', 'Bico', 'Manga', 'Tucaninho', 'Caju', 'Papaya', 'Colorido', 'Maracá', 'Zuzu', 'Pico', 'Sabiá', 'Curumim'],
  blueMacaw: ['Ararinha', 'Blu', 'Celeste', 'Anil', 'Céu', 'Safira', 'Azulão', 'Tupã', 'Lili', 'Maracanã', 'Íris', 'Brisa'],
  alligator: ['Cuca', 'Jacazinho', 'Verdejo', 'Lagoa', 'Pantanão', 'Croc', 'Teco', 'Bambino', 'Folha', 'Nilo', 'Sapo', 'Zeca'],
  coati: ['Quati', 'Bando', 'Listrado', 'Riscado', 'Fubá', 'Cajá', 'Paco', 'Tico', 'Mico', 'Neco', 'Pipoca', 'Canela'],
  anteater: ['Bandeira', 'Tamazinho', 'Longo', 'Fofinho', 'Cerrado', 'Bigode', 'Zuzu', 'Tatuí', 'Mel', 'Pampa', 'Chico', 'Caju'],
  sloth: ['Soneca', 'Calminha', 'Preguiça', 'Folhinha', 'Abraço', 'Zen', 'Lento', 'Nuvem', 'Mimo', 'Dengo', 'Amora', 'Bambu'],
  goldenLionTamarin: ['Douradinho', 'Mico', 'Sol', 'Jubinha', 'Tupi', 'Brilho', 'Alegria', 'Zuzu', 'Faísca', 'Mel', 'Pingo', 'Amarelinho'],
  parrot: ['Loro', 'Zé', 'Verde', 'Tagarela', 'Curupira', 'Papo', 'Caju', 'Mengo', 'Kiko', 'Pipoca', 'Manga', 'Sol'],
  pinkDolphin: ['Botinho', 'Iara', 'Rosinha', 'Coral', 'Rio', 'Lagoa', 'Pérola', 'Nuvem', 'Mimo', 'Estrela', 'Ondinha', 'Amora'],
  armadillo: ['Tatuzinho', 'Bola', 'Casquinho', 'Canastra', 'Teco', 'Pebinha', 'Pedrinha', 'Rolando', 'Fubá', 'Chico', 'Tutu', 'Paçoca'],
  elephant: ['Dumbo', 'Tromba', 'Trombeta', 'Bento', 'Nuvem', 'Giga', 'Pingo', 'Azulão', 'Cinzento', 'Mimo', 'Balú', 'Bolinha'],
  penguin: ['Pingu', 'Gelinho', 'Frio', 'Floco', 'Pipoca', 'Polo', 'Bolinha', 'Smok', 'Neco', 'Neve', 'Patinho', 'Zuzu'],
  polarBear: ['Polar', 'Neve', 'Floquinho', 'Ursinho', 'Gelo', 'Branquinho', 'Algodão', 'Aurora', 'Boreal', 'Nuvem', 'Mimo', 'Tutu'],
  zebra: ['Listrada', 'Zezé', 'Pijama', 'Riscada', 'Savana', 'Pipoca', 'Zara', 'Relâmpago', 'Bolinha', 'Estrela', 'Trotinho', 'Zimba'],
  monkey: ['Chita', 'Macacão', 'Banana', 'Kiko', 'Caco', 'Zuzu', 'Mico', 'Saltitante', 'Pipoca', 'Teco', 'Bambu', 'Lilo'],
  bunny: ['Coelhinho', 'Cenoura', 'Algodão', 'Orelha', 'Pompóm', 'Pulinho', 'Fofinho', 'Lili', 'Mimi', 'Neve', 'Paçoca', 'Jujuba'],
  piggy: ['Porquinho', 'Rosinha', 'Oinc', 'Bacon', 'Bolota', 'Fofura', 'Pudim', 'Pipoca', 'Chico', 'Mimo', 'Jujuba', 'Balú'],
  cow: ['Mimosa', 'Malhada', 'Leitinho', 'Muu', 'Vavá', 'Pintada', 'Manchinha', 'Estrela', 'Amora', 'Pipoca', 'Belinha', 'Clarabela'],
  sheep: ['Lãzinha', 'Algodão', 'Nuvem', 'Méé', 'Fofinha', 'Floco', 'Branca', 'Mimi', 'Pompóm', 'Carneirinho', 'Doce', 'Mel'],
  fox: ['Raposinha', 'Ruiva', 'Astuta', 'Canela', 'Fogo', 'Laranjinha', 'Cauda', 'Pipa', 'Kitsune', 'Sol', 'Amora', 'Teco'],
  owl: ['Corujinha', 'Sabida', 'Lua', 'Piu', 'Olhão', 'Noturna', 'Estrela', 'Peninha', 'Iris', 'Buba', 'Aurora', 'Mel'],
  turtle: ['Tartaruga', 'Casquinho', 'Tuga', 'Marinha', 'Coral', 'Ondinha', 'Verde', 'Calma', 'Dona', 'Lili', 'Nemo', 'Estrela'],
};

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

const SPECIES_DEFAULTS: Record<Exclude<AnimalSpecies, 'cat'>, PaletteSwatch[]> = {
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
  chicken: [
    { c1: '#ffffff', c2: '#ef4444', tail: '#fef08a', label: 'Branca' },
    { c1: '#f59e0b', c2: '#ef4444', tail: '#d97706', label: 'Dourada' },
    { c1: '#9ca3af', c2: '#ef4444', tail: '#6b7280', label: 'Carijó' },
    { c1: '#b46a46', c2: '#ef4444', tail: '#8b4e30', label: 'Canela' },
    { c1: '#f9a8d4', c2: '#ec4899', tail: '#f472b6', label: 'Rosa' },
  ],
  chick: [
    { c1: '#fde047', c2: '#f59e0b', tail: '#facc15', label: 'Amarelinho' },
    { c1: '#fed7aa', c2: '#fb923c', tail: '#fdba74', label: 'Pêssego' },
    { c1: '#fbcfe8', c2: '#f472b6', tail: '#f9a8d4', label: 'Rosinha' },
  ],
  mouse: [
    { c1: '#9ca3af', c2: '#f9a8d4', tail: '#f9a8d4', label: 'Cinza' },
    { c1: '#f3f4f6', c2: '#fda4af', tail: '#fda4af', label: 'Branco' },
    { c1: '#d9a066', c2: '#fbcfe8', tail: '#f9a8d4', label: 'Caramelo' },
    { c1: '#c4b5fd', c2: '#f9a8d4', tail: '#f472b6', label: 'Lilás' },
    { c1: '#93c5fd', c2: '#f9a8d4', tail: '#f9a8d4', label: 'Azul' },
  ],
  lion: [
    { c1: '#fbbf24', c2: '#b45309', tail: '#fbbf24', label: 'Dourado' },
    { c1: '#fb923c', c2: '#9a3412', tail: '#fb923c', label: 'Laranja' },
    { c1: '#f59e0b', c2: '#78350f', tail: '#f59e0b', label: 'Mel' },
    { c1: '#fde68a', c2: '#d97706', tail: '#fde68a', label: 'Creme' },
  ],
  hippo: [
    { c1: '#a78bfa', c2: '#ddd6fe', tail: '#a78bfa', label: 'Lilás' },
    { c1: '#94a3b8', c2: '#e2e8f0', tail: '#94a3b8', label: 'Cinza' },
    { c1: '#60a5fa', c2: '#dbeafe', tail: '#60a5fa', label: 'Azul' },
    { c1: '#f472b6', c2: '#fce7f3', tail: '#f472b6', label: 'Rosa' },
  ],
  peacock: [
    { c1: '#0284c7', c2: '#22d3ee', tail: '#10b981', label: 'Azul Real' },
    { c1: '#0d9488', c2: '#fde047', tail: '#22c55e', label: 'Esmeralda' },
    { c1: '#7c3aed', c2: '#f472b6', tail: '#38bdf8', label: 'Violeta' },
    { c1: '#ec4899', c2: '#fde047', tail: '#a855f7', label: 'Rosa Real' },
  ],
  bee: [
    { c1: '#fbbf24', c2: '#3b3340', tail: '#bae6fd', label: 'Mel' },
    { c1: '#fde047', c2: '#78350f', tail: '#e0f2fe', label: 'Amarela' },
    { c1: '#fb923c', c2: '#431407', tail: '#fed7aa', label: 'Laranja' },
    { c1: '#f472b6', c2: '#500724', tail: '#fce7f3', label: 'Rosa' },
  ],
  chameleon: [
    { c1: '#22c55e', c2: '#fde047', tail: '#16a34a', label: 'Verde Limão' },
    { c1: '#06b6d4', c2: '#f472b6', tail: '#0891b2', label: 'Turquesa' },
    { c1: '#a855f7', c2: '#a3e635', tail: '#9333ea', label: 'Violeta' },
    { c1: '#f97316', c2: '#38bdf8', tail: '#ea580c', label: 'Laranja' },
  ],
  giraffe: [
    { c1: '#fbbf24', c2: '#92400e', tail: '#fbbf24', label: 'Dourada' },
    { c1: '#fde047', c2: '#b45309', tail: '#fde047', label: 'Amarela' },
    { c1: '#fdba74', c2: '#9a3412', tail: '#fdba74', label: 'Caramelo' },
    { c1: '#f9a8d4', c2: '#be185d', tail: '#f9a8d4', label: 'Rosa' },
  ],
  manedWolf: [
    { c1: '#ea580c', c2: '#292129', tail: '#ea580c', label: 'Ruivo' },
    { c1: '#f97316', c2: '#3b2f35', tail: '#f97316', label: 'Laranja' },
    { c1: '#d97706', c2: '#2b2129', tail: '#d97706', label: 'Caramelo' },
    { c1: '#fbbf24', c2: '#451a03', tail: '#fbbf24', label: 'Dourado' },
  ],
  butterfly: [
    { c1: '#fb923c', c2: '#fef08a', tail: '#f97316', label: 'Laranja' },
    { c1: '#38bdf8', c2: '#e0f2fe', tail: '#2563eb', label: 'Azul Morpho' },
    { c1: '#f472b6', c2: '#fde047', tail: '#ec4899', label: 'Rosa' },
    { c1: '#a855f7', c2: '#f9a8d4', tail: '#7c3aed', label: 'Violeta' },
  ],
  // 24 Novos Animais
  capybara: [
    { c1: '#a66b46', c2: '#e6c29f', tail: '#8d5634', label: 'Caramelo' },
    { c1: '#b87a52', c2: '#f3d9b8', tail: '#9c623d', label: 'Canela' },
    { c1: '#8c5a3c', c2: '#dfc0a0', tail: '#74482d', label: 'Chocolate' },
    { c1: '#d49a6a', c2: '#faebd7', tail: '#b97e50', label: 'Mel' },
  ],
  jaguar: [
    { c1: '#f59e0b', c2: '#451a03', tail: '#f59e0b', label: 'Dourada' },
    { c1: '#fbbf24', c2: '#572808', tail: '#fbbf24', label: 'Amarela' },
    { c1: '#fb923c', c2: '#3f1d0b', tail: '#fb923c', label: 'Laranja' },
    { c1: '#4b5563', c2: '#1f2937', tail: '#374151', label: 'Pantera' },
  ],
  toucan: [
    { c1: '#26232b', c2: '#fb923c', tail: '#fde047', label: 'Preto & Sol' },
    { c1: '#1f2937', c2: '#f97316', tail: '#facc15', label: 'Laranja' },
    { c1: '#312e81', c2: '#fb7185', tail: '#fde047', label: 'Anil' },
  ],
  blueMacaw: [
    { c1: '#0284c7', c2: '#fde047', tail: '#0369a1', label: 'Azul Celeste' },
    { c1: '#2563eb', c2: '#facc15', tail: '#1d4ed8', label: 'Azul Real' },
    { c1: '#0ea5e9', c2: '#fbbf24', tail: '#0284c7', label: 'Turquesa' },
  ],
  alligator: [
    { c1: '#22c55e', c2: '#bbf7d0', tail: '#16a34a', label: 'Verde' },
    { c1: '#16a34a', c2: '#dcfce7', tail: '#15803d', label: 'Floresta' },
    { c1: '#84cc16', c2: '#ecfccb', tail: '#65a30d', label: 'Limão' },
    { c1: '#10b981', c2: '#d1fae5', tail: '#059669', label: 'Esmeralda' },
  ],
  coati: [
    { c1: '#9a6248', c2: '#3b2c26', tail: '#9a6248', label: 'Castanho' },
    { c1: '#b47449', c2: '#2e221e', tail: '#b47449', label: 'Canela' },
    { c1: '#7c4d35', c2: '#271e1c', tail: '#7c4d35', label: 'Chocolate' },
  ],
  anteater: [
    { c1: '#78685c', c2: '#1f1b24', tail: '#5e5046', label: 'Cinza & Faixa' },
    { c1: '#9c7a56', c2: '#29222b', tail: '#7c5d3f', label: 'Castanho' },
    { c1: '#64748b', c2: '#1e293b', tail: '#475569', label: 'Prata' },
  ],
  sloth: [
    { c1: '#a89078', c2: '#f5ebe0', tail: '#8d7560', label: 'Bege' },
    { c1: '#9a7b5c', c2: '#f3e5d8', tail: '#7d6247', label: 'Castanho' },
    { c1: '#b5a492', c2: '#faf3eb', tail: '#968472', label: 'Cinza Claro' },
  ],
  goldenLionTamarin: [
    { c1: '#f97316', c2: '#fde047', tail: '#ea580c', label: 'Ouro Vivo' },
    { c1: '#fb923c', c2: '#fef08a', tail: '#f97316', label: 'Laranja Sol' },
    { c1: '#f59e0b', c2: '#fde68a', tail: '#d97706', label: 'Dourado' },
  ],
  parrot: [
    { c1: '#22c55e', c2: '#fde047', tail: '#16a34a', label: 'Verde Brasil' },
    { c1: '#16a34a', c2: '#38bdf8', tail: '#15803d', label: 'Verde & Azul' },
    { c1: '#4ade80', c2: '#fb7185', tail: '#22c55e', label: 'Tropical' },
  ],
  pinkDolphin: [
    { c1: '#f9a8d4', c2: '#fdf2f8', tail: '#f472b6', label: 'Rosa Claro' },
    { c1: '#f472b6', c2: '#fce7f3', tail: '#ec4899', label: 'Rosa Vivo' },
    { c1: '#fda4af', c2: '#fff1f2', tail: '#fb7185', label: 'Coral Rosado' },
  ],
  armadillo: [
    { c1: '#a88b73', c2: '#f5e6d3', tail: '#8b6f58', label: 'Areia' },
    { c1: '#8e735b', c2: '#ead8c5', tail: '#735a45', label: 'Terra' },
    { c1: '#94a3b8', c2: '#f1f5f9', tail: '#64748b', label: 'Cinza' },
  ],
  elephant: [
    { c1: '#94a3b8', c2: '#e2e8f0', tail: '#94a3b8', label: 'Cinza' },
    { c1: '#7dd3fc', c2: '#e0f2fe', tail: '#38bdf8', label: 'Azul Bebê' },
    { c1: '#f9a8d4', c2: '#fce7f3', tail: '#f472b6', label: 'Rosa' },
    { c1: '#c4b5fd', c2: '#ede9fe', tail: '#a78bfa', label: 'Lilás' },
  ],
  penguin: [
    { c1: '#272936', c2: '#ffffff', tail: '#272936', label: 'Clássico' },
    { c1: '#334155', c2: '#f8fafc', tail: '#334155', label: 'Azul Marinho' },
    { c1: '#60a5fa', c2: '#ffffff', tail: '#3b82f6', label: 'Azul Gelo' },
  ],
  polarBear: [
    { c1: '#ffffff', c2: '#dbeafe', tail: '#f8fafc', label: 'Branco Neve' },
    { c1: '#f8fafc', c2: '#bae6fd', tail: '#f1f5f9', label: 'Gelo' },
    { c1: '#fffbeb', c2: '#e0f2fe', tail: '#fef3c7', label: 'Creme' },
  ],
  zebra: [
    { c1: '#ffffff', c2: '#26232b', tail: '#26232b', label: 'Branca & Preta' },
    { c1: '#f8fafc', c2: '#4338ca', tail: '#4338ca', label: 'Anil' },
    { c1: '#fff1f2', c2: '#db2777', tail: '#db2777', label: 'Rosa Listrada' },
  ],
  monkey: [
    { c1: '#9a5b32', c2: '#fcd9b6', tail: '#804926', label: 'Marrom' },
    { c1: '#b97343', c2: '#fde2c4', tail: '#9e5d32', label: 'Caramelo' },
    { c1: '#7c4727', c2: '#fbd0a8', tail: '#63371c', label: 'Chocolate' },
  ],
  bunny: [
    { c1: '#ffffff', c2: '#f9a8d4', tail: '#ffffff', label: 'Branco' },
    { c1: '#fbcfe8', c2: '#f472b6', tail: '#fbcfe8', label: 'Rosa' },
    { c1: '#cbd5e1', c2: '#f9a8d4', tail: '#cbd5e1', label: 'Cinza' },
    { c1: '#e6c9a8', c2: '#fda4af', tail: '#e6c9a8', label: 'Caramelo' },
  ],
  piggy: [
    { c1: '#f9a8d4', c2: '#f472b6', tail: '#f472b6', label: 'Rosa' },
    { c1: '#fbcfe8', c2: '#ec4899', tail: '#f472b6', label: 'Chiclete' },
    { c1: '#fda4af', c2: '#fb7185', tail: '#fb7185', label: 'Pêssego' },
  ],
  cow: [
    { c1: '#ffffff', c2: '#27242e', tail: '#27242e', label: 'Malhada' },
    { c1: '#fff7ed', c2: '#9a5b32', tail: '#9a5b32', label: 'Caramelo' },
    { c1: '#fdf2f8', c2: '#ec4899', tail: '#ec4899', label: 'Morango' },
  ],
  sheep: [
    { c1: '#ffffff', c2: '#f5d0b5', tail: '#ffffff', label: 'Branca' },
    { c1: '#fef3c7', c2: '#eab38f', tail: '#fef3c7', label: 'Creme' },
    { c1: '#fce7f3', c2: '#f5c2b3', tail: '#fce7f3', label: 'Algodão Doce' },
  ],
  fox: [
    { c1: '#f97316', c2: '#ffffff', tail: '#f97316', label: 'Laranja' },
    { c1: '#ea580c', c2: '#fff7ed', tail: '#ea580c', label: 'Ruiva' },
    { c1: '#fb7185', c2: '#ffffff', tail: '#fb7185', label: 'Coral' },
  ],
  owl: [
    { c1: '#9c6b49', c2: '#f5dfc6', tail: '#7d5235', label: 'Castanha' },
    { c1: '#8b5cf6', c2: '#ede9fe', tail: '#7c3aed', label: 'Lilás' },
    { c1: '#38bdf8', c2: '#e0f2fe', tail: '#0284c7', label: 'Azul' },
    { c1: '#f472b6', c2: '#fce7f3', tail: '#db2777', label: 'Rosa' },
  ],
  turtle: [
    { c1: '#22c55e', c2: '#15803d', tail: '#4ade80', label: 'Verde' },
    { c1: '#14b8a6', c2: '#0f766e', tail: '#5eead4', label: 'Turquesa' },
    { c1: '#84cc16', c2: '#4d7c0f', tail: '#bef264', label: 'Limão' },
  ],
};

const PATTERNS: CatPattern[] = ['tabby', 'calico', 'plain'];

const ACCESSORIES: CatAccessory[] = [
  'none',
  'none',
  'partyHat',
  'glasses',
  'bow',
  'bowtie',
  'crown',
  'scarf',
  'santaHat',
  'beeAntennae',
  'wings',
  'starClip',
];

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
    description: 'Saltinhos rítmicos sincronizados no beat exato da música.',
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
    id: 'cerrado',
    label: 'Cerrado',
    description: 'Campos dourados do cerrado com ipê florido, terra vermelha e sol vibrante (Lobo-guará).',
    skyTop: '#38bdf8',
    skyBottom: '#fef08a',
    floorColor: '#eab308',
    accentHex: '#ea580c',
  },
  {
    id: 'pantanal',
    label: 'Pantanal',
    description: 'Águas calmas com aguapés floridos, barranco verde e tuiuiús ao longe (Capivara, Jacaré).',
    skyTop: '#7dd3fc',
    skyBottom: '#fef9c3',
    floorColor: '#22c55e',
    accentHex: '#0284c7',
  },
  {
    id: 'amazonia',
    label: 'Amazônia',
    description: 'Floresta exuberante com cipós, orquídeas, rio amazônico e vitórias-régias (Arara, Preguiça).',
    skyTop: '#34d399',
    skyBottom: '#d9f99d',
    floorColor: '#16a34a',
    accentHex: '#15803d',
  },
  {
    id: 'savana',
    label: 'Savana',
    description: 'Pôr do sol dourado com acácias clássicas e gramado avermelhado (Leão, Girafa, Zebra, Elefante).',
    skyTop: '#fb923c',
    skyBottom: '#fde047',
    floorColor: '#eab308',
    accentHex: '#d97706',
  },
  {
    id: 'poloNorte',
    label: 'Polo Norte',
    description: 'Aurora boreal mágica no céu, iglu fofinho, gelo brilhante e neve caindo (Pinguim, Urso polar).',
    skyTop: '#1e3a8a',
    skyBottom: '#93c5fd',
    floorColor: '#e0f2fe',
    accentHex: '#38bdf8',
  },
  {
    id: 'oceanBubbles',
    label: 'Fundo do Mar',
    description: 'Águas turquesa, corais coloridos, bolhas e areia macia (Boto, Tartaruga).',
    skyTop: '#0ea5e9',
    skyBottom: '#67e8f9',
    floorColor: '#fde68a',
    accentHex: '#06b6d4',
  },
  {
    id: 'fazenda',
    label: 'Fazenda',
    description: 'Celeiro vermelho, moinho de vento, feno dourado e pasto verdinho (Vaquinha, Porquinho, Ovelha).',
    skyTop: '#60a5fa',
    skyBottom: '#dbeafe',
    floorColor: '#4ade80',
    accentHex: '#ef4444',
  },
  {
    id: 'natal',
    label: 'Natal',
    description: 'Árvore iluminada com estrelas e presentes, guirlandas, luzinhas e neve suave.',
    skyTop: '#1e1b4b',
    skyBottom: '#312e81',
    floorColor: '#f1f5f9',
    accentHex: '#ef4444',
  },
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
];

function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}

export function pickRandomSoloAnim(): CatSoloAnimationId {
  return SOLO_ANIMATIONS[Math.floor(Math.random() * SOLO_ANIMATIONS.length)].id;
}

export function defaultPaletteForSpecies(species: AnimalSpecies): PaletteSwatch {
  if (species === 'cat') return KIDS_PALETTES[0];
  return SPECIES_DEFAULTS[species][0];
}

const MODE_TO_SPECIES: Partial<Record<AnimalPackMode, AnimalSpecies>> = {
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

const ALL_MIXED_SPECIES: AnimalSpecies[] = [
  ...BRAZILIAN_SPECIES,
  'elephant',
  'penguin',
  'polarBear',
  'zebra',
  'monkey',
  'bunny',
  'piggy',
  'cow',
  'sheep',
  'fox',
  'owl',
  'turtle',
  'cat',
  'corgi',
  'lion',
  'hippo',
  'giraffe',
  'butterfly',
];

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
  } else if (modeOrSpecies === 'brazilian') {
    species = BRAZILIAN_SPECIES[index % BRAZILIAN_SPECIES.length];
  } else if (modeOrSpecies === 'mixed') {
    species = ALL_MIXED_SPECIES[index % ALL_MIXED_SPECIES.length];
  } else if (modeOrSpecies in MODE_TO_SPECIES) {
    species = MODE_TO_SPECIES[modeOrSpecies as AnimalPackMode]!;
  } else {
    species = modeOrSpecies as AnimalSpecies;
  }

  const rawNames = SPECIES_NAMES[species] ?? SPECIES_NAMES.cat;
  const availableNames = rawNames.filter((n) => !usedNames.has(n));
  const namePool = availableNames.length > 0 ? availableNames : rawNames;
  const name = namePool[Math.floor(Math.random() * namePool.length)];
  usedNames.add(name);

  if (species !== 'cat') {
    const swatches = SPECIES_DEFAULTS[species];
    const swatch = swatches[index % swatches.length];
    const accessory =
      index === 0 && Math.random() < 0.35
        ? 'crown'
        : ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];
    const pattern: CatPattern =
      species === 'dalmatian'
        ? 'calico'
        : species === 'chicken' || species === 'mouse' || species === 'chameleon' || species === 'butterfly'
          ? PATTERNS[Math.floor(Math.random() * PATTERNS.length)]
          : 'plain';
    return {
      id: `${species}-${uid()}`,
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

/**
 * Ensures 1 pet in the cast is the special Golden surprise (suspense!)
 * and 1 different pet is the cute Baby (menorzinho, fofura).
 */
export function assignSpecialAndBaby(cats: WobbleCatConfig[], goldenIdx?: number, babyIdx?: number): WobbleCatConfig[] {
  if (cats.length === 0) return cats;
  const gIdx = goldenIdx !== undefined ? goldenIdx % cats.length : cats.length >= 6 ? 6 : Math.floor(cats.length / 2);
  let bIdx = babyIdx !== undefined ? babyIdx % cats.length : cats.length >= 10 ? 9 : cats.length - 1;
  if (cats.length > 1 && bIdx === gIdx) {
    bIdx = (gIdx + 1) % cats.length;
  }
  return cats.map((cat, idx) => ({
    ...cat,
    isGolden: idx === gIdx,
    isBaby: cats.length > 1 ? idx === bIdx : false,
  }));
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
  const gIdx = Math.floor(Math.random() * Math.max(1, count));
  let bIdx = Math.floor(Math.random() * Math.max(1, count));
  if (count > 1 && bIdx === gIdx) bIdx = (gIdx + 2) % count;
  return assignSpecialAndBaby(pets, gIdx, bIdx);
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
    { species: 'cat', name: 'Mel', pattern: 'calico', c1: '#9a6248', c2: '#f7d23c', tail: '#f7d23c', colorLabel: 'Caramelo', accessory: 'bowtie', soloAnim: 'peekaboo' },
    { species: 'cat', name: 'Sombra', pattern: 'tabby', c1: '#8f98ab', c2: '#8f98ab', tail: '#8f98ab', colorLabel: 'Cinza', accessory: 'glasses', soloAnim: 'jellyGroove' },
    { species: 'cat', name: 'Nuvem', pattern: 'plain', c1: '#b9a3f2', c2: '#b9a3f2', tail: '#b9a3f2', colorLabel: 'Lilás', accessory: 'crown', soloAnim: 'rocketHop' },
    { species: 'cat', name: 'Menta', pattern: 'calico', c1: '#7fd8b6', c2: '#f5a6c6', tail: '#7fd8b6', colorLabel: 'Menta', accessory: 'wings', soloAnim: 'sideShuffle' },
  ];

  const starterDogs: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'corgi', name: 'Toby', pattern: 'plain', c1: '#e68436', c2: '#ffffff', tail: '#e68436', colorLabel: 'Corgi Laranja', accessory: 'none', soloAnim: 'bounceHop' },
    { species: 'pug', name: 'Paçoca', pattern: 'plain', c1: '#dfc092', c2: '#33292a', tail: '#dfc092', colorLabel: 'Bege', accessory: 'bowtie', soloAnim: 'springWobble' },
    { species: 'husky', name: 'Thor', pattern: 'plain', c1: '#6b7e92', c2: '#ffffff', tail: '#6b7e92', colorLabel: 'Cinza Azulado', accessory: 'scarf', soloAnim: 'acrobatSpin' },
    { species: 'dalmatian', name: 'Pingo', pattern: 'calico', c1: '#2f2936', c2: '#ffffff', tail: '#2f2936', colorLabel: 'Pintado', accessory: 'bow', soloAnim: 'jellyGroove' },
    { species: 'beagle', name: 'Caramelo', pattern: 'plain', c1: '#f1b952', c2: '#a8643a', tail: '#f1b952', colorLabel: 'Caramelo', accessory: 'partyHat', soloAnim: 'rocketHop' },
    { species: 'corgi', name: 'Pipoca', pattern: 'plain', c1: '#f59e0b', c2: '#fff7ed', tail: '#f59e0b', colorLabel: 'Dourado', accessory: 'crown', soloAnim: 'sideShuffle' },
  ];

  const starterBrazilian: Array<Omit<WobbleCatConfig, 'id'>> = [
    { species: 'capybara', name: 'Capi', pattern: 'plain', c1: '#a66b46', c2: '#e6c29f', tail: '#8d5634', colorLabel: 'Caramelo', accessory: 'glasses', soloAnim: 'bounceHop' },
    { species: 'jaguar', name: 'Juma', pattern: 'plain', c1: '#f59e0b', c2: '#451a03', tail: '#f59e0b', colorLabel: 'Dourada', accessory: 'crown', soloAnim: 'discoSpin' },
    { species: 'toucan', name: 'Tuco', pattern: 'plain', c1: '#26232b', c2: '#fb923c', tail: '#fde047', colorLabel: 'Preto & Sol', accessory: 'partyHat', soloAnim: 'jellyGroove' },
    { species: 'blueMacaw', name: 'Blu', pattern: 'plain', c1: '#0284c7', c2: '#fde047', tail: '#0369a1', colorLabel: 'Azul Celeste', accessory: 'bowtie', soloAnim: 'acrobatSpin' },
    { species: 'alligator', name: 'Cuca', pattern: 'plain', c1: '#22c55e', c2: '#bbf7d0', tail: '#16a34a', colorLabel: 'Verde', accessory: 'none', soloAnim: 'sideShuffle' },
    { species: 'coati', name: 'Quati', pattern: 'plain', c1: '#9a6248', c2: '#3b2c26', tail: '#9a6248', colorLabel: 'Castanho', accessory: 'scarf', soloAnim: 'trampolineJump' },
    { species: 'anteater', name: 'Bandeira', pattern: 'plain', c1: '#78685c', c2: '#1f1b24', tail: '#5e5046', colorLabel: 'Cinza & Faixa', accessory: 'none', soloAnim: 'sillyWiggle' },
    { species: 'sloth', name: 'Soneca', pattern: 'plain', c1: '#a89078', c2: '#f5ebe0', tail: '#8d7560', colorLabel: 'Bege', accessory: 'bow', soloAnim: 'sleepyNod' },
    { species: 'goldenLionTamarin', name: 'Douradinho', pattern: 'plain', c1: '#f97316', c2: '#fde047', tail: '#ea580c', colorLabel: 'Ouro Vivo', accessory: 'none', soloAnim: 'rocketHop' },
    { species: 'parrot', name: 'Loro', pattern: 'plain', c1: '#22c55e', c2: '#fde047', tail: '#16a34a', colorLabel: 'Verde Brasil', accessory: 'wings', soloAnim: 'shyPeek' },
    { species: 'pinkDolphin', name: 'Iara', pattern: 'plain', c1: '#f9a8d4', c2: '#fdf2f8', tail: '#f472b6', colorLabel: 'Rosa Claro', accessory: 'starClip', soloAnim: 'jellyGroove' },
    { species: 'armadillo', name: 'Tatuzinho', pattern: 'plain', c1: '#a88b73', c2: '#f5e6d3', tail: '#8b6f58', colorLabel: 'Areia', accessory: 'beeAntennae', soloAnim: 'bounceHop' },
  ];

  const used = new Set<string>();
  const result: WobbleCatConfig[] = [];

  const presetList =
    mode === 'cats'
      ? starterCats
      : mode === 'dogs'
        ? starterDogs
        : mode === 'brazilian'
          ? starterBrazilian
          : null;

  for (let i = 0; i < count; i++) {
    if (presetList && i < presetList.length) {
      used.add(presetList[i].name);
      result.push({ ...presetList[i], id: `pet-${uid()}` });
    } else {
      result.push(createRandomCat(i, used, mode));
    }
  }

  return assignSpecialAndBaby(result);
}
