export type AnimalSpecies =
  | 'cat'
  | 'corgi'
  | 'pug'
  | 'husky'
  | 'dalmatian'
  | 'beagle'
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
  // 24 novos animais (brasileiros primeiro)
  | 'capybara'
  | 'jaguar'
  | 'toucan'
  | 'blueMacaw'
  | 'alligator'
  | 'coati'
  | 'anteater'
  | 'sloth'
  | 'goldenLionTamarin'
  | 'parrot'
  | 'pinkDolphin'
  | 'armadillo'
  | 'elephant'
  | 'penguin'
  | 'polarBear'
  | 'zebra'
  | 'monkey'
  | 'bunny'
  | 'piggy'
  | 'cow'
  | 'sheep'
  | 'fox'
  | 'owl'
  | 'turtle';

export type AnimalPackMode =
  | 'cats'
  | 'dogs'
  | 'chickens'
  | 'mice'
  | 'lions'
  | 'hippos'
  | 'peacocks'
  | 'bees'
  | 'chameleons'
  | 'giraffes'
  | 'manedWolves'
  | 'butterflies'
  | 'brazilian'
  | 'capybaras'
  | 'jaguars'
  | 'toucans'
  | 'blueMacaws'
  | 'alligators'
  | 'coatis'
  | 'anteaters'
  | 'sloths'
  | 'tamarins'
  | 'parrots'
  | 'pinkDolphins'
  | 'armadillos'
  | 'elephants'
  | 'penguins'
  | 'polarBears'
  | 'zebras'
  | 'monkeys'
  | 'bunnies'
  | 'piggies'
  | 'cows'
  | 'sheep'
  | 'foxes'
  | 'owls'
  | 'turtles'
  | 'mixed';

export type CatPattern = 'tabby' | 'calico' | 'plain';

export type CatAccessory =
  | 'none'
  | 'partyHat'
  | 'glasses'
  | 'bow'
  | 'bowtie'
  | 'crown'
  | 'scarf'
  | 'santaHat'
  | 'beeAntennae'
  | 'wings'
  | 'starClip';

export type CatSoloAnimationId =
  | 'springWobble'
  | 'bounceHop'
  | 'peekaboo'
  | 'jellyGroove'
  | 'acrobatSpin'
  | 'sideShuffle'
  | 'sleepyNod'
  | 'rocketHop'
  | 'discoSpin'
  | 'trampolineJump'
  | 'shyPeek'
  | 'sillyWiggle';

export interface WobbleCatConfig {
  id: string;
  species: AnimalSpecies;
  name: string;
  pattern: CatPattern;
  c1: string;
  c2: string;
  tail: string;
  colorLabel: string;
  accessory: CatAccessory;
  soloAnim: CatSoloAnimationId;
  isGolden?: boolean;
  isBaby?: boolean;
}

export type AnimationFormatId =
  | 'randomMix'
  | 'wobbleParade'
  | 'musicalBounce'
  | 'peekabooBox'
  | 'congaWave'
  | 'magicEntrance'
  | 'confettiParty'
  | 'acrobatFlip'
  | 'jellyGroove'
  | 'sleepyBlink'
  | 'rocketLaunch'
  | 'trampolineParty'
  | 'discoDance'
  | 'safariMarch'
  | 'rainbowPop';

export type ScenarioId =
  | 'cerrado'
  | 'pantanal'
  | 'amazonia'
  | 'savana'
  | 'poloNorte'
  | 'oceanBubbles'
  | 'fazenda'
  | 'natal'
  | 'craftTable'
  | 'petShelter'
  | 'chickenCoop'
  | 'jungle'
  | 'hippoLagoon'
  | 'flowerGarden'
  | 'openSky'
  | 'rainbowRoom'
  | 'sunnyMeadow'
  | 'candyLand'
  | 'starrySpace';

export type KidsOverlayMode = 'none' | 'names' | 'counting' | 'colors';

export type MusicStyle = 'playful' | 'lullaby' | 'party' | 'none';

export type AnimSpeed = 'slow' | 'gentle' | 'normal';

export interface VideoConfig {
  cats: WobbleCatConfig[];
  catCount: number;
  animalMode: AnimalPackMode;
  animationFormat: AnimationFormatId;
  enable3DIntro: boolean;
  jumpingEntrance: boolean;
  finaleSequence: boolean;
  introHeroIndex: number;
  animSpeed: AnimSpeed;
  scenario: ScenarioId;
  durationSec: number;
  overlayMode: KidsOverlayMode;
  showTitleCard: boolean;
  videoTitleText: string;
  musicStyle: MusicStyle;
}

export type ThumbnailLayout = 'trioHero' | 'giantCat' | 'mysteryChallenge' | 'fullParade';

export interface ThumbnailConfig {
  layout: ThumbnailLayout;
  headline: string;
  badge: string;
  accentColor: string;
  textColor: string;
  showSunburst: boolean;
  showArrow: boolean;
  showSparkles: boolean;
  heroCatIndex: number;
  headlineScale?: number;
}

export interface SeoTitleOption {
  text: string;
  angle: string;
  reason: string;
}

export interface SeoThumbnailHook {
  headline: string;
  badge: string;
  accentColor: string;
  tip: string;
}

export interface SeoResult {
  titles: SeoTitleOption[];
  description: string;
  tags: string[];
  hashtags: string[];
  thumbnailHooks: SeoThumbnailHook[];
  engagementTips: string[];
}

export interface AnimationMeta {
  id: AnimationFormatId;
  label: string;
  description: string;
}

export interface SoloAnimationMeta {
  id: CatSoloAnimationId;
  label: string;
}

export interface ScenarioMeta {
  id: ScenarioId;
  label: string;
  description: string;
  skyTop: string;
  skyBottom: string;
  floorColor: string;
  accentHex: string;
}

export function getMusicBeatSec(
  style: MusicStyle,
  animSpeed: AnimSpeed
): number {
  const baseStep = style === 'lullaby' ? 0.5 : style === 'party' ? 0.25 : 0.34;
  const speedTempoScale =
    animSpeed === 'slow' ? 1.55 : animSpeed === 'gentle' ? 1.25 : 1.0;
  return baseStep * speedTempoScale;
}
