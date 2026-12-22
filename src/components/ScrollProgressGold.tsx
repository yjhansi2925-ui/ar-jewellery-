import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const CHAPTERS = [
  { id: 'hero-top', label: 'Maison' },
  { id: 'collections', label: 'Catalogue' },
  { id: 'real-vs-imitation', label: 'Spot Real' },
  { id: 'bespoke-lab', label: 'Bespoke Lab' },
  { id: 'suite-stylist', label: 'Stylist' },
  { id: 'nocturne', label: 'Nocturne' },
  { id: 'atelier', label: 'Atelier' },
];

export const ScrollProgressGold: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState('hero-top');
  const [showRail, setShowRail] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowRail(window.scrollY > 420);
      let current = 'hero-top';
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.42) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Razor-thin champagne gold scroll progress hairline at very top */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[95] h-[2.5px] bg-gradient-to-r from-lavender via-champagne to-goldlight shadow-[0_0_12px_rgba(201,164,108,0.75)]"
        aria-hidden="true"
      />

      {/* Floating minimalist chapter navigation rail (desktop xl+) */}
      <aside
        className={`fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 transition-all duration-500 xl:flex ${
          showRail ? 'opacity-100 translate-x-0' : 'pointer-events-none opacity-0 translate-x-4'
        }`}
        aria-label="Section navigation"
      >
        {CHAPTERS.map((ch) => {
          const active = activeId === ch.id;
          return (
            <button
              key={ch.id}
              onClick={() => {
                if (ch.id === 'hero-top') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  document.getElementById(ch.id)?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] backdrop-blur-md transition-all duration-300 ${
                  active
                    ? 'border-champagne/60 bg-plum text-goldlight opacity-100'
                    : 'border-plum/10 bg-white/80 text-iris opacity-0 group-hover:opacity-100'
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? 'h-3 w-3 bg-champagne shadow-[0_0_10px_rgba(201,164,108,0.85)]'
                    : 'h-1.5 w-1.5 bg-plum/30 group-hover:scale-125 group-hover:bg-royal'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
};
