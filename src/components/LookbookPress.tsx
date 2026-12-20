import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PRESS_QUOTES } from '../data/catalogue';
import type { Product } from '../types';
import { StarGlyph } from './StarGlyph';

interface LookbookPressProps {
  products: Product[];
  onQuickView: (product: Product) => void;
}

export const LookbookPress: React.FC<LookbookPressProps> = ({ products, onQuickView }) => {
  const [pressIdx, setPressIdx] = useState(0);
  const items = [products[0], products[7], products[13], products[15], products[23]].filter(Boolean);

  return (
    <section id="lookbook" className="silk-canvas relative overflow-hidden px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.32em] text-iris">
            <StarGlyph size={11} className="text-champagne" /> 06 · Autumn Campaign
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light italic text-plum sm:text-6xl">
            The Silk <span className="text-royal">Lookbook</span>
          </h2>
          <p className="mt-3 max-w-md text-sm font-light text-iris">
            A visual study in pearl luminescence, brushed gold warmth, and quiet Parisian symmetry.
          </p>
        </div>

        {/* Staggered Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          <motion.button
            onClick={() => onQuickView(items[0])}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/80 bg-white/70 p-2 shadow-luxury lg:col-span-5"
          >
            <img
              src={items[0].image}
              alt={items[0].name}
              className="h-full w-full rounded-[1.5rem] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl bg-white/85 px-4 py-3 text-left backdrop-blur-md">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-iris">
                  Plate 01
                </p>
                <p className="font-serif text-lg italic text-plum">{items[0].name}</p>
              </div>
              <ArrowUpRight size={18} className="text-royal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </motion.button>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {items.slice(1, 5).map((item, idx) => (
              <motion.button
                key={item.id}
                onClick={() => onQuickView(item)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: idx * 0.07 }}
                className={`group relative overflow-hidden rounded-[1.85rem] border border-white/80 bg-white/70 p-2 shadow-glass ${
                  idx === 0 || idx === 3 ? 'aspect-[4/3.6]' : 'aspect-square'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full rounded-[1.4rem] object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: item.objectPosition }}
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl bg-white/85 px-3.5 py-2 text-left opacity-95 backdrop-blur-md transition-all group-hover:bg-white">
                  <div className="min-w-0">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-iris">
                      Plate 0{idx + 2}
                    </p>
                    <p className="truncate font-serif text-base italic text-plum">{item.name}</p>
                  </div>
                  <ArrowUpRight size={15} className="shrink-0 text-royal" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Hairline Press Quote Switcher */}
        <div className="mx-auto mt-24 max-w-4xl rounded-[2.2rem] border border-white/85 bg-white/65 px-6 py-12 text-center shadow-luxury backdrop-blur-xl sm:px-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-champagne">
            Press Acclaim
          </p>

          <div className="relative mt-6 min-h-[120px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={pressIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="font-serif text-2xl font-light italic leading-snug text-plum sm:text-4xl">
                  {PRESS_QUOTES[pressIdx].quote}
                </blockquote>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-iris">
                  {PRESS_QUOTES[pressIdx].issue}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-plum/10 pt-6 sm:gap-6">
            {PRESS_QUOTES.map((q, idx) => {
              const active = idx === pressIdx;
              return (
                <button
                  key={q.publication}
                  onClick={() => setPressIdx(idx)}
                  className={`relative px-3 py-1.5 font-serif text-sm tracking-[0.16em] transition-colors sm:text-base ${
                    active ? 'font-semibold text-plum' : 'text-iris/70 hover:text-plum'
                  }`}
                >
                  {q.publication}
                  {active && (
                    <motion.span
                      layoutId="press-underline"
                      className="absolute inset-x-2 bottom-0 h-[1.5px] bg-champagne"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
