import { Dices, X } from 'lucide-react';
import {
  createRandomCat,
  defaultPaletteForSpecies,
  SOLO_ANIMATIONS,
  SPECIES_OPTIONS,
} from '../engine/catGenerator';
import {
  AnimalSpecies,
  CatAccessory,
  CatPattern,
  CatSoloAnimationId,
  WobbleCatConfig,
} from '../types/studio';
import { CatMiniCanvas } from './CatMiniCanvas';

interface CatCustomizerProps {
  cat: WobbleCatConfig;
  index: number;
  onChange: (updated: WobbleCatConfig) => void;
  onClose: () => void;
}

const ACCESSORY_OPTIONS: Array<{ id: CatAccessory; label: string }> = [
  { id: 'none', label: 'Sem acessório' },
  { id: 'partyHat', label: 'Chapéu de festa' },
  { id: 'glasses', label: 'Óculos de sol' },
  { id: 'bow', label: 'Laço gigante' },
  { id: 'bowtie', label: 'Gravata borboleta' },
  { id: 'crown', label: 'Coroa' },
  { id: 'scarf', label: 'Cachecol de inverno' },
  { id: 'santaHat', label: 'Gorro de Natal' },
  { id: 'beeAntennae', label: 'Anteninhas de abelha' },
  { id: 'wings', label: 'Asinhas' },
  { id: 'starClip', label: 'Estrelinha' },
];

const PATTERN_OPTIONS: Array<{ id: CatPattern; label: string }> = [
  { id: 'tabby', label: 'Listrado' },
  { id: 'calico', label: 'Malhado' },
  { id: 'plain', label: 'Liso' },
];

