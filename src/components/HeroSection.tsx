import React, { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { ARHeroSculpture } from './ARMonogram';
import { SparkleCanvas } from './SparkleCanvas';
import type { CategoryKey, CurrencyCode, Product } from '../types';
import { formatPrice } from '../data/catalogue';

interface HeroSectionProps {
  featuredRing: Product;
  featuredNecklace: Product;
  featuredEarrings: Product;
  currency: CurrencyCode;
  onExplore: (category?: CategoryKey) => void;
  onOpenApp: () => void;
  onQuickView: (product: Product) => void;
}

const PORTAL_CATEGORIES: {
  key: Exclude<CategoryKey, 'all'>;
  label: string;
  note: string;
}[] = [
  { key: 'rings', label: 'Rings', note: 'Solitaires' },
  { key: 'necklaces', label: 'Necklaces', note: 'Pendants' },
  { key: 'earrings', label: 'Earrings', note: 'Drops & Studs' },
  { key: 'bracelets', label: 'Bracelets', note: 'Tennis & Links' },
  { key: 'bridal', label: 'Bridal', note: 'Heirloom Sets' },
  { key: 'high-jewellery', label: 'High Jewellery', note: 'Couture' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredRing,
  featuredNecklace,
  featuredEarrings,
  currency,
  onExplore,
  onOpenApp,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const leftParallax = useTransform(scrollYProgress, [0, 1], [0, -72]);
  const rightParallax = useTransform(scrollYProgress, [0, 1], [0, 62]);
  const centerParallax = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const centerOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.25]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 90, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 90, damping: 18 });

  const leftTiltX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const leftTiltY = useTransform(springY, [-0.5, 0.5], [-10, 10]);
  const rightTiltX = useTransform(springX, [-0.5, 0.5], [14, -14]);
  const rightTiltY = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const crestTiltX = useTransform(springX, [-0.5, 0.5], [-9, 9]);
  const crestTiltY = useTransform(springY, [-0.5, 0.5], [-7, 7]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="silk-canvas relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-8 pt-24 md:px-8 md:pb-10 md:pt-28"
    >
      {/* Flowing ambient lavender silk glows */}
      <div className="pointer-events-none absolute -left-24 top-14 h-[460px] w-[460px] rounded-full bg-lavender/50 blur-[120px]" />
      <div className="pointer-events-none absolute -right-28 top-10 h-[500px] w-[500px] rounded-full bg-[#D9C7F2]/55 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-goldlight/30 blur-[110px]" />

      {/* Delicate silk ribbon hairlines */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <motion.path
          d="M-80 190 C 260 60, 420 350, 760 220 C 1060 110, 1260 295, 1520 135"
          stroke="url(#silkLine1)"
          strokeWidth="1.2"
          pathLength={1}
          strokeDasharray="1"
          initial={{ strokeDashoffset: 1, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 1 }}
          transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M-100 545 C 280 420, 560 640, 920 485 C 1180 365, 1340 465, 1560 360"
          stroke="url(#silkLine2)"
          strokeWidth="1"
          pathLength={1}
          strokeDasharray="1"
          initial={{ strokeDashoffset: 1, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 0.65 }}
          transition={{ duration: 2.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="silkLine1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.3" stopColor="#B89AD9" stopOpacity="0.65" />
            <stop offset="0.65" stopColor="#C9A46C" stopOpacity="0.5" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silkLine2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#2D1154" stopOpacity="0.2" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Ambient diamond sparkles */}
      <SparkleCanvas />

      {/* Main Opening Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 py-4 lg:grid-cols-12 lg:gap-4">
        {/* LEFT FLOATING PORTAL — RINGS */}
        <motion.div
          style={{ y: leftParallax, x: leftTiltX }}
          className="hidden lg:col-span-3 lg:flex lg:flex-col lg:items-start"
        >
          <motion.button
            onClick={() => onExplore('rings')}
            style={{ y: leftTiltY }}
            initial={{ opacity: 0, x: -38, rotate: -3 }}
            animate={{ opacity: 1, x: 0, rotate: -2 }}
            transition={{ duration: 1.0, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
            className="group relative w-full max-w-[272px] overflow-hidden rounded-[2rem] border border-white/85 bg-white/75 p-2.5 text-left shadow-luxury-lg backdrop-blur-xl transition-shadow duration-500 hover:shadow-gold"
          >
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.5rem] bg-silk">
              <img
                src={featuredRing.image}
                alt={featuredRing.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-plum backdrop-blur-md">
                Rings
              </span>
            </div>
            <div className="flex items-end justify-between px-2 pb-1.5 pt-3.5">
              <div>
                <p className="font-serif text-lg italic leading-tight text-plum">
                  {featuredRing.name}
                </p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-iris">
                  Explore Rings →
                </p>
              </div>
              <span className="font-serif text-base font-medium text-royal">
                {formatPrice(featuredRing.priceUSD, currency)}
              </span>
            </div>
          </motion.button>
        </motion.div>

        {/* CENTERPIECE — UNIQUELY SCULPTED AR MONOGRAM */}
        <motion.div
          style={{ y: centerParallax, opacity: centerOpacity }}
          className="relative z-20 flex flex-col items-center text-center lg:col-span-6"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.38em] text-iris sm:text-[11px]"
          >
            <span className="h-px w-8 bg-champagne/65 sm:w-12" />
            <span>Paris · Geneva · Jaipur</span>
            <span className="h-px w-8 bg-champagne/65 sm:w-12" />
          </motion.div>

          {/* Bespoke Interlocked AR Sculptural Artwork (replaces plain A.R text) */}
          <motion.div
            style={{ x: crestTiltX, y: crestTiltY }}
            initial={{ opacity: 0, scale: 0.88, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-2 w-full max-w-[340px] sm:max-w-[440px]"
          >
            <ARHeroSculpture className="h-auto w-full drop-shadow-[0_18px_36px_rgba(30,11,56,0.12)]" />
          </motion.div>

          {/* Editorial Title */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="text-royal-gradient font-serif text-[clamp(2.8rem,6.2vw,4.8rem)] font-normal italic leading-[0.98] tracking-[-0.015em]"
          >
            Fine Jewellery
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34 }}
            className="mt-3 max-w-lg text-sm font-light leading-relaxed text-iris sm:text-[15px]"
          >
            Timeless diamonds, South Sea pearls, and emerald heirlooms sculpted in silk-soft
            lavender light—curated exclusively for web and mobile.
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
          >
            <button
              onClick={() => onExplore('all')}
              className="glint-sweep group inline-flex items-center gap-3 rounded-full bg-plum px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-pearl shadow-luxury transition-all duration-300 hover:-translate-y-0.5 hover:bg-royal hover:shadow-luxury-lg"
            >
              <Sparkles size={14} className="text-goldlight" />
              <span>Explore Collection</span>
              <ArrowRight
                size={15}
                className="text-goldlight transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <button
              onClick={onOpenApp}
              className="group inline-flex items-center gap-2.5 rounded-full border border-plum/20 bg-white/80 px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-plum backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne hover:bg-white hover:shadow-glass"
            >
              <Play size={12} className="fill-royal text-royal" />
              <span>Open Mobile App</span>
            </button>
          </motion.div>

          {/* Mobile/Tablet Quick Category Thumbnails */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.54 }}
            className="mt-8 grid w-full max-w-md grid-cols-3 gap-2.5 lg:hidden"
          >
            {[
              { item: featuredRing, key: 'rings' as const, label: 'Rings' },
              { item: featuredNecklace, key: 'necklaces' as const, label: 'Necklaces' },
              { item: featuredEarrings, key: 'earrings' as const, label: 'Earrings' },
            ].map(({ item, key, label }) => (
              <button
                key={key}
                onClick={() => onExplore(key)}
                className="overflow-hidden rounded-2xl border border-white/85 bg-white/85 p-1.5 text-left shadow-glass backdrop-blur-md active:scale-95"
              >
                <div className="aspect-square overflow-hidden rounded-xl bg-silk">
                  <img
                    src={item.image}
                    alt={label}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: item.objectPosition }}
                  />
                </div>
                <p className="mt-1.5 truncate px-1 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-plum">
                  {label}
                </p>
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT FLOATING PORTAL — NECKLACES */}
        <motion.div
          style={{ y: rightParallax, x: rightTiltX }}
          className="hidden lg:col-span-3 lg:flex lg:flex-col lg:items-end"
        >
          <motion.button
            onClick={() => onExplore('necklaces')}
            style={{ y: rightTiltY }}
            initial={{ opacity: 0, x: 38, rotate: 3 }}
            animate={{ opacity: 1, x: 0, rotate: 2 }}
            transition={{ duration: 1.0, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
            className="group relative w-full max-w-[272px] overflow-hidden rounded-[2rem] border border-white/85 bg-white/75 p-2.5 text-left shadow-luxury-lg backdrop-blur-xl transition-shadow duration-500 hover:shadow-gold"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-silk">
              <img
                src={featuredNecklace.image}
                alt={featuredNecklace.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ objectPosition: featuredNecklace.objectPosition }}
              />
              <span className="absolute right-3 top-3 rounded-full bg-plum/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-goldlight backdrop-blur-md">
                Necklaces
              </span>
            </div>
            <div className="flex items-end justify-between px-2 pb-1.5 pt-3.5">
              <div>
                <p className="font-serif text-lg italic leading-tight text-plum">
                  {featuredNecklace.name}
                </p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-iris">
                  Explore Necklaces →
                </p>
              </div>
              <span className="font-serif text-base font-medium text-royal">
                {formatPrice(featuredNecklace.priceUSD, currency)}
              </span>
            </div>
          </motion.button>
        </motion.div>
      </div>

      {/* Clean Luxury Category Portal Bar (Zero Numbering) */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="silk-glass relative z-10 mx-auto mt-5 w-full max-w-5xl rounded-[1.75rem] p-2 sm:rounded-full"
      >
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6 sm:gap-1">
          {PORTAL_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => onExplore(cat.key)}
              className="group flex flex-col items-center justify-center rounded-2xl px-3.5 py-2.5 text-center transition-all duration-300 hover:bg-plum hover:text-pearl sm:rounded-full sm:py-2"
            >
              <span className="font-serif text-[16px] font-medium italic leading-tight text-plum transition-colors group-hover:text-pearl">
                {cat.label}
              </span>
              <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.18em] text-iris/80 transition-colors group-hover:text-goldlight">
                {cat.note}
              </span>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
