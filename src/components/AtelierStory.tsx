import React from 'react';
import { motion } from 'framer-motion';
import { ATELIER_METRICS, CRAFT_CHAPTERS } from '../data/catalogue';
import { StarGlyph } from './StarGlyph';

export const AtelierStory: React.FC = () => {
  return (
    <section id="atelier" className="relative px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Craft Visual */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-iris">
                <StarGlyph size={11} className="text-champagne" /> 04 · Savoir-Faire
              </p>
              <h2 className="mt-3 font-serif text-4xl font-light italic leading-[1.05] text-plum sm:text-5xl">
                Quiet Hands, <br />
                <span className="text-royal">Timeless Fire</span>
              </h2>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative mt-8 overflow-hidden rounded-[2rem] border border-white/80 bg-white/65 p-2.5 shadow-luxury-lg"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem]">
                  <img
                    src="./images/atelier-craft.jpg"
                    alt="Master Parisian jeweller setting a diamond"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/25 bg-midnight/65 p-4 text-pearl backdrop-blur-md">
                    <p className="text-[9px] uppercase tracking-[0.26em] text-goldlight">
                      Place Vendôme Atelier
                    </p>
                    <p className="mt-1 font-serif text-lg italic">
                      “A prong should never announce itself—only the diamond it cradles.”
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating metrics */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
                {ATELIER_METRICS.map((m) => (
                  <div
                    key={m.label}
                    className="silk-glass rounded-2xl px-4 py-3 text-center lg:text-left"
                  >
                    <p className="font-serif text-2xl font-medium italic text-royal">{m.value}</p>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-iris">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Scrolling Craft Chapters */}
          <div className="flex flex-col justify-center gap-6 lg:col-span-7 lg:pt-20">
            {CRAFT_CHAPTERS.map((chapter, idx) => (
              <motion.div
                key={chapter.index}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-[1.8rem] border border-plum/10 bg-white/75 p-7 shadow-glass backdrop-blur-xl transition-all duration-500 hover:border-champagne/55 hover:bg-white sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-serif text-3xl font-light italic text-champagne">
                    {chapter.index}
                  </span>
                  <span className="rounded-full bg-silk px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-royal">
                    {chapter.duration}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-3xl font-normal italic text-plum">
                  {chapter.title}
                </h3>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-iris">
                  {chapter.subtitle}
                </p>
                <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-iris sm:text-[15px]">
                  {chapter.description}
                </p>

                <div className="mt-6 h-px w-full bg-plum/10">
                  <div className="h-full w-0 bg-gradient-to-r from-lavender to-champagne transition-all duration-700 group-hover:w-full" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