export function CatCustomizer({ cat, index, onChange, onClose }: CatCustomizerProps) {
  const species = cat.species ?? 'cat';
  const speciesLabel = SPECIES_OPTIONS.find((s) => s.id === species)?.label ?? 'Gatinho';

  const handleReroll = () => {
    const fresh = createRandomCat(index, new Set(), species);
    onChange({ ...fresh, id: cat.id, isGolden: cat.isGolden, isBaby: cat.isBaby });
  };

  const handleSpeciesChange = (nextSpecies: AnimalSpecies) => {
    const sw = defaultPaletteForSpecies(nextSpecies);
    onChange({
      ...cat,
      species: nextSpecies,
      c1: sw.c1,
      c2: sw.c2,
      tail: sw.tail,
      colorLabel: sw.label,
      pattern:
        nextSpecies === 'dalmatian'
          ? 'calico'
          : nextSpecies === 'cat' ||
              nextSpecies === 'chicken' ||
              nextSpecies === 'mouse' ||
              nextSpecies === 'chameleon' ||
              nextSpecies === 'butterfly'
            ? cat.pattern
            : 'plain',
    });
  };

  return (
    <div className="bg-white border border-[#e5ded8] rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#f0eae5]">
        <div className="flex items-center gap-3">
          <div className="bg-[#fff3f0] rounded-xl p-1.5 border border-[#f5dfd9]">
            <CatMiniCanvas cat={cat} size={58} headAngle={6} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#2f2530]">
              {speciesLabel} #{index + 1} · {cat.name}
            </h3>
            <p className="text-xs text-[#736476]">
              Troque o animal, cores, acessório, edição dourada ou versão bebê
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReroll}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#fff1f5] text-[#d93867] text-xs font-bold hover:bg-[#ffe4ed] transition cursor-pointer whitespace-nowrap"
          >
            <Dices className="w-3.5 h-3.5" />
            <span>Sortear Este</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#736476] hover:bg-[#f6f2ef] transition cursor-pointer"
            aria-label="Fechar editor do bichinho"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Special Collectible Toggles */}
      <div className="pt-3 pb-1 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onChange({ ...cat, isGolden: !cat.isGolden })}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer whitespace-nowrap ${
            cat.isGolden
              ? 'bg-[#f59e0b] border-[#d97706] text-white'
              : 'bg-white border-[#dfd6cf] text-[#5e4f61] hover:bg-[#fffbeb]'
          }`}
        >
          ★ Dourado Especial {cat.isGolden ? '(Ativo)' : ''}
        </button>
        <button
          type="button"
          onClick={() => onChange({ ...cat, isBaby: !cat.isBaby })}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer whitespace-nowrap ${
            cat.isBaby
              ? 'bg-[#ec4899] border-[#db2777] text-white'
              : 'bg-white border-[#dfd6cf] text-[#5e4f61] hover:bg-[#fff1f5]'
          }`}
        >
          Versão Bebê (menorzinho) {cat.isBaby ? '(Ativo)' : ''}
        </button>
      </div>

      {/* Species / Breed Switcher (Brasileiros primeiro) */}
      <div className="pt-3 pb-1 flex flex-col gap-2">
        <span className="text-xs font-bold text-[#5e4f61]">
          Animal / Raça (Fauna Brasileira primeiro)
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 max-h-[180px] overflow-y-auto pr-1">
          {SPECIES_OPTIONS.map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => handleSpeciesChange(sp.id)}
              className={`px-2.5 py-2 rounded-lg text-xs font-bold border transition cursor-pointer whitespace-nowrap truncate ${
                species === sp.id
                  ? 'bg-[#2f2530] border-[#2f2530] text-white'
                  : 'bg-white border-[#dfd6cf] text-[#4a3e4d] hover:bg-[#faf6f3]'
              }`}
            >
              {sp.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 text-xs font-bold text-[#5e4f61]">
            Nome do bichinho
            <input
              type="text"
              value={cat.name}
              maxLength={18}
              onChange={(e) => onChange({ ...cat, name: e.target.value })}
              className="h-10 px-3 rounded-lg border border-[#dfd6cf] bg-white text-sm font-semibold text-[#2f2530] focus:outline-none focus:border-[#f0527f]"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-bold text-[#5e4f61]">
            Etiqueta de cor (Modo Cores)
            <input
              type="text"
              value={cat.colorLabel}
              maxLength={16}
              onChange={(e) => onChange({ ...cat, colorLabel: e.target.value })}
              className="h-10 px-3 rounded-lg border border-[#dfd6cf] bg-white text-sm font-semibold text-[#2f2530] focus:outline-none focus:border-[#f0527f]"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-bold text-[#5e4f61]">
            Animação individual (Modo Aleatório)
            <select
              value={cat.soloAnim}
              onChange={(e) =>
                onChange({ ...cat, soloAnim: e.target.value as CatSoloAnimationId })
              }
              className="h-10 px-3 rounded-lg border border-[#dfd6cf] bg-white text-sm font-semibold text-[#2f2530] focus:outline-none focus:border-[#f0527f]"
            >
              {SOLO_ANIMATIONS.map((anim) => (
                <option key={anim.id} value={anim.id}>
                  {anim.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-col gap-3">
          {(species === 'cat' ||
            species === 'chicken' ||
            species === 'mouse' ||
            species === 'chameleon' ||
            species === 'butterfly') && (
            <>
              <div className="text-xs font-bold text-[#5e4f61]">
                {species === 'chicken'
                  ? 'Penas da galinha'
                  : species === 'mouse'
                    ? 'Pelagem do ratinho'
                    : species === 'chameleon'
                      ? 'Padrão do camaleão'
                      : species === 'butterfly'
                        ? 'Asas da borboleta'
                        : 'Pelagem do gatinho'}
              </div>
              <div className="flex flex-wrap gap-2">
                {PATTERN_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ ...cat, pattern: opt.id })}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition cursor-pointer whitespace-nowrap ${
                      cat.pattern === opt.id
                        ? 'bg-[#f0527f] border-[#f0527f] text-white'
                        : 'bg-white border-[#dfd6cf] text-[#4a3e4d] hover:bg-[#faf6f3]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="text-xs font-bold text-[#5e4f61]">Cores</div>
          <div className="grid grid-cols-3 gap-2">
            <label className="flex flex-col gap-1 text-[11px] font-semibold text-[#736476]">
              Principal
              <input
                type="color"
                value={cat.c1}
                onChange={(e) => onChange({ ...cat, c1: e.target.value })}
                className="w-full h-9 rounded-lg border border-[#dfd6cf] bg-white p-0.5 cursor-pointer"
              />
            </label>
            <label className="flex flex-col gap-1 text-[11px] font-semibold text-[#736476]">
              Secundária
              <input
                type="color"
                value={cat.c2}
                onChange={(e) => onChange({ ...cat, c2: e.target.value })}
                className="w-full h-9 rounded-lg border border-[#dfd6cf] bg-white p-0.5 cursor-pointer"
              />
            </label>
            <label className="flex flex-col gap-1 text-[11px] font-semibold text-[#736476]">
              Rabo
              <input
                type="color"
                value={cat.tail}
                onChange={(e) => onChange({ ...cat, tail: e.target.value })}
                className="w-full h-9 rounded-lg border border-[#dfd6cf] bg-white p-0.5 cursor-pointer"
              />
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="text-xs font-bold text-[#5e4f61]">Acessórios (Colecionáveis)</div>
          <div className="grid grid-cols-2 gap-1.5 max-h-[210px] overflow-y-auto pr-1">
            {ACCESSORY_OPTIONS.map((acc) => (
              <button
                key={acc.id}
                type="button"
                onClick={() => onChange({ ...cat, accessory: acc.id })}
                className={`px-2.5 py-2 rounded-lg text-xs font-bold border transition cursor-pointer whitespace-nowrap truncate ${
                  cat.accessory === acc.id
                    ? 'bg-[#2f2530] border-[#2f2530] text-white'
                    : 'bg-white border-[#dfd6cf] text-[#4a3e4d] hover:bg-[#faf6f3]'
                }`}
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
