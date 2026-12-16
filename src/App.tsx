import {
  CheckCircle2,
  Dices,
  Download,
  Film,
  Loader2,
  Music,
  Palette,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CatCustomizer } from './components/CatCustomizer';
import { CatMiniCanvas } from './components/CatMiniCanvas';
import { SeoThumbnailStudio } from './components/SeoThumbnailStudio';
import { VideoStage } from './components/VideoStage';
import { renderVideoFrame } from './engine/canvasRenderer';
import {
  ANIMATION_FORMATS,
  createInitialCats,
  createRandomCat,
  generateRandomCats,
  randomizeCatAnimations,
  SCENARIOS,
  SOLO_ANIMATIONS,
  SPECIES_OPTIONS,
} from './engine/catGenerator';
import { exportVideoMp4, ExportProgress } from './engine/mp4Exporter';
import {
  AnimalPackMode,
  AnimSpeed,
  KidsOverlayMode,
  MusicStyle,
  ScenarioId,
  ThumbnailConfig,
  VideoConfig,
  WobbleCatConfig,
} from './types/studio';

type WorkspaceTab = 'studio' | 'scenarios' | 'seo';

const CAT_COUNT_PRESETS = [1, 3, 5, 6, 8, 10, 12];
const DURATION_OPTIONS = [15, 30, 60, 90, 120, 180];

const ANIMAL_MODE_OPTIONS: Array<{ id: AnimalPackMode; label: string }> = [
  { id: 'cats', label: 'Gatinhos' },
  { id: 'dogs', label: 'Cachorrinhos' },
  { id: 'chickens', label: 'Galinhas' },
  { id: 'mice', label: 'Ratinhos' },
  { id: 'lions', label: 'Leões' },
  { id: 'hippos', label: 'Hipopótamos' },
  { id: 'peacocks', label: 'Pavões' },
  { id: 'bees', label: 'Abelhas' },
  { id: 'chameleons', label: 'Camaleões' },
  { id: 'giraffes', label: 'Girafas' },
  { id: 'manedWolves', label: 'Lobos-Guará' },
  { id: 'butterflies', label: 'Borboletas' },
  { id: 'mixed', label: 'Misturado' },
];

const COOP_PREVIEW_CATS = createInitialCats(6, 'chickens');
const JUNGLE_PREVIEW_CATS = createInitialCats(3, 'lions');
const HIPPO_PREVIEW_CATS = createInitialCats(3, 'hippos');
const BEE_PREVIEW_CATS = createInitialCats(6, 'bees');

function formatDurationLabel(sec: number): string {
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  const rem = sec % 60;
  return rem === 0 ? `${m}m` : `${m}m${rem}`;
}

function getAnimalNounLower(mode: AnimalPackMode, count: number): string {
  if (mode === 'dogs') return count === 1 ? 'cachorrinho' : 'cachorrinhos';
  if (mode === 'chickens') return count === 1 ? 'galinha' : 'galinhas';
  if (mode === 'mice') return count === 1 ? 'ratinho' : 'ratinhos';
  if (mode === 'lions') return count === 1 ? 'leão' : 'leões';
  if (mode === 'hippos') return count === 1 ? 'hipopótamo' : 'hipopótamos';
  if (mode === 'peacocks') return count === 1 ? 'pavão' : 'pavões';
  if (mode === 'bees') return count === 1 ? 'abelha' : 'abelhas';
  if (mode === 'chameleons') return count === 1 ? 'camaleão' : 'camaleões';
  if (mode === 'giraffes') return count === 1 ? 'girafa' : 'girafas';
  if (mode === 'manedWolves') return count === 1 ? 'lobo-guará' : 'lobos-guará';
  if (mode === 'butterflies') return count === 1 ? 'borboleta' : 'borboletas';
  if (mode === 'mixed') return count === 1 ? 'bichinho' : 'bichinhos';
  return count === 1 ? 'gatinho' : 'gatinhos';
}

const ANIM_SPEED_OPTIONS: Array<{ id: AnimSpeed; label: string; factor: string }> = [
  { id: 'slow', label: 'Bem Devagar', factor: '0.45×' },
  { id: 'gentle', label: 'Suave', factor: '0.7×' },
  { id: 'normal', label: 'Normal', factor: '1.0×' },
];

const OVERLAY_OPTIONS: Array<{ id: KidsOverlayMode; label: string }> = [
  { id: 'none', label: 'Limpo' },
  { id: 'names', label: 'Nomes' },
  { id: 'counting', label: 'Contar 1–12' },
  { id: 'colors', label: 'Cores' },
];

