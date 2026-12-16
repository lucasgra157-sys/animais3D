import { ANIMATION_FORMATS, SCENARIOS } from './catGenerator';
import { SeoResult, VideoConfig } from '../types/studio';

function formatTimestamp(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function formatDurationWords(sec: number, lang: 'pt-BR' | 'en' | 'es'): string {
  if (sec < 60) {
    return lang === 'en' ? `${sec} seconds` : `${sec} segundos`;
  }
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  if (lang === 'en') {
    return rem === 0 ? `${mins} min` : `${mins}m ${rem}s`;
  }
  if (lang === 'es') {
    return rem === 0 ? `${mins} minutos` : `${mins}m ${rem}s`;
  }
  return rem === 0 ? `${mins} ${mins === 1 ? 'minuto' : 'minutos'}` : `${mins}m ${rem}s`;
}

function getAnimalNoun(mode: VideoConfig['animalMode'], lang: 'pt-BR' | 'en' | 'es') {
  if (lang === 'en') {
    return mode === 'dogs'
      ? { plural: 'Puppies', upper: 'PUPPIES', lower: 'puppies' }
      : mode === 'chickens'
        ? { plural: 'Chickens', upper: 'CHICKENS', lower: 'chickens' }
        : mode === 'mice'
          ? { plural: 'Little Mice', upper: 'MICE', lower: 'little mice' }
          : mode === 'lions'
            ? { plural: 'Lions', upper: 'LIONS', lower: 'lions' }
            : mode === 'hippos'
              ? { plural: 'Hippos', upper: 'HIPPOS', lower: 'hippos' }
              : mode === 'peacocks'
                ? { plural: 'Peacocks', upper: 'PEACOCKS', lower: 'peacocks' }
                : mode === 'bees'
                  ? { plural: 'Bees', upper: 'BEES', lower: 'bees' }
                  : mode === 'chameleons'
                    ? { plural: 'Chameleons', upper: 'CHAMELEONS', lower: 'chameleons' }
                    : mode === 'giraffes'
                      ? { plural: 'Giraffes', upper: 'GIRAFFES', lower: 'giraffes' }
                      : mode === 'manedWolves'
                        ? { plural: 'Maned Wolves', upper: 'MANED WOLVES', lower: 'maned wolves' }
                        : mode === 'butterflies'
                          ? { plural: 'Butterflies', upper: 'BUTTERFLIES', lower: 'butterflies' }
                          : mode === 'mixed'
                            ? { plural: 'Cute Pets', upper: 'PETS', lower: 'cute pets' }
                            : { plural: 'Cats', upper: 'CATS', lower: 'cats' };
  }
  if (lang === 'es') {
    return mode === 'dogs'
      ? { plural: 'Perritos', upper: 'PERRITOS', lower: 'perritos' }
      : mode === 'chickens'
        ? { plural: 'Gallinitas', upper: 'GALLINITAS', lower: 'gallinitas' }
        : mode === 'mice'
          ? { plural: 'Ratoncitos', upper: 'RATONCITOS', lower: 'ratoncitos' }
          : mode === 'lions'
            ? { plural: 'Leones', upper: 'LEONES', lower: 'leones' }
            : mode === 'hippos'
              ? { plural: 'Hipopótamos', upper: 'HIPOPÓTAMOS', lower: 'hipopótamos' }
              : mode === 'peacocks'
                ? { plural: 'Pavos Reales', upper: 'PAVOS REALES', lower: 'pavos reales' }
                : mode === 'bees'
                  ? { plural: 'Abejitas', upper: 'ABEJITAS', lower: 'abejitas' }
                  : mode === 'chameleons'
                    ? { plural: 'Camaleones', upper: 'CAMALEONES', lower: 'camaleones' }
                    : mode === 'giraffes'
                      ? { plural: 'Jirafas', upper: 'JIRAFAS', lower: 'jirafas' }
                      : mode === 'manedWolves'
                        ? { plural: 'Lobos de Crin', upper: 'LOBOS DE CRIN', lower: 'lobos de crin' }
                        : mode === 'butterflies'
                          ? { plural: 'Mariposas', upper: 'MARIPOSAS', lower: 'mariposas' }
                          : mode === 'mixed'
                            ? { plural: 'Animalitos', upper: 'MASCOTAS', lower: 'mascotas' }
                            : { plural: 'Gatitos', upper: 'GATITOS', lower: 'gatitos' };
  }
  return mode === 'dogs'
    ? { plural: 'Cachorrinhos', upper: 'CACHORRINHOS', lower: 'cachorrinhos' }
    : mode === 'chickens'
      ? { plural: 'Galinhas', upper: 'GALINHAS', lower: 'galinhas' }
      : mode === 'mice'
        ? { plural: 'Ratinhos', upper: 'RATINHOS', lower: 'ratinhos' }
        : mode === 'lions'
          ? { plural: 'Leões', upper: 'LEÕES', lower: 'leões' }
          : mode === 'hippos'
            ? { plural: 'Hipopótamos', upper: 'HIPOPÓTAMOS', lower: 'hipopótamos' }
            : mode === 'peacocks'
              ? { plural: 'Pavões', upper: 'PAVÕES', lower: 'pavões' }
              : mode === 'bees'
                ? { plural: 'Abelhas', upper: 'ABELHAS', lower: 'abelhas' }
                : mode === 'chameleons'
                  ? { plural: 'Camaleões', upper: 'CAMALEÕES', lower: 'camaleões' }
                  : mode === 'giraffes'
                    ? { plural: 'Girafas', upper: 'GIRAFAS', lower: 'girafas' }
                    : mode === 'manedWolves'
                      ? { plural: 'Lobos-Guará', upper: 'LOBOS-GUARÁ', lower: 'lobos-guará' }
                      : mode === 'butterflies'
                        ? { plural: 'Borboletas', upper: 'BORBOLETAS', lower: 'borboletas' }
                        : mode === 'mixed'
                          ? { plural: 'Bichinhos', upper: 'BICHINHOS', lower: 'bichinhos' }
                          : { plural: 'Gatinhos', upper: 'GATINHOS', lower: 'gatinhos' };
}

export function buildInstantKidsSeo(
  config: VideoConfig,
  lang: 'pt-BR' | 'en' | 'es',
  channelFocus: string
): SeoResult {
  const activeCats = config.cats.slice(0, config.catCount);
  const catNames = activeCats.map((c) => c.name);
  const uniqueColors = Array.from(new Set(activeCats.map((c) => c.colorLabel)));
  const scenarioMeta = SCENARIOS.find((s) => s.id === config.scenario);
  const animMeta = ANIMATION_FORMATS.find((a) => a.id === config.animationFormat);
  const scenarioLabel = scenarioMeta?.label ?? 'Cenário Infantil';
  const animLabel = animMeta?.label ?? 'Animação Divertida';
  const count = config.catCount;
  const durLabel = formatDurationWords(config.durationSec, lang);
  const isCalm = config.animSpeed === 'slow' || config.animSpeed === 'gentle';
  const noun = getAnimalNoun(config.animalMode ?? 'cats', lang);

  const introSpan = config.enable3DIntro
    ? Math.min(config.durationSec * 0.72, count * 12)
    : 0;
  const ch1 = '00:00';
  const ch2 = formatTimestamp(
    config.enable3DIntro ? Math.max(4, introSpan * 0.45) : config.durationSec * 0.35
  );
  const ch3 = formatTimestamp(
    config.enable3DIntro ? Math.max(8, introSpan) : config.durationSec * 0.7
  );

  if (lang === 'en') {
    const modeWord =
      config.overlayMode === 'counting'
        ? `Count 1 to ${count}`
        : config.overlayMode === 'colors'
          ? 'Learn Colors'
          : isCalm
            ? 'Calm Toddler Play'
            : `Cute ${noun.plural} Dance`;

    return {
      titles: [
        {
          text: `${count} Cute Paper ${noun.plural} 3D Turn & Dance | ${modeWord} for Kids`,
          angle: 'Visual + Educational',
          reason: 'Combines exact pet count, 3D appeal, and parent-friendly learning keywords.',
        },
        {
          text: `Meet ${catNames.slice(0, 3).join(', ')} & ${count} ${noun.plural}! (${durLabel})`,
          angle: 'Character Curiosity',
          reason: 'Named characters boost repeat views and toddler attachment.',
        },
        {
          text: `${count} Wobble ${noun.plural} Party Song & Colors for Toddlers (${durLabel})`,
          angle: 'High Retention',
          reason: 'Highlights duration and soothing musical pacing for longer watch sessions.',
        },
      ],
      description: `Welcome to a safe, joyful YouTube Kids adventure! Watch ${count} adorable Wobble ${noun.plural} (${catNames.join(', ')}) spin in 3D one by one and dance together in ${scenarioLabel}.\n\nPerfect for ${channelFocus.toLowerCase()}, featuring ${uniqueColors.slice(0, 5).join(', ')} colors in a ${durLabel} video.\n\nChapters:\n${ch1} Opening & First 3D Character\n${ch2} All ${count} ${noun.plural} Join the Stage\n${ch3} Full Group Dance (${animLabel})\n\nLike and subscribe for new gentle kids videos every week!`,
      tags: [
        'youtube kids animals',
        `${count} cute ${noun.lower}`,
        'paper craft pets',
        'toddler learning video',
        `learn counting with ${noun.lower}`,
        'learn colors for kids',
        '3d cartoon pets',
        'calm kids video',
        'preschool puppy song',
        'corgi pug husky cartoon',
        'wobble pets',
        'bedtime toddler animation',
        'educational animal video',
        'kids music and dance',
        'colorful puppies and kittens',
        'safe kids cartoons',
        'pet names for kids',
        'baby sensory animals',
      ],
      hashtags: ['#YouTubeKids', '#CutePets', '#KidsAnimation', '#LearnColors', '#ToddlerFun'],
      thumbnailHooks: [
        {
          headline:
            config.overlayMode === 'counting'
              ? `COUNT ${count} ${noun.upper}!`
              : `${count} CUTE ${noun.upper}!`,
          badge: config.durationSec >= 120 ? `${Math.round(config.durationSec / 60)} MIN` : 'NEW 3D!',
          accentColor: '#f0527f',
          tip: 'High-contrast number + exclamation triggers instant curiosity.',
        },
        {
          headline: `MEET ALL ${count}!`,
          badge: 'KIDS SAFE',
          accentColor: '#f59a2b',
          tip: 'Works great with Trio Hero or Mystery Challenge layout.',
        },
        {
          headline: `${noun.upper} 3D DANCE!`,
          badge: 'COLORS',
          accentColor: '#10b981',
          tip: 'Highlights colorful paper-craft movement for parents.',
        },
      ],
      engagementTips: [
        `Keep the first 8 seconds bright and calm—your 3D spin hooks toddlers without overstimulating.`,
        `Mention "${count} ${noun.lower}" in both title and thumbnail text so parents looking for counting videos click faster.`,
        `At ${durLabel}, organize playlists by duration (1–3 min) to maximize YouTube Kids autoplay sessions.`,
        `Pin a friendly parent comment asking which name kids liked best (${catNames.slice(0, 3).join(', ')}).`,
      ],
    };
  }

  if (lang === 'es') {
    const modeWord =
      config.overlayMode === 'counting'
        ? `Aprende a Contar del 1 al ${count}`
        : config.overlayMode === 'colors'
          ? 'Aprende los Colores'
          : isCalm
            ? 'Animación Tranquila'
            : 'Baile Divertido';

    return {
      titles: [
        {
          text: `${count} ${noun.plural} de Papel en 3D | ${modeWord} para Niños (${durLabel})`,
          angle: 'Educativo + Visual 3D',
          reason: 'Destaca la cantidad exacta, el giro 3D y el enfoque educativo infantil.',
        },
        {
          text: `¡Conoce a ${catNames.slice(0, 3).join(', ')} y ${count} ${noun.plural} Bailando!`,
          angle: 'Curiosidad y Personajes',
          reason: 'Los nombres tiernos generan conexión y repetición en niños pequeños.',
        },
        {
          text: `Los ${count} ${noun.plural} Wobble en ${scenarioLabel} · Canción Infantil`,
          angle: 'Música y Entretenimiento',
          reason: 'Ideal para búsquedas de canciones y dibujos seguros para bebés y niños.',
        },
      ],
      description: `¡Bienvenidos a una aventura segura para niños! En este video de ${durLabel}, ${count} tiernos ${noun.lower} de papel (${catNames.join(', ')}) giran en 3D uno por uno hasta completar todo el escenario en ${scenarioLabel}.\n\nIdeal para ${channelFocus.toLowerCase()}, con colores ${uniqueColors.slice(0, 5).join(', ')}.\n\nCapítulos:\n${ch1} Presentación 3D del Primero\n${ch2} Llegada de los ${count} ${noun.plural}\n${ch3} Baile Completo (${animLabel})\n\n¡Dale me gusta y suscríbete para más videos infantiles cada semana!`,
      tags: [
        `${noun.lower} para niños`,
        `${count} ${noun.lower} animados`,
        'videos educativos infantiles',
        'aprender colores niños',
        'contar numeros niños',
        'animalitos de papel 3d',
        'canciones infantiles mascotas',
        'dibujos tranquilos bebes',
        'youtube kids español',
        'corgi pug husky dibujos',
        'video infantil 3 minutos',
        'cuentos de animalitos',
        'estimulacion temprana',
        'animalitos de colores',
        'baile infantil',
        'videos seguros para niños',
        'mascotas animadas',
        'wobble pets niños',
      ],
      hashtags: ['#YouTubeKids', '#Animalitos', '#VideosInfantiles', '#AprenderColores', '#Niños'],
      thumbnailHooks: [
        {
          headline:
            config.overlayMode === 'counting'
              ? `¡CUENTA ${count}!`
              : `¡${count} ${noun.upper} 3D!`,
          badge: config.durationSec >= 120 ? `${Math.round(config.durationSec / 60)} MIN` : '¡NUEVO!',
          accentColor: '#f0527f',
          tip: 'Número grande y directo para captar la atención en móviles.',
        },
        {
          headline: `¡TODOS LOS ${count}!`,
          badge: 'COLORES',
          accentColor: '#f59a2b',
          tip: 'Combina muy bien con el diseño Trío Destacado.',
        },
        {
          headline: '¡BAILE EN 3D!',
          badge: 'INFANTIL',
          accentColor: '#10b981',
          tip: 'Transmite ritmo alegre y seguro para padres.',
        },
      ],
      engagementTips: [
        `Usa el modo "Contar 1–12" o "Colores" para aumentar el interés educativo de los padres.`,
        `Mantén la miniatura con 2 a 4 palabras grandes y el número ${count} bien visible.`,
        `Agrupa videos de ${durLabel} en listas de reproducción infantiles para subir la retención.`,
        `Usa el nombre de los personajes (${catNames.slice(0, 3).join(', ')}) para crear episodios continuos.`,
      ],
    };
  }

  // Default: pt-BR
  const modeLabel =
    config.overlayMode === 'counting'
      ? `Aprenda a Contar de 1 até ${count}`
      : config.overlayMode === 'colors'
        ? 'Aprenda as Cores Brincando'
        : isCalm
          ? 'Animação Calma para Crianças'
          : `Dança Divertida dos ${noun.plural}`;

  const titles = [
    {
      text: `${count} ${noun.plural} de Papel em 3D! ${modeLabel} (${durLabel})`,
      angle: 'Educativo + Giro 3D',
      reason: 'Une o número exato de bichinhos, o diferencial 3D e busca educativa dos pais.',
    },
    {
      text: `Conheça ${catNames.slice(0, 3).join(', ')} e Toda a Turma de ${count} ${noun.plural}!`,
      angle: 'Apego aos Personagens',
      reason: 'Crianças pequenas adoram reconhecer os nomes dos bichinhos e pedir replay.',
    },
    {
      text: `${count} ${noun.plural} Fofos no ${scenarioLabel} · Música Infantil (${durLabel})`,
      angle: 'Retenção Musical',
      reason: 'Destaca o cenário temático, a trilha infantil e a duração ideal para atenção.',
    },
  ];

  const description = `Bem-vindos ao canal! Neste vídeo seguro e colorido para crianças, ${count} ${noun.lower} de papel (${catNames.join(', ')}) aparecem girando em 3D um por um até completar toda a cena no cenário ${scenarioLabel}.\n\nPerfeito para ${channelFocus.toLowerCase()}, explorando as cores ${uniqueColors.slice(0, 5).join(', ')} em um ritmo ${isCalm ? 'calmo e gostoso de acompanhar' : 'alegre e musical'} com ${durLabel} de duração.\n\nCapítulos do vídeo:\n${ch1} Abertura e Primeiro Bichinho em 3D\n${ch2} Chegada da Turma até ${count} ${noun.plural}\n${ch3} Dança Final com Todos Juntos (${animLabel})\n\nCurta o vídeo e inscreva-se para acompanhar novos episódios toda semana!`;

  const tags = [
    'youtube kids brasil',
    `${count} ${noun.lower}`,
    `${noun.lower} animados infantil`,
    'desenho de cachorrinhos e gatinhos',
    'aprender cores infantil',
    'contar até 12',
    'bichinhos de papel 3d',
    'vídeo calmo para crianças',
    `música infantil ${noun.lower}`,
    'animação para bebês',
    'corgi pug husky desenho infantil',
    'desenho educativo infantil',
    'wobble pets brasil',
    'cachorrinho miau infantil',
    `cenário ${scenarioLabel.toLowerCase()}`,
    'vídeo infantil seguro',
    'cores e números crianças',
    `turma dos ${noun.lower}`,
  ];

  const hashtags = [
    '#YouTubeKids',
    config.animalMode === 'dogs'
      ? '#CachorrinhosFofos'
      : config.animalMode === 'chickens'
        ? '#GalinhasFofas'
        : config.animalMode === 'mice'
          ? '#RatinhosFofos'
          : config.animalMode === 'lions'
            ? '#LeõesFofos'
            : config.animalMode === 'hippos'
              ? '#HipopótamosFofos'
              : config.animalMode === 'peacocks'
                ? '#PavõesFofos'
                : config.animalMode === 'bees'
                  ? '#AbelhasFofas'
                  : config.animalMode === 'chameleons'
                    ? '#CamaleõesFofos'
                    : config.animalMode === 'giraffes'
                      ? '#GirafasFofas'
                      : config.animalMode === 'manedWolves'
                        ? '#LobosGuaráFofos'
                        : config.animalMode === 'butterflies'
                          ? '#BorboletasFofas'
                          : '#BichinhosFofos',
    '#DesenhoInfantil',
    '#AprendaAsCores',
    '#EducaçãoInfantil',
  ];

  const thumbnailHooks = [
    {
      headline:
        config.overlayMode === 'counting'
          ? `CONTE ${count} ${noun.upper}!`
          : config.overlayMode === 'colors'
            ? `CORES COM ${count}!`
            : `${count} ${noun.upper} FOFOS!`,
      badge: config.durationSec >= 120 ? `${Math.round(config.durationSec / 60)} MIN` : 'NOVO 3D!',
      accentColor: '#f0527f',
      tip: 'Número em destaque aumenta o clique de pais buscando vídeos educativos.',
    },
    {
      headline: `TURMA DOS ${count}!`,
      badge: 'EM 3D!',
      accentColor: '#f59a2b',
      tip: 'Excelente com a composição Trio Destaque ou Turma Toda.',
    },
    {
      headline: 'QUAL VEM AGORA?',
      badge: 'MISTÉRIO',
      accentColor: '#7c3aed',
      tip: 'Use com o layout Desafio Mistério e seta de curiosidade.',
    },
  ];

  const engagementTips = [
    `Mostre exatamente o número ${count} na thumbnail para alinhar expectativa e manter alta retenção nos primeiros 30 segundos.`,
    `Vídeos com ritmo ${isCalm ? 'suave/devagar' : 'alegre'} e ${durLabel} funcionam muito bem em playlists infantis no modo reprodução contínua.`,
    `Alterne episódios com rótulo "Contar 1–12" e "Cores" mantendo os mesmos nomes (${catNames.slice(0, 3).join(', ')}) para criar fidelidade.`,
    `Exporte em 1920×1080 MP4 e suba com a thumbnail PNG em alto contraste para destacar seu vídeo na tela inicial do YouTube Kids.`,
  ];

  return {
    titles,
    description,
    tags,
    hashtags,
    thumbnailHooks,
    engagementTips,
  };
}
