import { Pause, Play, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { PreviewAudioController } from '../engine/audioSynth';
import {
  isBeeSpecies,
  isButterflySpecies,
  isChameleonSpecies,
  isChickenSpecies,
  isDogSpecies,
  isGiraffeSpecies,
  isHippoSpecies,
  isLionSpecies,
  isManedWolfSpecies,
  isMouseSpecies,
  isPeacockSpecies,
} from '../engine/catGenerator';
import {
  computeStageLayout,
  PokeImpulse,
  renderVideoFrame,
} from '../engine/canvasRenderer';
import { VideoConfig } from '../types/studio';

interface VideoStageProps {
  config: VideoConfig;
  onSelectCat?: (index: number) => void;
}

function formatTimecode(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function VideoStage({ config, onSelectCat }: VideoStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<PreviewAudioController | null>(null);
  const pokesRef = useRef<Record<string, PokeImpulse>>({});
  const timeRef = useRef<number>(0);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);

  if (!audioRef.current) {
    audioRef.current = new PreviewAudioController();
  }

  // Stop audio on unmount
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.stop();
    };
  }, []);

  // Sync audio playback when play state, music style, or duration changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.setMuted(isMuted);

    if (isPlaying && !isMuted && config.musicStyle !== 'none') {
      void audio.playFrom(config, timeRef.current);
    } else {
      audio.stop();
    }
  }, [isPlaying, isMuted, config.musicStyle, config.durationSec, config.catCount, config.animSpeed, config.animalMode]);

  // Restart to 0s when toggling 3D intro, hero cat, or selecting Maquete Abrigo Pet
  useEffect(() => {
    timeRef.current = 0;
    setCurrentTime(0);
  }, [config.enable3DIntro, config.introHeroIndex, config.scenario]);

  // Animation render loop
  useEffect(() => {
    let rafId = 0;
    let lastNow = performance.now();
    let lastUiUpdate = 0;

    const renderLoop = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;

      if (isPlaying) {
        timeRef.current = (timeRef.current + dt) % config.durationSec;
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          renderVideoFrame(
            ctx,
            config,
            timeRef.current,
            canvas.width,
            canvas.height,
            pokesRef.current
          );
        }
      }

      if (now - lastUiUpdate > 80) {
        setCurrentTime(timeRef.current);
        lastUiUpdate = now;
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(rafId);
  }, [config, isPlaying]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const clickY = ((e.clientY - rect.top) / rect.height) * canvas.height;

    const activeCats = config.cats.slice(0, config.catCount);
    const placements = computeStageLayout(
      activeCats.length,
      canvas.width,
      canvas.height,
      config.scenario
    );

    let bestIdx = -1;
    let bestDist = Infinity;
    placements.forEach((pl, idx) => {
      const cat = activeCats[idx];
      const dx = clickX - pl.cx;
      const bodyDy = clickY - (pl.baseY - 75 * pl.scale);
      const dist =
        isGiraffeSpecies(cat?.species) || isManedWolfSpecies(cat?.species)
          ? Math.min(Math.hypot(dx, bodyDy), Math.hypot(dx, clickY - (pl.baseY - 155 * pl.scale)))
          : Math.hypot(dx, bodyDy);
      if (dist < 130 * pl.scale && dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });

    if (bestIdx >= 0) {
      const cat = activeCats[bestIdx];
      const pl = placements[bestIdx];
      const dir = clickX >= pl.cx ? -1 : 1;
      pokesRef.current[cat.id] = {
        startTime: timeRef.current,
        dir,
        power: 1.15,
      };
      const pokeKind = isButterflySpecies(cat.species)
        ? 'butterfly'
        : isManedWolfSpecies(cat.species)
          ? 'manedWolf'
          : isGiraffeSpecies(cat.species)
            ? 'giraffe'
            : isChameleonSpecies(cat.species)
              ? 'chameleon'
              : isBeeSpecies(cat.species)
                ? 'bee'
                : isPeacockSpecies(cat.species)
                  ? 'peacock'
                  : isHippoSpecies(cat.species)
                    ? 'hippo'
                    : isLionSpecies(cat.species)
                      ? 'lion'
                      : isMouseSpecies(cat.species)
                        ? 'mouse'
                        : isChickenSpecies(cat.species)
                          ? 'chicken'
                          : isDogSpecies(cat.species)
                            ? 'dog'
                            : 'cat';
      audioRef.current?.playPokeMeow(pokeKind);
      onSelectCat?.(bestIdx);
    }
  };

  const handleWobbleAll = () => {
    const activeCats = config.cats.slice(0, config.catCount);
    activeCats.forEach((cat, idx) => {
      pokesRef.current[cat.id] = {
        startTime: timeRef.current + idx * 0.05,
        dir: idx % 2 === 0 ? 1 : -1,
        power: 1.1,
      };
    });
    const bulkKind =
      config.animalMode === 'butterflies'
        ? 'butterfly'
        : config.animalMode === 'manedWolves'
          ? 'manedWolf'
          : config.animalMode === 'giraffes'
            ? 'giraffe'
            : config.animalMode === 'chameleons'
              ? 'chameleon'
              : config.animalMode === 'bees'
                ? 'bee'
                : config.animalMode === 'peacocks'
                  ? 'peacock'
                  : config.animalMode === 'hippos'
                    ? 'hippo'
                    : config.animalMode === 'lions'
                      ? 'lion'
                      : config.animalMode === 'mice'
                        ? 'mouse'
                        : config.animalMode === 'chickens'
                          ? 'chicken'
                          : config.animalMode === 'dogs'
                            ? 'dog'
                            : 'cat';
    audioRef.current?.playPokeMeow(bulkKind);
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    timeRef.current = val;
    setCurrentTime(val);
    if (isPlaying && !isMuted) {
      void audioRef.current?.playFrom(config, val);
    }
  };

  const handleRestart = () => {
    timeRef.current = 0;
    setCurrentTime(0);
    setIsPlaying(true);
    if (!isMuted) {
      void audioRef.current?.playFrom(config, 0);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-[#e5ded8] bg-[#fff3f0] shadow-sm">
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          onClick={handleCanvasClick}
          className="w-full h-full block cursor-pointer"
          aria-label="Pré-visualização do vídeo 16:9 dos gatinhos"
        />
      </div>

      {/* Clean transport control bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#e5ded8] rounded-xl px-4 py-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#f0527f] text-white hover:brightness-105 transition cursor-pointer shrink-0"
            aria-label={isPlaying ? 'Pausar prévia' : 'Reproduzir prévia'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#e5ded8] text-[#4a3e4d] hover:bg-[#faf6f3] transition cursor-pointer shrink-0"
            aria-label="Reiniciar vídeo"
            title="Reiniciar do 00:00"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsMuted((m) => !m)}
            className={`inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border text-sm font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
              isMuted
                ? 'border-[#e5ded8] text-[#6e5e71] bg-white hover:bg-[#faf6f3]'
                : 'border-[#f0527f] text-[#f0527f] bg-[#fff1f5]'
            }`}
            aria-label={isMuted ? 'Ativar som da prévia' : 'Silenciar prévia'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{isMuted ? 'Som Off' : 'Som On'}</span>
          </button>
        </div>

        {/* Scrubber + Timecode */}
        <div className="flex-1 min-w-[180px] flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={config.durationSec}
            step={0.05}
            value={currentTime}
            onChange={handleScrub}
            className="w-full studio-range cursor-pointer"
            aria-label="Linha do tempo do vídeo"
          />
          <span className="font-mono tabular-nums text-xs font-semibold text-[#5b4e5e] whitespace-nowrap shrink-0">
            {formatTimecode(currentTime)} / {formatTimecode(config.durationSec)}
          </span>
        </div>

        <button
          type="button"
          onClick={handleWobbleAll}
          className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg bg-[#fff4e5] text-[#b45309] border border-[#fde2b8] hover:bg-[#ffecd1] text-sm font-bold transition cursor-pointer whitespace-nowrap shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>Balançar Todos</span>
        </button>
      </div>
    </div>
  );
}