const MUSIC_OPTIONS: Array<{ id: MusicStyle; label: string }> = [
  { id: 'playful', label: 'Alegre' },
  { id: 'party', label: 'Festa' },
  { id: 'lullaby', label: 'Ninar' },
  { id: 'none', label: 'Sem Som' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('studio');

  const [videoConfig, setVideoConfig] = useState<VideoConfig>(() => ({
    cats: createInitialCats(12, 'cats'),
    catCount: 12,
    animalMode: 'cats',
    animationFormat: 'randomMix',
    animSpeed: 'gentle',
    enable3DIntro: true,
    introHeroIndex: 0,
    scenario: 'craftTable',
    durationSec: 60,
    overlayMode: 'names',
    showTitleCard: true,
    videoTitleText: 'A Turma dos 12 Gatinhos!',
    musicStyle: 'playful',
  }));

  const [selectedCatIndex, setSelectedCatIndex] = useState<number | null>(null);

  const [thumbConfig, setThumbConfig] = useState<ThumbnailConfig>({
    layout: 'trioHero',
    headline: '12 GATINHOS FOFOS!',
    badge: 'NOVO VÍDEO',
    accentColor: '#f0527f',
    textColor: '#ffffff',
    showSunburst: true,
    showArrow: false,
    showSparkles: true,
    heroCatIndex: 0,
    headlineScale: 1,
  });

  // Export state
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [exportProgress, setExportProgress] = useState<ExportProgress | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [exportedUrl, setExportedUrl] = useState<string | null>(null);
  const exportAbortRef = useRef<AbortController | null>(null);

  const handleCatCountChange = (nextCount: number) => {
    const clamped = Math.max(1, Math.min(12, nextCount));
    setVideoConfig((prev) => {
      let nextCats = prev.cats;
      if (nextCats.length < clamped) {
        const used = new Set(nextCats.map((c) => c.name));
        const extra = Array.from({ length: clamped - nextCats.length }, (_, idx) =>
          createRandomCat(nextCats.length + idx, used, prev.animalMode)
        );
        nextCats = [...nextCats, ...extra];
      }
      return {
        ...prev,
        catCount: clamped,
        cats: nextCats,
      };
    });
    if (selectedCatIndex !== null && selectedCatIndex >= clamped) {
      setSelectedCatIndex(null);
    }
  };

  const handleAnimalModeChange = (nextMode: AnimalPackMode) => {
    setSelectedCatIndex(null);
    setVideoConfig((prev) => {
      const noun =
        nextMode === 'dogs'
          ? 'Cachorrinhos'
          : nextMode === 'chickens'
            ? 'Galinhas'
            : nextMode === 'mice'
              ? 'Ratinhos'
              : nextMode === 'lions'
                ? 'Leões'
                : nextMode === 'hippos'
                  ? 'Hipopótamos'
                  : nextMode === 'peacocks'
                    ? 'Pavões'
                    : nextMode === 'bees'
                      ? 'Abelhas'
                      : nextMode === 'chameleons'
                        ? 'Camaleões'
                        : nextMode === 'giraffes'
                          ? 'Girafas'
                          : nextMode === 'manedWolves'
                            ? 'Lobos-Guará'
                            : nextMode === 'butterflies'
                              ? 'Borboletas'
                              : nextMode === 'mixed'
                                ? 'Bichinhos'
                                : 'Gatinhos';
      const isFeminine =
        nextMode === 'chickens' ||
        nextMode === 'bees' ||
        nextMode === 'giraffes' ||
        nextMode === 'butterflies';
      const titlePrefix = isFeminine ? 'A Turma das ' : 'A Turma dos ';
      const isDefaultTitle =
        prev.videoTitleText.startsWith('A Turma dos ') ||
        prev.videoTitleText.startsWith('A Turma das ') ||
        prev.videoTitleText.trim() === '';
      return {
        ...prev,
        animalMode: nextMode,
        cats: createInitialCats(Math.max(12, prev.catCount), nextMode),
        videoTitleText: isDefaultTitle
          ? `${titlePrefix}${prev.catCount} ${noun}!`
          : prev.videoTitleText,
      };
    });
    setThumbConfig((prev) => {
      if (prev.headline.endsWith('FOFOS!') || prev.headline.endsWith('FOFAS!')) {
        const nounUpper =
          nextMode === 'dogs'
            ? 'CACHORRINHOS'
            : nextMode === 'chickens'
              ? 'GALINHAS'
              : nextMode === 'mice'
                ? 'RATINHOS'
                : nextMode === 'lions'
                  ? 'LEÕES'
                  : nextMode === 'hippos'
                    ? 'HIPOPÓTAMOS'
                    : nextMode === 'peacocks'
                      ? 'PAVÕES'
                      : nextMode === 'bees'
                        ? 'ABELHAS'
                        : nextMode === 'chameleons'
                          ? 'CAMALEÕES'
                          : nextMode === 'giraffes'
                            ? 'GIRAFAS'
                            : nextMode === 'manedWolves'
                              ? 'LOBOS-GUARÁ'
                              : nextMode === 'butterflies'
                                ? 'BORBOLETAS'
                                : nextMode === 'mixed'
                                  ? 'BICHINHOS'
                                  : 'GATINHOS';
        const suffix =
          nextMode === 'chickens' ||
          nextMode === 'bees' ||
          nextMode === 'giraffes' ||
          nextMode === 'butterflies'
            ? 'FOFAS!'
            : 'FOFOS!';
        return { ...prev, headline: `${videoConfig.catCount} ${nounUpper} ${suffix}` };
      }
      return prev;
    });
  };

  const handleRandomizeAllCats = () => {
    setVideoConfig((prev) => ({
      ...prev,
      cats: generateRandomCats(Math.max(12, prev.catCount), prev.animalMode),
    }));
  };

  const handleRandomizeAnimations = () => {
    setVideoConfig((prev) => ({
      ...prev,
      animationFormat: 'randomMix',
      cats: randomizeCatAnimations(prev.cats),
    }));
  };

  const handleUpdateCat = (idx: number, updated: WobbleCatConfig) => {
    setVideoConfig((prev) => {
      const next = [...prev.cats];
      next[idx] = updated;
      return { ...prev, cats: next };
    });
  };

  const handleStartExport = async () => {
    if (exportedUrl) {
      URL.revokeObjectURL(exportedUrl);
      setExportedUrl(null);
    }
    exportAbortRef.current?.abort();
    const abortController = new AbortController();
    exportAbortRef.current = abortController;

    const exportFps = videoConfig.durationSec >= 60 ? 24 : 30;

    setExportError(null);
    setExportProgress({
      phase: 'audio',
      currentFrame: 0,
      totalFrames: videoConfig.durationSec * exportFps,
      percent: 2,
      message: 'Preparando estúdio 1920×1080...',
    });
    setExportModalOpen(true);

    try {
      const mp4Blob = await exportVideoMp4(
        videoConfig,
        (p) => {
          setExportProgress(p);
        },
        abortController.signal
      );
      const url = URL.createObjectURL(mp4Blob);
      setExportedUrl(url);

      const a = document.createElement('a');
      a.href = url;
      a.download = `wobble-cats-${videoConfig.catCount}-gatinhos-${videoConfig.durationSec}s-1920x1080.mp4`;
      a.click();
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setExportModalOpen(false);
        setExportProgress(null);
        return;
      }
      setExportError(
        err instanceof Error ? err.message : 'Não foi possível exportar o vídeo MP4.'
      );
    } finally {
      if (exportAbortRef.current === abortController) {
        exportAbortRef.current = null;
      }
    }
  };

  const handleCancelExport = () => {
    exportAbortRef.current?.abort();
    setExportModalOpen(false);
    setExportProgress(null);
    setExportError(null);
  };

  const visibleCats = videoConfig.cats.slice(0, videoConfig.catCount);
  const currentScenarioMeta = SCENARIOS.find((s) => s.id === videoConfig.scenario);
  const currentAnimMeta = ANIMATION_FORMATS.find((a) => a.id === videoConfig.animationFormat);
  const currentSpeedMeta = ANIM_SPEED_OPTIONS.find((s) => s.id === videoConfig.animSpeed);

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f7] text-[#2f2530]">
      {/* 3-ZONE TOP BAR CONTRACT */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#e8e2dd]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#studio"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('studio');
            }}
            className="font-display text-2xl font-bold tracking-tight whitespace-nowrap shrink-0"
          >
            <span className="text-[#f0527f]">Wobble</span>{' '}
            <span className="text-[#f59a2b]">Kids</span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav className="flex items-center gap-6 text-sm font-bold text-[#6e5e71] overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('studio')}
              className={`py-1.5 border-b-2 transition cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'studio'
                  ? 'border-[#f0527f] text-[#2f2530]'
                  : 'border-transparent hover:text-[#2f2530]'
              }`}
            >
              Estúdio de Vídeo
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('scenarios')}
              className={`py-1.5 border-b-2 transition cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'scenarios'
                  ? 'border-[#f0527f] text-[#2f2530]'
                  : 'border-transparent hover:text-[#2f2530]'
              }`}
            >
              Cenários Temáticos
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('seo')}
              className={`py-1.5 border-b-2 transition cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'seo'
                  ? 'border-[#f0527f] text-[#2f2530]'
                  : 'border-transparent hover:text-[#2f2530]'
              }`}
            >
              SEO & Thumbnail
            </button>
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleStartExport}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f0527f] text-white text-sm font-bold hover:brightness-105 transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Exportar MP4 1080p</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN WORKSPACE */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-7 flex flex-col gap-8">
        {/* Summary Intro Strip */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2f2530] tracking-tight">
              {activeTab === 'studio' && 'Estúdio de Bichinhos Animados para YouTube Kids'}
              {activeTab === 'scenarios' && 'Cenários Infantis para seus Vídeos'}
              {activeTab === 'seo' && 'Crescimento do Canal: Thumbnail e SEO Automático'}
            </h1>
            <p className="text-sm text-[#6e5e71]">
              {videoConfig.catCount} {getAnimalNounLower(videoConfig.animalMode, videoConfig.catCount)}{' '}
              · {currentAnimMeta?.label} ({currentSpeedMeta?.label}) · {currentScenarioMeta?.label}{' '}
              · <span className="font-mono tabular-nums">1920×1080 MP4</span> ·{' '}
              <span className="font-mono tabular-nums">
                {formatDurationLabel(videoConfig.durationSec)}
              </span>
            </p>
          </div>

          {activeTab === 'studio' && (
            <button
              type="button"
              onClick={handleRandomizeAllCats}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#dfd6cf] text-sm font-bold text-[#2f2530] hover:bg-[#faf6f3] transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <Dices className="w-4 h-4 text-[#f0527f]" />
              <span>Construir Turma Aleatória</span>
            </button>
          )}
        </div>

        {/* TAB 1: STUDIO */}
        {activeTab === 'studio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: 16:9 STAGE + CAST STRIP */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <VideoStage
                config={videoConfig}
                onSelectCat={(idx) => setSelectedCatIndex(idx)}
              />

              {/* Cast Strip */}
              <section className="bg-white border border-[#e5ded8] rounded-2xl p-5 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-[#2f2530]">
                      Elenco do Vídeo ({videoConfig.catCount}{' '}
                      {getAnimalNounLower(videoConfig.animalMode, videoConfig.catCount)})
                    </h2>
                    <p className="text-xs text-[#736476]">
                      Clique em qualquer bichinho no palco ou abaixo para trocar raça, cores e
                      acessórios
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleRandomizeAnimations}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fff4e5] text-[#b45309] text-xs font-bold hover:bg-[#ffecd1] transition cursor-pointer whitespace-nowrap"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Sortear Animações</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleRandomizeAllCats}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fff1f5] text-[#d93867] text-xs font-bold hover:bg-[#ffe4ed] transition cursor-pointer whitespace-nowrap"
                    >
                      <Dices className="w-3.5 h-3.5" />
                      <span>Sortear Turma</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                  {visibleCats.map((cat, idx) => {
                    const isSelected = selectedCatIndex === idx;
                    const soloLabel =
                      SOLO_ANIMATIONS.find((a) => a.id === cat.soloAnim)?.label ?? cat.soloAnim;
                    const speciesLabel =
                      SPECIES_OPTIONS.find((sp) => sp.id === (cat.species ?? 'cat'))?.label ??
                      'Gatinho';
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() =>
                          setSelectedCatIndex(isSelected ? null : idx)
                        }
                        className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition cursor-pointer ${
                          isSelected
                            ? 'border-[#f0527f] bg-[#fff5f8]'
                            : 'border-[#ece5df] bg-[#fbf9f7] hover:border-[#d6cbc3]'
                        }`}
                      >
                        <CatMiniCanvas cat={cat} size={64} headAngle={idx % 2 === 0 ? 5 : -5} />
                        <span className="text-xs font-bold text-[#2f2530] truncate max-w-full">
                          {cat.name}
                        </span>
                        <span className="text-[11px] text-[#736476] truncate max-w-full">
                          {videoConfig.animationFormat === 'randomMix'
                            ? `${speciesLabel} · ${soloLabel}`
                            : `${speciesLabel} · ${cat.colorLabel}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Inline Cat Customizer */}
              {selectedCatIndex !== null && visibleCats[selectedCatIndex] && (
                <CatCustomizer
                  cat={visibleCats[selectedCatIndex]}
                  index={selectedCatIndex}
                  onChange={(updated) => handleUpdateCat(selectedCatIndex, updated)}
                  onClose={() => setSelectedCatIndex(null)}
                />
              )}
            </div>

            {/* RIGHT: STUDIO CONTROLS */}
            <aside className="lg:col-span-5 bg-white border border-[#e5ded8] rounded-2xl p-6 flex flex-col gap-6">
              {/* 0. Animal Type Selector */}
              <div className="flex flex-col gap-2">
                <span className="text-sm font-bold text-[#2f2530]">Animais da Turma</span>
                <div className="flex flex-wrap gap-1.5">
                  {ANIMAL_MODE_OPTIONS.map((opt) => {
                    const active = videoConfig.animalMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleAnimalModeChange(opt.id)}
                        className={`flex-1 min-w-[92px] py-2 px-2.5 rounded-xl text-xs font-bold border transition cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#f0527f] border-[#f0527f] text-white'
                            : 'bg-white border-[#dfd6cf] text-[#4a3e4d] hover:bg-[#faf6f3]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="border-[#f0eae5]" />

              {/* 1. Number of Pets */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#2f2530] inline-flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-[#f0527f]" />
                    <span>Quantidade no Vídeo</span>
                  </span>
                  <span className="font-mono tabular-nums text-sm font-bold text-[#f0527f]">
                    {videoConfig.catCount} / 12
                  </span>
                </div>

                <input
                  type="range"
                  min={1}
                  max={12}
                  step={1}
                  value={videoConfig.catCount}
                  onChange={(e) => handleCatCountChange(Number(e.target.value))}
                  className="w-full studio-range cursor-pointer"
                  aria-label="Escolher quantidade de bichinhos"
                />

                <div className="flex flex-wrap gap-1.5">
                  {CAT_COUNT_PRESETS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => handleCatCountChange(n)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono tabular-nums border transition cursor-pointer ${
                        videoConfig.catCount === n
                          ? 'bg-[#2f2530] border-[#2f2530] text-white'
                          : 'bg-white border-[#dfd6cf] text-[#4a3e4d] hover:bg-[#faf6f3]'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <hr className="border-[#f0eae5]" />

              {/* 2. 3D Intro Sequence + Animation Formats */}
              <div className="flex flex-col gap-3">
                <div className="rounded-xl border border-[#ece5df] bg-[#fbf9f7] p-3.5 flex flex-col gap-2.5">
                  <label className="inline-flex items-center gap-2 text-xs font-bold text-[#2f2530] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={videoConfig.enable3DIntro}
                      onChange={(e) =>
                        setVideoConfig((prev) => ({ ...prev, enable3DIntro: e.target.checked }))
                      }
                      className="w-4 h-4 accent-[#f0527f] rounded"
                    />
                    <span>Apresentação 3D um por um (todos giram 360° até completar a cena)</span>
                  </label>
                  {videoConfig.enable3DIntro && (
                    <label className="flex items-center justify-between gap-3 text-xs font-semibold text-[#5e4f61]">
                      <span className="whitespace-nowrap">Começar pelo:</span>
                      <select
                        value={Math.min(
                          videoConfig.introHeroIndex,
                          Math.max(0, visibleCats.length - 1)
                        )}
                        onChange={(e) =>
                          setVideoConfig((prev) => ({
                            ...prev,
                            introHeroIndex: Number(e.target.value),
                          }))
                        }
                        className="flex-1 h-9 px-2.5 rounded-lg border border-[#dfd6cf] bg-white text-xs font-bold text-[#2f2530] focus:outline-none focus:border-[#f0527f]"
                      >
                        {visibleCats.map((c, idx) => (
                          <option key={c.id} value={idx}>
                            #{idx + 1} · {c.name} ({c.colorLabel})
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#2f2530] inline-flex items-center gap-2">
                    <Film className="w-4 h-4 text-[#f0527f]" />
                    <span>Formato de Animação</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleRandomizeAnimations}
                    className="text-xs font-bold text-[#f0527f] hover:underline cursor-pointer"
                  >
                    Sortear cada bichinho
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 max-h-[240px] overflow-y-auto pr-1">
                  {ANIMATION_FORMATS.map((anim) => {
                    const active = videoConfig.animationFormat === anim.id;
                    return (
                      <button
                        key={anim.id}
                        type="button"
                        onClick={() =>
                          setVideoConfig((prev) => ({ ...prev, animationFormat: anim.id }))
                        }
                        className={`text-left p-2.5 rounded-xl border transition cursor-pointer flex flex-col gap-0.5 ${
                          active
                            ? 'bg-[#fff3f7] border-[#f0527f]'
                            : 'bg-[#fbf9f7] border-[#e8e2dd] hover:border-[#d4c9c0]'
                        }`}
                      >
                        <span
                          className={`text-xs font-bold ${
                            active ? 'text-[#d93867]' : 'text-[#2f2530]'
                          }`}
                        >
                          {anim.label}
                        </span>
                        <span className="text-[11px] text-[#736476] leading-snug line-clamp-2">
                          {anim.description}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="border-[#f0eae5]" />

              {/* 3. Scenarios Quick Picker */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#2f2530] inline-flex items-center gap-2">
                    <Palette className="w-4 h-4 text-[#f0527f]" />
                    <span>Cenário do Tema</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('scenarios')}
                    className="text-xs font-bold text-[#f0527f] hover:underline cursor-pointer"
                  >
                    Ver todos
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {SCENARIOS.map((sc) => {
                    const active = videoConfig.scenario === sc.id;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() =>
                          setVideoConfig((prev) => ({ ...prev, scenario: sc.id }))
                        }
                        className={`p-2 rounded-xl border text-left transition cursor-pointer flex flex-col gap-1.5 ${
                          active
                            ? 'border-[#f0527f] bg-[#fff5f8]'
                            : 'border-[#e8e2dd] bg-white hover:bg-[#faf6f3]'
                        }`}
                      >
                        <div
                          className="w-full h-7 rounded-lg border border-black/5 overflow-hidden flex flex-col"
                          aria-hidden="true"
                        >
                          <div
                            className="flex-1"
                            style={{
                              background: `linear-gradient(180deg, ${sc.skyTop}, ${sc.skyBottom})`,
                            }}
                          />
                          <div className="h-2.5" style={{ backgroundColor: sc.floorColor }} />
                        </div>
                        <span className="text-xs font-bold text-[#2f2530] truncate">
                          {sc.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="border-[#f0eae5]" />

              {/* 4. Educational Overlays, Music & Duration */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-bold text-[#5e4f61]">
                    Rótulo Educativo na Tela
                  </span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {OVERLAY_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setVideoConfig((prev) => ({ ...prev, overlayMode: opt.id }))
                        }
                        className={`py-2 px-2 rounded-lg text-xs font-bold border transition cursor-pointer whitespace-nowrap truncate ${
                          videoConfig.overlayMode === opt.id
                            ? 'bg-[#2f2530] border-[#2f2530] text-white'
                            : 'bg-white border-[#dfd6cf] text-[#4a3e4d] hover:bg-[#faf6f3]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Duration (up to 3 min) & Animation Speed */}
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#5e4f61]">
                        Duração do Vídeo (até 3 min)
                      </span>
                      <span className="font-mono tabular-nums text-xs font-bold text-[#f0527f]">
                        {formatDurationLabel(videoConfig.durationSec)}
                      </span>
                    </div>
                    <div className="grid grid-cols-6 gap-1.5">
                      {DURATION_OPTIONS.map((sec) => (
                        <button
                          key={sec}
                          type="button"
                          onClick={() =>
                            setVideoConfig((prev) => ({
                              ...prev,
                              durationSec: sec,
                              animSpeed: sec >= 120 && prev.animSpeed === 'normal' ? 'gentle' : prev.animSpeed,
                            }))
                          }
                          className={`py-1.5 px-1 rounded-lg text-xs font-bold font-mono tabular-nums border transition cursor-pointer whitespace-nowrap ${
                            videoConfig.durationSec === sec
                              ? 'bg-[#f0527f] border-[#f0527f] text-white'
                              : 'bg-white border-[#dfd6cf] text-[#4a3e4d] hover:bg-[#faf6f3]'
                          }`}
                        >
                          {formatDurationLabel(sec)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-[#5e4f61]">Ritmo da Animação</span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {ANIM_SPEED_OPTIONS.map((spd) => {
                        const active = videoConfig.animSpeed === spd.id;
                        return (
                          <button
                            key={spd.id}
                            type="button"
                            onClick={() =>
                              setVideoConfig((prev) => ({ ...prev, animSpeed: spd.id }))
                            }
                            className={`py-2 px-2 rounded-lg text-xs font-bold border transition cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5 ${
                              active
                                ? 'bg-[#2f2530] border-[#2f2530] text-white'
                                : 'bg-white border-[#dfd6cf] text-[#4a3e4d] hover:bg-[#faf6f3]'
                            }`}
                          >
                            <span>{spd.label}</span>
                            <span
                              className={`font-mono tabular-nums text-[11px] ${
                                active ? 'text-white/75' : 'text-[#8c7b8f]'
                              }`}
                            >
                              {spd.factor}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">

                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-[#5e4f61] inline-flex items-center gap-1">
                      <Music className="w-3.5 h-3.5 text-[#f0527f]" />
                      <span>Trilha Infantil</span>
                    </span>
                    <div className="grid grid-cols-4 gap-1.5">
                      {MUSIC_OPTIONS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() =>
                            setVideoConfig((prev) => ({ ...prev, musicStyle: m.id }))
                          }
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer whitespace-nowrap ${
                            videoConfig.musicStyle === m.id
                              ? 'bg-[#2f2530] border-[#2f2530] text-white'
                              : 'bg-white border-[#dfd6cf] text-[#4a3e4d] hover:bg-[#faf6f3]'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Title banner control */}
                <div className="flex flex-col gap-2 pt-1">
                  <label className="inline-flex items-center gap-2 text-xs font-bold text-[#4a3e4d] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={videoConfig.showTitleCard}
                      onChange={(e) =>
                        setVideoConfig((prev) => ({ ...prev, showTitleCard: e.target.checked }))
                      }
                      className="w-4 h-4 accent-[#f0527f] rounded"
                    />
                    <span>Mostrar faixa de título na abertura (primeiros 2.8s)</span>
                  </label>
                  {videoConfig.showTitleCard && (
                    <input
                      type="text"
                      value={videoConfig.videoTitleText}
                      maxLength={44}
                      onChange={(e) =>
                        setVideoConfig((prev) => ({ ...prev, videoTitleText: e.target.value }))
                      }
                      placeholder="Ex: A Turma dos Gatinhos!"
                      className="h-10 px-3 rounded-lg border border-[#dfd6cf] bg-white text-sm font-bold text-[#2f2530] focus:outline-none focus:border-[#f0527f]"
                    />
                  )}
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* TAB 2: SCENARIOS GALLERY */}
        {activeTab === 'scenarios' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SCENARIOS.map((sc) => {
              const selected = videoConfig.scenario === sc.id;
              return (
                <ScenarioPreviewCard
                  key={sc.id}
                  scenario={sc.id}
                  label={sc.label}
                  description={sc.description}
                  selected={selected}
                  cats={
                    sc.id === 'chickenCoop' && videoConfig.animalMode !== 'chickens'
                      ? COOP_PREVIEW_CATS
                      : sc.id === 'jungle' && videoConfig.animalMode !== 'lions'
                        ? JUNGLE_PREVIEW_CATS
                        : sc.id === 'hippoLagoon' && videoConfig.animalMode !== 'hippos'
                          ? HIPPO_PREVIEW_CATS
                          : sc.id === 'flowerGarden' &&
                              videoConfig.animalMode !== 'bees' &&
                              videoConfig.animalMode !== 'butterflies'
                            ? BEE_PREVIEW_CATS
                            : visibleCats.slice(
                                0,
                                sc.id === 'petShelter' ||
                                  sc.id === 'chickenCoop' ||
                                  sc.id === 'flowerGarden'
                                  ? 6
                                  : 3
                              )
                  }
                  onSelect={() => {
                    setVideoConfig((prev) => ({ ...prev, scenario: sc.id }));
                    setActiveTab('studio');
                  }}
                />
              );
            })}
          </div>
        )}

        {/* TAB 3: SEO & THUMBNAIL STUDIO */}
        {activeTab === 'seo' && (
          <SeoThumbnailStudio
            videoConfig={videoConfig}
            thumbConfig={thumbConfig}
            onChangeThumb={setThumbConfig}
            onApplyVideoTitle={(title) => {
              setVideoConfig((prev) => ({
                ...prev,
                showTitleCard: true,
                videoTitleText: title,
              }));
              setActiveTab('studio');
            }}
          />
        )}
      </main>

      {/* MP4 1920x1080 EXPORT MODAL */}
      {exportModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="export-modal-title"
        >
          <div className="bg-white border border-[#e5ded8] rounded-2xl max-w-md w-full p-6 flex flex-col gap-5 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="export-modal-title" className="text-xl font-bold text-[#2f2530]">
                  Exportar Vídeo MP4 1920×1080
                </h2>
                <p className="text-xs text-[#736476] mt-0.5">
                  Full HD {videoConfig.durationSec >= 60 ? 24 : 30} fps · {videoConfig.catCount}{' '}
                  {getAnimalNounLower(videoConfig.animalMode, videoConfig.catCount)} ·{' '}
                  {formatDurationLabel(videoConfig.durationSec)}
                </p>
              </div>
              {(!exportProgress || exportProgress.phase === 'done' || exportError) && (
                <button
                  type="button"
                  onClick={() => setExportModalOpen(false)}
                  className="p-1.5 rounded-lg text-[#736476] hover:bg-[#f6f2ef] cursor-pointer"
                  aria-label="Fechar janela de exportação"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {exportError ? (
              <div className="rounded-xl border border-[#fecdd3] bg-[#fff1f2] p-4 text-sm font-semibold text-[#be123c]">
                {exportError}
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs font-bold text-[#4a3e4d]">
                  <span className="inline-flex items-center gap-2">
                    {exportProgress?.phase === 'done' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#16a34a]" />
                    ) : (
                      <Loader2 className="w-4 h-4 text-[#f0527f] animate-spin" />
                    )}
                    <span>{exportProgress?.message ?? 'Iniciando...'}</span>
                  </span>
                  <span className="font-mono tabular-nums text-[#f0527f]">
                    {exportProgress?.percent ?? 0}%
                  </span>
                </div>

                <div className="w-full h-3 rounded-full bg-[#f1ece7] overflow-hidden">
                  <div
                    className="h-full bg-[#f0527f] transition-all duration-150"
                    style={{ width: `${exportProgress?.percent ?? 0}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              {exportedUrl && (
                <>
                  <a
                    href={exportedUrl}
                    download={`wobble-cats-${videoConfig.catCount}-gatinhos-1920x1080.mp4`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2f2530] text-white text-xs font-bold hover:bg-[#413442]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Baixar MP4 Novamente</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setExportModalOpen(false);
                      setActiveTab('seo');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#f0527f] text-white text-xs font-bold hover:brightness-105 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Criar Thumbnail & SEO</span>
                  </button>
                </>
              )}
              {!exportError && exportProgress?.phase !== 'done' && (
                <button
                  type="button"
                  onClick={handleCancelExport}
                  className="px-4 py-2 rounded-xl border border-[#dfd6cf] text-xs font-bold text-[#4a3e4d] hover:bg-[#faf6f3] cursor-pointer"
                >
                  Cancelar Exportação
                </button>
              )}
              {exportError && (
                <button
                  type="button"
                  onClick={() => setExportModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#dfd6cf] text-xs font-bold text-[#4a3e4d] cursor-pointer"
                >
                  Fechar
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// SCENARIO PREVIEW CARD (live canvas mini-render of each kids theme)
// =========================================================================

function ScenarioPreviewCard({
  scenario,
  label,
  description,
  selected,
  cats,
  onSelect,
}: {
  scenario: ScenarioId;
  label: string;
  description: string;
  selected: boolean;
  cats: WobbleCatConfig[];
  onSelect: () => void;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    renderVideoFrame(
      ctx,
      {
        cats,
        catCount: Math.max(1, Math.min(6, cats.length)),
        animalMode: 'mixed',
        animationFormat: 'wobbleParade',
        animSpeed: 'gentle',
        enable3DIntro: false,
        introHeroIndex: 0,
        scenario,
        durationSec: 15,
        overlayMode: 'none',
        showTitleCard: false,
        videoTitleText: '',
        musicStyle: 'playful',
      },
      2.0,
      640,
      360
    );
  }, [scenario, cats]);

  return (
    <div
      className={`bg-white rounded-2xl border overflow-hidden flex flex-col transition ${
        selected ? 'border-[#f0527f] ring-2 ring-[#f0527f]/20' : 'border-[#e5ded8]'
      }`}
    >
      <div className="aspect-video w-full bg-[#fbf9f7] overflow-hidden">
        <canvas ref={ref} width={640} height={360} className="w-full h-full block" />
      </div>
      <div className="p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-bold text-[#2f2530] truncate">{label}</h3>
          <p className="text-xs text-[#736476] line-clamp-2">{description}</p>
        </div>
        <button
          type="button"
          onClick={onSelect}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer whitespace-nowrap transition ${
            selected
              ? 'bg-[#f0527f] text-white'
              : 'bg-[#2f2530] text-white hover:bg-[#413442]'
          }`}
        >
          {selected ? 'Ativo' : 'Usar Cenário'}
        </button>
      </div>
    </div>
  );
}
