import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Gem, ShieldCheck, ShoppingBag, Sparkles, Wand2 } from 'lucide-react';
import type { CurrencyCode, MetalFinish, Product } from '../types';
import { formatPrice } from '../data/catalogue';
import { StarGlyph } from './StarGlyph';

interface BespokeAtelierLabProps {
  currency: CurrencyCode;
  onAddCustomToBag: (product: Product, metal: MetalFinish, size: string, engraving: string) => void;
}

type SilhouetteKey = 'bangles' | 'ring' | 'choker' | 'earrings';
type GemKey = 'diamond' | 'emerald' | 'sapphire' | 'ruby' | 'amethyst';

const SILHOUETTES: {
  key: SilhouetteKey;
  label: string;
  baseUSD: number;
  image: string;
  category: Product['category'];
  sizes: string[];
  unit: string;
}[] = [
  {
    key: 'bangles',
    label: 'Royal Bangles',
    baseUSD: 3600,
    image: './images/bangles-gold-royal.jpg',
    category: 'gold-bangles',
    sizes: ['2.2 (Small)', '2.4 (Medium)', '2.6 (Large)', '2.8 (XL)'],
    unit: 'grams',
  },
  {
    key: 'ring',
    label: 'Halo Solitaire',
    baseUSD: 4800,
    image: './images/ring-oval-halo.jpg',
    category: 'engagement-rings',
    sizes: ['US 5', 'US 6', 'US 7', 'US 8'],
    unit: 'ct',
  },
  {
    key: 'choker',
    label: 'Temple Choker',
    baseUSD: 5900,
    image: './images/temple-choker-gold.jpg',
    category: 'temple-jewellery',
    sizes: ['15 in Collar', '16.5 in Classic', '18 in Adjustable'],
    unit: 'grams',
  },
  {
    key: 'earrings',
    label: 'Gala Drops',
    baseUSD: 4200,
    image: './images/earrings-emerald-lux.jpg',
    category: 'diamond-earrings',
    sizes: ['Petite Drop', 'Standard Gala', 'High Couture'],
    unit: 'ctw',
  },
];

const METALS: {
  key: MetalFinish;
  label: string;
  purity: string;
  swatch: string;
  multiplier: number;
  filter: string;
}[] = [
  {
    key: 'champagne',
    label: '22K Yellow Gold',
    purity: 'Hallmarked 916',
    swatch: 'linear-gradient(135deg, #F4DFB6 0%, #C9A46C 58%, #9C7238 100%)',
    multiplier: 1.0,
    filter: 'saturate(1.06) contrast(1.03)',
  },
  {
    key: 'rose',
    label: '18K Rose Gold',
    purity: 'Blush Copper Alloy',
    swatch: 'linear-gradient(135deg, #F6D8CC 0%, #D9A18E 55%, #A96E5B 100%)',
    multiplier: 1.08,
    filter: 'sepia(0.22) hue-rotate(-16deg) saturate(1.14)',
  },
  {
    key: 'platinum',
    label: 'Platinum 950',
    purity: 'Pure White Metal',
    swatch: 'linear-gradient(135deg, #FFFFFF 0%, #D6D9E2 52%, #9EA5B5 100%)',
    multiplier: 1.24,
    filter: 'saturate(0.32) brightness(1.06) contrast(1.06)',
  },
];

const GEMS: {
  key: GemKey;
  label: string;
  origin: string;
  color: string;
  glow: string;
  addUSD: number;
  hueBoost: string;
}[] = [
  {
    key: 'diamond',
    label: 'GIA Diamond',
    origin: 'Color D · VVS1',
    color: 'radial-gradient(circle at 35% 35%, #FFFFFF, #E6EEF8 55%, #B8C4D8)',
    glow: 'rgba(235, 240, 255, 0.5)',
    addUSD: 1450,
    hueBoost: '',
  },
  {
    key: 'emerald',
    label: 'Muzo Emerald',
    origin: 'Colombian Vivid Green',
    color: 'radial-gradient(circle at 35% 35%, #6FE6A8, #149E61 55%, #074D2E)',
    glow: 'rgba(20, 158, 97, 0.48)',
    addUSD: 1850,
    hueBoost: 'hue-rotate(10deg)',
  },
  {
    key: 'sapphire',
    label: 'Royal Sapphire',
    origin: 'Kashmir Cornflower',
    color: 'radial-gradient(circle at 35% 35%, #8CB5FF, #2254C9 55%, #0E2361)',
    glow: 'rgba(34, 84, 201, 0.48)',
    addUSD: 1650,
    hueBoost: '',
  },
  {
    key: 'ruby',
    label: 'Burmese Ruby',
    origin: 'Pigeon Blood Red',
    color: 'radial-gradient(circle at 35% 35%, #FF8DA6, #C01948 55%, #5C061F)',
    glow: 'rgba(192, 25, 72, 0.48)',
    addUSD: 2100,
    hueBoost: '',
  },
  {
    key: 'amethyst',
    label: 'Royal Amethyst',
    origin: 'Siberian Deep Violet',
    color: 'radial-gradient(circle at 35% 35%, #DFC5FF, #7C3AED 55%, #371072)',
    glow: 'rgba(124, 58, 237, 0.5)',
    addUSD: 980,
    hueBoost: '',
  },
];

