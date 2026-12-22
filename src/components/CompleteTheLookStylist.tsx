import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ShoppingBag, Sparkles } from 'lucide-react';
import type { CurrencyCode, Product } from '../types';
import { CATEGORY_MAP, formatPrice } from '../data/catalogue';
import { StarGlyph } from './StarGlyph';

interface CompleteTheLookStylistProps {
  products: Product[];
  currency: CurrencyCode;
  onOpenDetails: (product: Product) => void;
  onAddSuiteToBag: (items: Product[]) => void;
}

const SUITES = [
  {
    id: 'bridal-royal',
    label: 'Royal Bridal',
    eyebrow: 'Ceremonial Splendour',
    description:
      'Hand-paired 22K temple collar, sculpted floral gold bangles, GIA oval halo solitaire, and heirloom emerald chandelier drops.',
    productIds: [
      'lakshmi-temple-gold-choker',
      'maharani-royal-gold-bangles',
      'celeste-oval-halo-engagement',
      'jardin-emerald-chandelier-drops',
    ],
  },
  {
    id: 'parisian-soiree',
    label: 'Parisian Soirée',
    eyebrow: 'After-Midnight Couture',
    description:
      'Pear halo diamond necklace paired with blush rose-gold hinged pavé bangles, emerald-cut solitaire, and Swiss sapphire horology.',
    productIds: [
      'aurora-pear-necklace',
      'lumiere-rosegold-pave-bangles',
      'celeste-solitaire',
      'lilas-drop-earrings',
    ],
  },
  {
    id: 'modern-everyday',
    label: 'Modern Everyday',
    eyebrow: 'Effortless Signature',
    description:
      'Light-catching diamond halo studs, braided hollow-gold hoops, sculpted toggle wrist chain, and radiant tennis bracelet.',
    productIds: [
      'etoile-halo-studs',
      'torsade-gold-hoops',
      'lumiere-toggle-bracelet',
      'eternel-tennis-bracelet',
    ],
  },
];

export const CompleteTheLookStylist: React.FC<CompleteTheLookStylistProps> = ({
  products,
  currency,
  onOpenDetails,
  onAddSuiteToBag,
}) => {
  const [activeSuiteId, setActiveSuiteId] = useState(SUITES[0].id);
  const [addedSuite, setAddedSuite] = useState<string | null>(null);

  const suite = SUITES.find((s) => s.id === activeSuiteId) ?? SUITES[0];
  const suiteProducts = suite.productIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const fullUSD = suiteProducts.reduce((sum, p) => sum + p.priceUSD, 0);
  const suiteUSD = Math.round(fullUSD * 0.9);
  const savingsUSD = fullUSD - suiteUSD;

  const handleAddAll = () => {
    onAddSuiteToBag(suiteProducts);
    setAddedSuite(suite.id);
    window.setTimeout(() => setAddedSuite(null), 1800);
  };

  return (
    <section id="suite-stylist" className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
      <div className="silk-glass overflow-hidden rounded-[2.6rem] p-6 sm:p-10 md:p-12">
        {/* Header + Occasion Tabs */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-champagne">
              <StarGlyph size={11} /> Curated Stylist Pairing
            </p>
            <h2 className="mt-2 font-serif text-4xl font-light italic text-plum sm:text-5xl">
              Complete the <span className="text-royal">Look</span>
            </h2>
            <p className="mt-2 max-w-lg text-xs font-light leading-relaxed text-iris sm:text-sm">
              {suite.description}
            </p>
          </div>

          <div className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-plum/10 bg-white/85 p-1">
            {SUITES.map((s) => {
              const active = s.id === activeSuiteId;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveSuiteId(s.id)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    active ? 'text-pearl' : 'text-iris hover:text-plum'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="stylist-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-plum"
                    />
                  )}
                  <span className="relative z-10">{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Matched 4-Piece Ensemble */}
        <AnimatePresence mode="wait">
          <motion.div
            key={suite.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {suiteProducts.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => onOpenDetails(item)}
                className="group relative flex flex-col overflow-hidden rounded-[1.8rem] border border-plum/10 bg-white/90 p-2 text-left transition-all duration-300 hover:-translate-y-1 hover:border-champagne hover:shadow-luxury"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[1.35rem] bg-silk">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-plum backdrop-blur-md">
                    Piece 0{idx + 1}
                  </span>
                </div>
                <div className="px-2 pb-1 pt-3">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-champagne">
                    {CATEGORY_MAP[item.category]?.shortLabel}
                  </p>
                  <p className="mt-0.5 line-clamp-1 font-serif text-lg font-medium italic text-plum group-hover:text-royal">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-royal">
                    {formatPrice(item.priceUSD, currency)}
                  </p>
                </div>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bundle Summary & One-Click Add */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[1.8rem] border border-champagne/40 bg-white/90 px-6 py-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-iris">
                Complete 4-Piece Suite
              </p>
              <div className="flex items-baseline gap-2.5">
                <span className="font-serif text-3xl font-medium italic text-plum">
                  {formatPrice(suiteUSD, currency)}
                </span>
                <span className="text-xs text-iris line-through">
                  {formatPrice(fullUSD, currency)}
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-700">
              <Sparkles size={11} /> Save {formatPrice(savingsUSD, currency)} (10% Suite Privilege)
            </span>
          </div>

          <button
            onClick={handleAddAll}
            className="glint-sweep inline-flex w-full items-center justify-center gap-2 rounded-full bg-plum px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-pearl shadow-luxury transition-transform hover:-translate-y-0.5 hover:bg-royal sm:w-auto"
          >
            {addedSuite === suite.id ? (
              <>
                <Check size={15} className="text-goldlight" />
                <span>Entire Suite Added</span>
              </>
            ) : (
              <>
                <ShoppingBag size={14} className="text-goldlight" />
                <span>Add Full Suite</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
