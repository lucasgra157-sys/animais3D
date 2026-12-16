import {
  Check,
  Copy,
  Download,
  RefreshCw,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { renderThumbnailFrame } from '../engine/canvasRenderer';
import { ANIMATION_FORMATS, SCENARIOS } from '../engine/catGenerator';
import { buildInstantKidsSeo } from '../engine/seoGenerator';
import {
  SeoResult,
  ThumbnailConfig,
  ThumbnailLayout,
  VideoConfig,
} from '../types/studio';

interface SeoThumbnailStudioProps {
  videoConfig: VideoConfig;
  thumbConfig: ThumbnailConfig;
  onChangeThumb: (next: ThumbnailConfig) => void;
  onApplyVideoTitle: (title: string) => void;
}

const LAYOUT_OPTIONS: Array<{ id: ThumbnailLayout; label: string }> = [
  { id: 'trioHero', label: 'Trio Destaque' },
  { id: 'giantCat', label: 'Gato Gigante' },
  { id: 'mysteryChallenge', label: 'Desafio Mistério' },
  { id: 'fullParade', label: 'Turma Toda' },
];

export function SeoThumbnailStudio({
  videoConfig,
  thumbConfig,
  onChangeThumb,
  onApplyVideoTitle,
}: SeoThumbnailStudioProps) {
  const thumbCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [targetLanguage, setTargetLanguage] = useState<'pt-BR' | 'en' | 'es'>('pt-BR');
  const [channelFocus, setChannelFocus] = useState(
    'Vídeos musicais e educativos para crianças pequenas aprenderem cores e números'
  );
  const [seoLoading, setSeoLoading] = useState(false);
  const [seoError, setSeoError] = useState<string | null>(null);
  const [aiSeoOverride, setAiSeoOverride] = useState<SeoResult | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const instantSeo = useMemo(
    () => buildInstantKidsSeo(videoConfig, targetLanguage, channelFocus),
    [videoConfig, targetLanguage, channelFocus]
  );

  // Reset AI override when core video configuration or language changes so SEO stays in sync
  useEffect(() => {
    setAiSeoOverride(null);
  }, [
    videoConfig.catCount,
    videoConfig.animalMode,
    videoConfig.scenario,
    videoConfig.overlayMode,
    videoConfig.durationSec,
    videoConfig.animationFormat,
    videoConfig.animSpeed,
    targetLanguage,
  ]);

  const seoResult = aiSeoOverride ?? instantSeo;

  // Render live 1280x720 thumbnail canvas whenever config changes
  useEffect(() => {
    const canvas = thumbCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      renderThumbnailFrame(ctx, thumbConfig, videoConfig, 1280, 720);
    };

    draw();
    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(draw);
    }
  }, [thumbConfig, videoConfig]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // Fallback ignored
    }
  };

  const handleAutoOptimizeThumb = () => {
    const count = videoConfig.catCount;
    const nounUpper =
      videoConfig.animalMode === 'dogs'
        ? 'CACHORRINHOS'
        : videoConfig.animalMode === 'mixed'
          ? 'BICHINHOS'
          : 'GATINHOS';
    const headlineByMode =
      videoConfig.overlayMode === 'counting'
        ? `CONTE ${count} ${nounUpper}!`
        : videoConfig.overlayMode === 'colors'
          ? `CORES COM ${count}!`
          : `${count} ${nounUpper} FOFOS!`;

    const badgeByMode =
      videoConfig.overlayMode === 'counting'
        ? `1 ATÉ ${count}`
        : videoConfig.overlayMode === 'colors'
          ? 'APRENDA CORES'
          : 'NOVO VÍDEO!';

    onChangeThumb({
      ...thumbConfig,
      layout: count === 1 ? 'giantCat' : count >= 5 ? 'trioHero' : 'fullParade',
      headline: headlineByMode,
      badge: badgeByMode,
      accentColor: '#f0527f',
      textColor: '#ffffff',
      showSunburst: true,
      showSparkles: true,
      showArrow: thumbConfig.layout === 'mysteryChallenge',
      heroCatIndex: Math.floor(Math.random() * Math.max(1, videoConfig.catCount)),
    });
  };

  const handleDownloadThumbnail = () => {
    const offscreen = document.createElement('canvas');
    offscreen.width = 1280;
    offscreen.height = 720;
    const ctx = offscreen.getContext('2d');
    if (!ctx) return;

    renderThumbnailFrame(ctx, thumbConfig, videoConfig, 1280, 720);
    offscreen.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `thumbnail-wobble-cats-1280x720.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, 'image/png');
  };

  const handleGenerateSeo = async () => {
    setSeoLoading(true);
    setSeoError(null);
    try {
      const activeCats = videoConfig.cats.slice(0, videoConfig.catCount);
      const scenarioMeta = SCENARIOS.find((s) => s.id === videoConfig.scenario);
      const animMeta = ANIMATION_FORMATS.find((a) => a.id === videoConfig.animationFormat);

      const res = await fetch('/api/seo/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          catCount: videoConfig.catCount,
          animalMode: videoConfig.animalMode,
          catNames: activeCats.map((c) => c.name),
          catColors: Array.from(new Set(activeCats.map((c) => c.colorLabel))),
          scenarioLabel: scenarioMeta?.label ?? videoConfig.scenario,
          animationLabel: animMeta?.label ?? videoConfig.animationFormat,
          overlayMode: videoConfig.overlayMode,
          durationSec: videoConfig.durationSec,
          targetLanguage,
          channelFocus,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Falha ao gerar variações de SEO com IA.');
      }
      setAiSeoOverride(data as SeoResult);

      if (data.thumbnailHooks?.[0]) {
        const topHook = data.thumbnailHooks[0];
        onChangeThumb({
          ...thumbConfig,
          headline: topHook.headline,
          badge: topHook.badge,
          accentColor: topHook.accentColor || '#f0527f',
        });
      }
    } catch (err) {
      setSeoError(err instanceof Error ? err.message : 'Erro ao conectar ao gerador de SEO.');
    } finally {
      setSeoLoading(false);
    }
  };

  const activeCats = videoConfig.cats.slice(0, videoConfig.catCount);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* LEFT COLUMN: 1280x720 THUMBNAIL CREATOR */}
      <section className="lg:col-span-6 bg-white border border-[#e5ded8] rounded-2xl p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#2f2530]">Criador de Thumbnail (1280×720)</h2>
            <p className="text-sm text-[#736476]">
              Capa infantil de alto contraste pronta para subir no YouTube Studio
            </p>
          </div>
          <button
            type="button"
            onClick={handleAutoOptimizeThumb}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#fff4e5] border border-[#fde2b8] text-[#b45309] text-xs font-bold hover:bg-[#ffecd1] transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>Auto-Otimizar</span>
          </button>
        </div>

        {/* Live 16:9 Thumbnail Canvas */}
        <div className="w-full aspect-video rounded-xl overflow-hidden border border-[#dfd6cf] bg-[#fff3f0] shadow-sm">
          <canvas
            ref={thumbCanvasRef}
            width={1280}
            height={720}
            className="w-full h-full block"
            aria-label="Pré-visualização da thumbnail 1280x720"
          />
        </div>

        {/* Layout Selector */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold text-[#5e4f61]">Composição da Thumbnail</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {LAYOUT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onChangeThumb({
                    ...thumbConfig,
                    layout: opt.id,
                    showArrow: opt.id === 'mysteryChallenge' ? true : thumbConfig.showArrow,
                  })
                }
                className={`px-3 py-2 rounded-lg text-xs font-bold border transition cursor-pointer whitespace-nowrap truncate ${
                  thumbConfig.layout === opt.id
                    ? 'bg-[#f0527f] border-[#f0527f] text-white'
                    : 'bg-white border-[#dfd6cf] text-[#4a3e4d] hover:bg-[#faf6f3]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Text & Colors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5 text-xs font-bold text-[#5e4f61]">
            Chamada principal (2–4 palavras)
            <input
              type="text"
              value={thumbConfig.headline}
              maxLength={32}
              onChange={(e) => onChangeThumb({ ...thumbConfig, headline: e.target.value })}
              placeholder="Ex: 6 GATINHOS FOFOS!"
              className="h-10 px-3 rounded-lg border border-[#dfd6cf] bg-white text-sm font-bold text-[#2f2530] focus:outline-none focus:border-[#f0527f]"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-bold text-[#5e4f61]">
            Etiqueta de canto
            <input
              type="text"
              value={thumbConfig.badge}
              maxLength={18}
              onChange={(e) => onChangeThumb({ ...thumbConfig, badge: e.target.value })}
              placeholder="Ex: NOVO!"
              className="h-10 px-3 rounded-lg border border-[#dfd6cf] bg-white text-sm font-bold text-[#2f2530] focus:outline-none focus:border-[#f0527f]"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <label className="flex flex-col gap-1.5 text-xs font-bold text-[#5e4f61]">
            Gatinho principal
            <select
              value={Math.min(thumbConfig.heroCatIndex, Math.max(0, activeCats.length - 1))}
              onChange={(e) =>
                onChangeThumb({ ...thumbConfig, heroCatIndex: Number(e.target.value) })
              }
              className="h-10 px-3 rounded-lg border border-[#dfd6cf] bg-white text-sm font-semibold text-[#2f2530] focus:outline-none focus:border-[#f0527f]"
            >
              {activeCats.map((c, idx) => (
                <option key={c.id} value={idx}>
                  #{idx + 1} · {c.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-bold text-[#5e4f61]">
            Cor da etiqueta
            <input
              type="color"
              value={thumbConfig.accentColor}
              onChange={(e) => onChangeThumb({ ...thumbConfig, accentColor: e.target.value })}
              className="w-full h-10 rounded-lg border border-[#dfd6cf] bg-white p-1 cursor-pointer"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-bold text-[#5e4f61]">
            Cor do título
            <input
              type="color"
              value={thumbConfig.textColor}
              onChange={(e) => onChangeThumb({ ...thumbConfig, textColor: e.target.value })}
              className="w-full h-10 rounded-lg border border-[#dfd6cf] bg-white p-1 cursor-pointer"
            />
          </label>
        </div>

        {/* Title Font Size Control */}
        <label className="flex flex-col gap-1.5 text-xs font-bold text-[#5e4f61]">
          <div className="flex items-center justify-between">
            <span>Tamanho da fonte do título</span>
            <span className="font-mono tabular-nums text-[#f0527f]">
              {Math.round((thumbConfig.headlineScale ?? 1) * 100)}%
            </span>
          </div>
          <input
            type="range"
            min={0.7}
            max={1.25}
            step={0.05}
            value={thumbConfig.headlineScale ?? 1}
            onChange={(e) =>
              onChangeThumb({ ...thumbConfig, headlineScale: Number(e.target.value) })
            }
            className="w-full studio-range cursor-pointer"
            aria-label="Tamanho da fonte do título da thumbnail"
          />
        </label>

        {/* Visual Boosters */}
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <label className="inline-flex items-center gap-2 text-xs font-bold text-[#4a3e4d] cursor-pointer">
            <input
              type="checkbox"
              checked={thumbConfig.showSunburst}
              onChange={(e) => onChangeThumb({ ...thumbConfig, showSunburst: e.target.checked })}
              className="w-4 h-4 accent-[#f0527f] rounded"
            />
            Raios de destaque
          </label>
          <label className="inline-flex items-center gap-2 text-xs font-bold text-[#4a3e4d] cursor-pointer">
            <input
              type="checkbox"
              checked={thumbConfig.showSparkles}
              onChange={(e) => onChangeThumb({ ...thumbConfig, showSparkles: e.target.checked })}
              className="w-4 h-4 accent-[#f0527f] rounded"
            />
            Estrelas brilhantes
          </label>
          <label className="inline-flex items-center gap-2 text-xs font-bold text-[#4a3e4d] cursor-pointer">
            <input
              type="checkbox"
              checked={thumbConfig.showArrow}
              onChange={(e) => onChangeThumb({ ...thumbConfig, showArrow: e.target.checked })}
              className="w-4 h-4 accent-[#f0527f] rounded"
            />
            Seta de curiosidade
          </label>
        </div>

        <button
          type="button"
          onClick={handleDownloadThumbnail}
          className="w-full h-11 rounded-xl bg-[#2f2530] text-white font-bold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#413442] transition cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Baixar Thumbnail PNG (1280×720)</span>
        </button>
      </section>

      {/* RIGHT COLUMN: AUTOMATIC YOUTUBE KIDS SEO ENGINE */}
      <section className="lg:col-span-6 bg-white border border-[#e5ded8] rounded-2xl p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#2f2530]">SEO Automático YouTube Kids</h2>
            <p className="text-sm text-[#736476]">
              Títulos, descrição, tags e ganchos atualizados automaticamente para o vídeo atual
            </p>
          </div>
          <button
            type="button"
            onClick={handleGenerateSeo}
            disabled={seoLoading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#fff1f5] border border-[#f9c6d6] text-[#d93867] text-xs font-bold hover:bg-[#ffe4ed] disabled:opacity-60 transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${seoLoading ? 'animate-spin' : ''}`} />
            <span>{seoLoading ? 'Atualizando IA...' : 'Novas ideias IA'}</span>
          </button>
        </div>

        {/* Language & Channel Focus Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="flex flex-col gap-1.5 text-xs font-bold text-[#5e4f61]">
            Idioma do canal
            <select
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value as 'pt-BR' | 'en' | 'es')}
              className="h-10 px-3 rounded-lg border border-[#dfd6cf] bg-white text-sm font-semibold text-[#2f2530] focus:outline-none focus:border-[#f0527f]"
            >
              <option value="pt-BR">Português (BR)</option>
              <option value="en">English (Global)</option>
              <option value="es">Español (Latam)</option>
            </select>
          </label>

          <label className="sm:col-span-2 flex flex-col gap-1.5 text-xs font-bold text-[#5e4f61]">
            Foco do canal
            <input
              type="text"
              value={channelFocus}
              onChange={(e) => setChannelFocus(e.target.value)}
              placeholder="Ex: Músicas infantis e aprendizado de cores"
              className="h-10 px-3 rounded-lg border border-[#dfd6cf] bg-white text-sm text-[#2f2530] focus:outline-none focus:border-[#f0527f]"
            />
          </label>
        </div>

        {seoError && (
          <div
            role="alert"
            className="rounded-xl border border-[#fecdd3] bg-[#fff1f2] px-4 py-3 text-xs font-semibold text-[#be123c]"
          >
            {seoError}
          </div>
        )}

        <div className="flex flex-col gap-5 pt-1">
            {/* Titles */}
            <div className="flex flex-col gap-2.5">
              <div className="text-xs font-bold text-[#5e4f61]">Títulos recomendados</div>
              {seoResult.titles.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#e5ded8] bg-[#fbf9f7] p-3.5 flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-[#2f2530] leading-snug">{item.text}</p>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.text, `title-${idx}`)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#dfd6cf] bg-white text-xs font-bold text-[#4a3e4d] hover:bg-[#f6f2ef] shrink-0 cursor-pointer"
                    >
                      {copiedKey === `title-${idx}` ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#16a34a]" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#736476]">
                    <span>
                      {item.angle} · {item.reason}
                    </span>
                    <button
                      type="button"
                      onClick={() => onApplyVideoTitle(item.text.slice(0, 42))}
                      className="text-[#f0527f] font-bold hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Usar na abertura do vídeo
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Thumbnail Hooks */}
            <div className="flex flex-col gap-2.5">
              <div className="text-xs font-bold text-[#5e4f61]">
                Ganchos de Thumbnail (1 clique para aplicar)
              </div>
              <div className="grid grid-cols-1 gap-2">
                {seoResult.thumbnailHooks.map((hook, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#e5ded8] bg-[#fbf9f7] px-3.5 py-2.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#2f2530] truncate">
                        {hook.headline}{' '}
                        <span className="text-xs font-semibold text-[#736476]">
                          · {hook.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#736476] truncate">{hook.tip}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeThumb({
                          ...thumbConfig,
                          headline: hook.headline,
                          badge: hook.badge,
                          accentColor: hook.accentColor || '#f0527f',
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2f2530] text-white text-xs font-bold hover:bg-[#413442] shrink-0 cursor-pointer whitespace-nowrap"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Aplicar</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#5e4f61]">Descrição otimizada</span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `${seoResult.description}\n\n${seoResult.hashtags.join(' ')}`,
                      'desc'
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#f0527f] hover:underline cursor-pointer"
                >
                  {copiedKey === 'desc' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#16a34a]" />
                      <span>Descrição copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar descrição + hashtags</span>
                    </>
                  )}
                </button>
              </div>
              <textarea
                readOnly
                rows={5}
                value={`${seoResult.description}\n\n${seoResult.hashtags.join(' ')}`}
                className="w-full rounded-xl border border-[#dfd6cf] bg-[#fbf9f7] p-3 text-xs text-[#3b303e] leading-relaxed focus:outline-none"
              />
            </div>

            {/* Tags */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#5e4f61]">
                  Tags de busca ({seoResult.tags.length})
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(seoResult.tags.join(', '), 'tags')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#f0527f] hover:underline cursor-pointer"
                >
                  {copiedKey === 'tags' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#16a34a]" />
                      <span>Tags copiadas</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar todas (CSV)</span>
                    </>
                  )}
                </button>
              </div>
              <p className="rounded-xl border border-[#e5ded8] bg-[#fbf9f7] p-3 text-xs text-[#4a3e4d] leading-relaxed">
                {seoResult.tags.join(' · ')}
              </p>
            </div>

            {/* Engagement Tips */}
            {seoResult.engagementTips.length > 0 && (
              <div className="flex flex-col gap-1.5 pt-1 border-t border-[#f0eae5]">
                <span className="text-xs font-bold text-[#5e4f61]">
                  Dicas para crescer o alcance no YouTube Kids
                </span>
                <ul className="list-disc pl-5 text-xs text-[#5b4e5e] space-y-1">
                  {seoResult.engagementTips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
      </section>
    </div>
  );
}