export const BespokeAtelierLab: React.FC<BespokeAtelierLabProps> = ({
  currency,
  onAddCustomToBag,
}) => {
  const [silhouetteKey, setSilhouetteKey] = useState<SilhouetteKey>('bangles');
  const [metalKey, setMetalKey] = useState<MetalFinish>('champagne');
  const [gemKey, setGemKey] = useState<GemKey>('diamond');
  const [tier, setTier] = useState<number>(2); // 1 = Classic, 2 = Signature, 3 = Heirloom, 4 = Royal
  const [size, setSize] = useState<string>(SILHOUETTES[0].sizes[1]);
  const [engraving, setEngraving] = useState('A ♥ R · 2026');
  const [justAdded, setJustAdded] = useState(false);

  const silhouette = SILHOUETTES.find((s) => s.key === silhouetteKey) ?? SILHOUETTES[0];
  const metal = METALS.find((m) => m.key === metalKey) ?? METALS[0];
  const gem = GEMS.find((g) => g.key === gemKey) ?? GEMS[0];

  const tierLabels = ['Classic', 'Signature', 'Heirloom', 'Royal Haute'];
  const tierFactor = [1, 1.28, 1.62, 2.05][tier - 1] ?? 1.28;
  const specWeight = useMemo(() => {
    if (silhouette.unit === 'grams') {
      return `${Math.round((silhouetteKey === 'choker' ? 48 : 28) * tierFactor)}g ${metal.label.split(' ')[0]}`;
    }
    return `${(1.1 * tierFactor).toFixed(2)} ${silhouette.unit}`;
  }, [silhouette.unit, silhouetteKey, tierFactor, metal.label]);

  const totalUSD = Math.round((silhouette.baseUSD * metal.multiplier + gem.addUSD) * tierFactor);

  const handleSelectSilhouette = (key: SilhouetteKey) => {
    setSilhouetteKey(key);
    const next = SILHOUETTES.find((s) => s.key === key);
    if (next) setSize(next.sizes[0]);
  };

  const handleAddBespoke = () => {
    const customProduct: Product = {
      id: `bespoke-${silhouetteKey}-${metalKey}-${gemKey}-${tier}`,
      sku: `AR-BL-${silhouetteKey.slice(0, 2).toUpperCase()}${tier}`,
      name: `Bespoke ${gem.label.split(' ')[1] ?? gem.label} ${silhouette.label}`,
      subtitle: `${metal.label} · ${tierLabels[tier - 1]} Commission`,
      collection: 'AR Bespoke Atelier',
      category: silhouette.category,
      priceUSD: totalUSD,
      image: silhouette.image,
      gallery: [silhouette.image],
      material: ['18K Gold', 'Diamond'],
      carat: specWeight,
      clarity: gem.origin,
      purity: metal.purity,
      origin: 'Place Vendôme Commission',
      tag: 'Bespoke',
      popularity: 100,
      rating: 5.0,
      reviewCount: 1,
      availability: 'Made to Order',
      createdAt: new Date().toISOString().slice(0, 10),
      description: `One-of-one commission configured in the AR Bespoke Atelier Lab: ${silhouette.label} sculpted in ${metal.label} featuring ${gem.label} (${gem.origin}) at ${specWeight}.`,
      craftNote: 'Includes hand-painted gouache sketch & numbered velvet coffret.',
      sizes: silhouette.sizes,
      availableMetals: [metalKey],
      colors: [metal.label, gem.label],
      stockNote: 'Handcrafted in 14–21 days · Insured courier',
    };

    onAddCustomToBag(customProduct, metalKey, size, engraving);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section
      id="bespoke-lab"
      className="relative overflow-hidden px-4 py-20 md:px-8 md:py-28"
      style={{
        background:
          'linear-gradient(165deg, #160829 0%, #240F42 46%, #130724 100%)',
      }}
    >
      {/* Ambient aura lighting synced to selected gemstone */}
      <div
        className="pointer-events-none absolute -left-24 top-16 h-[460px] w-[460px] rounded-full blur-[130px] transition-all duration-700"
        style={{ backgroundColor: gem.glow }}
      />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-[420px] w-[420px] rounded-full bg-champagne/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <div className="flex flex-col items-center text-center text-pearl">
          <p className="inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-white/5 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-goldlight backdrop-blur-md">
            <Wand2 size={12} /> Interactive Design Studio
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light italic sm:text-6xl">
            The Bespoke <span className="text-champagne-gradient">Atelier Lab</span>
          </h2>
          <p className="mt-3 max-w-xl text-xs font-light leading-relaxed text-mist/80 sm:text-sm">
            Design your own heirloom live—select silhouette, hallmarked metal, precious gemstone,
            weight tier, and custom engraving with instant multi-currency valuation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* LEFT: Live Interactive Stage */}
          <div className="dark-glass relative flex flex-col justify-between overflow-hidden rounded-[2.4rem] p-5 sm:p-8 lg:col-span-6">
            {/* Gem Glow Spotlight behind photo */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[80px] transition-all duration-700"
              style={{ backgroundColor: gem.glow }}
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-goldlight backdrop-blur-md">
                <Sparkles size={11} /> Live Studio Preview
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-mist/75">
                {specWeight}
              </span>
            </div>

            {/* Central Jewellery Photo with dynamic metal filter & rotating halo */}
            <div className="relative z-10 mx-auto my-6 flex aspect-square w-full max-w-[360px] items-center justify-center">
              <div className="animate-spin-slow pointer-events-none absolute inset-0 rounded-full border border-dashed border-champagne/35" />
              <div
                className="pointer-events-none absolute inset-4 rounded-full border transition-all duration-700"
                style={{ borderColor: gem.glow }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${silhouetteKey}-${metalKey}`}
                  initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.92, rotate: 3 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-[82%] w-[82%] overflow-hidden rounded-[2rem] border border-white/25 bg-midnight shadow-[0_32px_70px_rgba(0,0,0,0.45)]"
                >
                  <img
                    src={silhouette.image}
                    alt={silhouette.label}
                    style={{ filter: metal.filter }}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent" />

                  {/* Selected Gemstone Floating Medallion */}
                  <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-white/25 bg-midnight/75 py-1 pl-1.5 pr-3 backdrop-blur-md">
                    <span
                      className="h-3.5 w-3.5 rounded-full shadow-inner"
                      style={{ background: gem.color }}
                    />
                    <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-pearl">
                      {gem.label.split(' ')[1] ?? gem.label}
                    </span>
                  </div>

                  {/* Live Engraving Plate preview */}
                  <div className="absolute inset-x-4 bottom-4 rounded-xl border border-champagne/35 bg-midnight/75 px-3 py-2 text-center backdrop-blur-md">
                    <p className="text-[8px] uppercase tracking-[0.26em] text-mist/65">
                      Inside Coffret Engraving
                    </p>
                    <p className="mt-0.5 truncate font-serif text-base italic text-goldlight">
                      {engraving.trim() || 'AR · Bespoke Commission'}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Summary Pills */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-pearl">
              <div>
                <p className="text-[9px] uppercase tracking-[0.24em] text-mist/65">
                  Estimated Valuation
                </p>
                <p className="font-serif text-3xl font-medium italic text-goldlight">
                  {formatPrice(totalUSD, currency)}
                </p>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-mist/75">
                <ShieldCheck size={14} className="text-goldlight" />
                <span>GIA & BIS Hallmarked</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Configurator Controls */}
          <div className="flex flex-col justify-between gap-5 rounded-[2.4rem] border border-white/80 bg-pearl p-6 text-plum shadow-luxury-lg sm:p-8 lg:col-span-6">
            <div className="space-y-5">
              {/* Step 1: Silhouette */}
              <div>
                <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-iris">
                  <StarGlyph size={10} className="text-champagne" /> Choose Silhouette
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {SILHOUETTES.map((s) => {
                    const active = s.key === silhouetteKey;
                    return (
                      <button
                        key={s.key}
                        onClick={() => handleSelectSilhouette(s.key)}
                        className={`rounded-2xl border p-2 text-center transition-all ${
                          active
                            ? 'border-plum bg-plum text-pearl shadow-luxury'
                            : 'border-plum/10 bg-white text-plum hover:border-champagne'
                        }`}
                      >
                        <img
                          src={s.image}
                          alt={s.label}
                          className="mx-auto h-12 w-full rounded-xl object-cover"
                        />
                        <span className="mt-1.5 block font-serif text-xs font-medium italic">
                          {s.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Precious Metal */}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-iris">
                  Precious Metal · <span className="text-plum">{metal.label}</span>
                </p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {METALS.map((m) => {
                    const active = m.key === metalKey;
                    return (
                      <button
                        key={m.key}
                        onClick={() => setMetalKey(m.key)}
                        className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all ${
                          active
                            ? 'border-plum bg-silk ring-1 ring-champagne'
                            : 'border-plum/10 bg-white hover:border-champagne/60'
                        }`}
                      >
                        <span
                          className="h-5 w-5 shrink-0 rounded-full border border-white shadow-sm"
                          style={{ background: m.swatch }}
                        />
                        <span className="min-w-0 leading-tight">
                          <span className="block truncate text-[11px] font-semibold text-plum">
                            {m.label}
                          </span>
                          <span className="block truncate text-[9px] text-iris">{m.purity}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Centre Gemstone */}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-iris">
                  Signature Gemstone · <span className="text-plum">{gem.label}</span> ({gem.origin})
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {GEMS.map((g) => {
                    const active = g.key === gemKey;
                    return (
                      <button
                        key={g.key}
                        onClick={() => setGemKey(g.key)}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] transition-all ${
                          active
                            ? 'border-plum bg-plum text-pearl'
                            : 'border-plum/15 bg-white text-plum hover:border-champagne'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-white/60 shadow-inner"
                          style={{ background: g.color }}
                        />
                        <span>{g.label.split(' ')[1] ?? g.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Weight Tier Slider & Size */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em]">
                    <span className="text-iris">Prestige Tier</span>
                    <span className="text-royal">{tierLabels[tier - 1]}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={4}
                    step={1}
                    value={tier}
                    onChange={(e) => setTier(Number(e.target.value))}
                    className="mt-2.5 w-full accent-royal"
                  />
                  <div className="mt-1 flex justify-between text-[9px] text-iris/75">
                    <span>Classic</span>
                    <span>Royal Haute</span>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-iris">
                    Fit / Size
                  </label>
                  <select
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-plum/15 bg-white px-3 py-2 text-xs text-plum outline-none focus:border-champagne"
                  >
                    {silhouette.sizes.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Step 5: Engraving */}
              <div>
                <label className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-iris">
                  <span>Complimentary Engraving</span>
                  <span className="text-[9px] font-normal text-champagne">Max 24 chars</span>
                </label>
                <input
                  value={engraving}
                  maxLength={24}
                  onChange={(e) => setEngraving(e.target.value)}
                  placeholder="Initials, date, or vow..."
                  className="mt-1.5 w-full rounded-xl border border-plum/15 bg-white px-4 py-2.5 font-serif text-base italic text-plum outline-none focus:border-champagne"
                />
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={handleAddBespoke}
              className="glint-sweep mt-2 flex w-full items-center justify-center gap-2.5 rounded-full bg-plum py-4 text-xs font-semibold uppercase tracking-[0.22em] text-pearl shadow-luxury-lg transition-all hover:-translate-y-0.5 hover:bg-royal"
            >
              {justAdded ? (
                <>
                  <Check size={16} className="text-goldlight" />
                  <span>Added to Your Velvet Bag</span>
                </>
              ) : (
                <>
                  <Gem size={14} className="text-goldlight" />
                  <span>Commission & Add · {formatPrice(totalUSD, currency)}</span>
                  <ShoppingBag size={14} className="text-goldlight" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
