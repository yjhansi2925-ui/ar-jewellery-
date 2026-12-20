import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Sparkles } from 'lucide-react';
import type { CurrencyCode, Product } from '../types';
import { formatPrice } from '../data/catalogue';
import { SparkleCanvas } from './SparkleCanvas';
import { StarGlyph } from './StarGlyph';

interface NocturneSpotlightProps {
  products: Product[];
  currency: CurrencyCode;
  onQuickView: (product: Product) => void;
  onBookViewing: () => void;
}

export const NocturneSpotlight: React.FC<NocturneSpotlightProps> = ({
  products,
  currency,
  onQuickView,
  onBookViewing,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = products[activeIndex];

  return (
    <section
      id="nocturne"
      className="relative overflow-hidden bg-midnight px-4 py-24 text-pearl md:px-8 md:py-32"
    >
      {/* Dramatic amethyst glow */}
      <div className="pointer-events-none absolute -left-32 top-0 h-[520px] w-[520px] rounded-full bg-[#4F2591]/35 blur-[130px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[480px] w-[480px] rounded-full bg-champagne/20 blur-[130px]" />

      <SparkleCanvas dark />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-10 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.32em] text-goldlight">
              <StarGlyph size={11} /> 03 · Nocturne High Jewellery
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light italic leading-[1.02] text-pearl sm:text-6xl">
              After Midnight, <span className="text-champagne-gradient">Pure Brilliance</span>
            </h2>
          </div>

          <button
            onClick={onBookViewing}
            className="glint-sweep inline-flex items-center gap-2.5 rounded-full border border-champagne/45 bg-white/5 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-goldlight backdrop-blur-md transition-colors hover:bg-champagne/15"
          >
            <Calendar size={14} />
            <span>Reserve Private Viewing</span>
          </button>
        </div>

        {/* Spotlight Split */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Animated Showcase Visual */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/4.2] overflow-hidden rounded-[2.2rem] border border-white/15 bg-obsidian/60 p-3 shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full overflow-hidden rounded-[1.6rem]"
                >
                  <img
                    src={current.image}
                    alt={current.name}
                    className="h-full w-full object-cover brightness-[0.94] contrast-[1.08]"
                    style={{ objectPosition: current.objectPosition }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-midnight/20" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-midnight/65 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-goldlight backdrop-blur-md">
                        <Sparkles size={10} /> {current.collection}
                      </span>
                      <p className="mt-2 font-serif text-2xl italic text-pearl">{current.name}</p>
                    </div>
                    <span className="font-serif text-xl text-champagne">
                      {formatPrice(current.priceUSD, currency)}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Subtle rotating halo ring */}
            <svg
              viewBox="0 0 200 200"
              className="pointer-events-none absolute -bottom-8 -right-8 hidden h-32 w-32 animate-spin-slow text-champagne/40 lg:block"
              aria-hidden="true"
            >
              <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 5" fill="none" />
              <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="0.5" fill="none" />
            </svg>
          </div>

          {/* Right Chapter Selector & Editorial Details */}
          <div className="flex flex-col lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[11px] uppercase tracking-[0.28em] text-lavender">
                  0{activeIndex + 1} / 0{products.length} — {current.origin}
                </p>
                <h3 className="mt-3 font-serif text-4xl font-light italic text-pearl sm:text-5xl">
                  {current.name}
                </h3>
                <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-mist/85 sm:text-[15px]">
                  {current.description}
                </p>

                <div className="mt-8 grid grid-cols-3 gap-3">
                  {[
                    { label: 'Carat / Spec', value: current.carat },
                    { label: 'Clarity Grade', value: current.clarity },
                    { label: 'Precious Metal', value: current.purity },
                  ].map((spec) => (
                    <div key={spec.label} className="dark-glass rounded-2xl p-3.5">
                      <p className="text-[9px] uppercase tracking-[0.2em] text-lavender/80">
                        {spec.label}
                      </p>
                      <p className="mt-1 font-serif text-base italic text-goldlight">{spec.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => onQuickView(current)}
                    className="glint-sweep inline-flex items-center gap-2 rounded-full bg-goldlight px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-midnight transition-transform hover:-translate-y-0.5"
                  >
                    <span>Inspect Creation</span>
                    <ArrowUpRight size={15} />
                  </button>
                  <span className="text-xs font-light text-mist/70">{current.craftNote}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Piece Switcher */}
            <div className="mt-12 grid grid-cols-3 gap-3 border-t border-white/15 pt-6">
              {products.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative overflow-hidden rounded-2xl border p-2 text-left transition-all ${
                      isActive
                        ? 'border-champagne/70 bg-white/10'
                        : 'border-white/10 bg-white/[0.03] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-11 w-11 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <p className="text-[9px] uppercase tracking-[0.18em] text-champagne">
                          0{idx + 1}
                        </p>
                        <p className="truncate font-serif text-sm italic text-pearl">{item.name}</p>
                      </div>
                    </div>
                    {isActive && (
                      <motion.div
                        layoutId="nocturne-active-bar"
                        className="mt-2 h-0.5 w-full rounded-full bg-gradient-to-r from-lavender via-champagne to-goldlight"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
