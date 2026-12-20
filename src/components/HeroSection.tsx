import React, { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { DiamondOutline, StarGlyph } from './StarGlyph';
import { ARMonogram } from './ARMonogram';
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
  index: string;
  label: string;
  note: string;
}[] = [
  { key: 'rings', index: '1', label: '1. Rings', note: '3 Pieces' },
  { key: 'necklaces', index: '2', label: '2. Necklaces', note: '3 Pieces' },
  { key: 'earrings', index: '3', label: '3. Earrings', note: '4 Pieces' },
  { key: 'bracelets', index: '4', label: '4. Bracelets', note: '3 Pieces' },
  { key: 'bridal', index: '5', label: '5. Bridal', note: 'Eternity' },
  { key: 'high-jewellery', index: '6', label: '6. Couture', note: '2 Pieces' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredRing,
  featuredNecklace,
  featuredEarrings,
  currency,
  onExplore,
  onOpenApp,
  onQuickView,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Scroll parallax
  const leftParallax = useTransform(scrollYProgress, [0, 1], [0, -76]);
  const rightParallax = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const centerParallax = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const centerOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.25]);

  // Pointer micro-parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 90, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 90, damping: 18 });

  const leftTiltX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const leftTiltY = useTransform(springY, [-0.5, 0.5], [-10, 10]);
  const rightTiltX = useTransform(springX, [-0.5, 0.5], [14, -14]);
  const rightTiltY = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const crestTiltX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const crestTiltY = useTransform(springY, [-0.5, 0.5], [-6, 6]);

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
      {/* Flowing ambient silk blur orbs */}
      <div className="pointer-events-none absolute -left-24 top-16 h-[440px] w-[440px] rounded-full bg-lavender/50 blur-[115px]" />
      <div className="pointer-events-none absolute -right-28 top-12 h-[500px] w-[500px] rounded-full bg-[#D9C7F2]/55 blur-[125px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[320px] w-[680px] -translate-x-1/2 rounded-full bg-goldlight/30 blur-[105px]" />

      {/* Giant ultra-subtle AR sculptural watermark behind the hero stage */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none">
        <motion.span
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 0.045, scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[clamp(14rem,34vw,30rem)] font-light italic leading-none tracking-[0.14em] text-royal"
        >
          AR
        </motion.span>
      </div>

      {/* Animated silk ribbon arcs */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <motion.path
          d="M-80 185 C 260 55, 420 350, 760 220 C 1060 105, 1260 295, 1520 135"
          stroke="url(#silkLine1)"
          strokeWidth="1.25"
          pathLength={1}
          strokeDasharray="1"
          initial={{ strokeDashoffset: 1, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M-100 545 C 280 420, 560 645, 920 485 C 1180 365, 1340 465, 1560 360"
          stroke="url(#silkLine2)"
          strokeWidth="1"
          pathLength={1}
          strokeDasharray="1"
          initial={{ strokeDashoffset: 1, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 0.72 }}
          transition={{ duration: 2.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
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
            <stop offset="0.5" stopColor="#2D1154" stopOpacity="0.22" />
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
          className="hidden lg:col-span-3 lg:flex lg:flex-col lg:items-start lg:gap-4"
        >
          <motion.button
            onClick={() => onExplore('rings')}
            style={{ y: leftTiltY }}
            initial={{ opacity: 0, x: -38, rotate: -3 }}
            animate={{ opacity: 1, x: 0, rotate: -2 }}
            transition={{ duration: 1.05, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
            className="group relative w-full max-w-[270px] overflow-hidden rounded-[2rem] border border-white/85 bg-white/70 p-2.5 text-left shadow-luxury-lg backdrop-blur-xl transition-shadow duration-500 hover:shadow-gold"
          >
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.5rem] bg-silk">
              <img
                src={featuredRing.image}
                alt={featuredRing.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-plum backdrop-blur-md">
                <span className="text-champagne">01</span> · Rings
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

        {/* CENTERPIECE — UNIQUE OPENING AR CREST + TITLE */}
        <motion.div
          style={{ y: centerParallax, opacity: centerOpacity }}
          className="relative z-20 flex flex-col items-center text-center lg:col-span-6"
        >
          {/* Floating Bespoke AR Monogram Crown Emblem */}
          <motion.div
            style={{ x: crestTiltX, y: crestTiltY }}
            initial={{ opacity: 0, scale: 0.72, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32"
          >
            {/* Outer slowly rotating gilded orbital ellipse */}
            <motion.svg
              viewBox="0 0 160 160"
              className="pointer-events-none absolute inset-0 h-full w-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            >
              <ellipse
                cx="80"
                cy="80"
                rx="72"
                ry="34"
                fill="none"
                stroke="rgba(201,164,108,0.65)"
                strokeWidth="1"
                transform="rotate(-18 80 80)"
              />
              <ellipse
                cx="80"
                cy="80"
                rx="68"
                ry="28"
                fill="none"
                stroke="rgba(45,17,84,0.22)"
                strokeWidth="0.8"
                strokeDasharray="3 5"
                transform="rotate(22 80 80)"
              />
              <circle cx="152" cy="80" r="3" fill="#C9A46C" />
            </motion.svg>

            <div className="silk-glass flex h-20 w-20 items-center justify-center rounded-full shadow-luxury sm:h-24 sm:w-24">
              <ARMonogram size={62} strokeColor="#1E0B38" accentColor="#C9A46C" />
            </div>
          </motion.div>

          {/* Top Hairline Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14 }}
            className="mt-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.36em] text-iris sm:text-[11px]"
          >
            <span className="h-px w-8 bg-champagne/60 sm:w-12" />
            <span>AR · Maison Haute Joaillerie</span>
            <span className="h-px w-8 bg-champagne/60 sm:w-12" />
          </motion.div>

          {/* Monumental Opening Typography */}
          <div className="relative mt-3 w-full max-w-2xl py-2">
            <motion.div
              initial={{ opacity: 0, rotate: -14, scale: 0.7 }}
              animate={{ opacity: 1, rotate: -8, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="absolute left-[4%] top-[8%] hidden text-royal/70 sm:block"
            >
              <DiamondOutline size={40} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: [1, 1.25, 1] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.35 },
                scale: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute right-[5%] top-[16%] hidden text-plum sm:block"
            >
              <StarGlyph size={26} />
            </motion.div>

            {/* Orbital elliptical hairline wrapping around "Jewellery" */}
            <svg
              viewBox="0 0 640 180"
              fill="none"
              className="pointer-events-none absolute left-1/2 top-[56%] h-auto w-[106%] -translate-x-1/2 -translate-y-1/2 opacity-60 sm:w-[104%]"
              aria-hidden="true"
            >
              <motion.ellipse
                cx="320"
                cy="90"
                rx="292"
                ry="54"
                stroke="#2D1154"
                strokeWidth="1"
                strokeOpacity="0.46"
                transform="rotate(-7 320 90)"
                pathLength={1}
                strokeDasharray="1"
                initial={{ strokeDashoffset: 1 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18 }}
              className="font-serif text-xl font-normal italic tracking-[0.04em] text-royal sm:text-3xl"
            >
              Timeless Light, Crafted for You
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="text-royal-gradient relative z-10 mt-1 font-serif text-[clamp(4.2rem,10vw,8.2rem)] font-medium italic leading-[0.88] tracking-[-0.02em]"
            >
              Jewellery
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.38 }}
              className="mt-3 font-serif text-lg font-normal italic tracking-[0.04em] text-plum sm:text-2xl"
            >
              Select a universe below to explore our collection
            </motion.p>
          </div>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48 }}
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
            transition={{ duration: 0.8, delay: 0.56 }}
            className="mt-8 grid w-full max-w-md grid-cols-3 gap-2.5 lg:hidden"
          >
            {[
              { item: featuredRing, key: 'rings' as const, label: '01 Rings' },
              { item: featuredNecklace, key: 'necklaces' as const, label: '02 Necklaces' },
              { item: featuredEarrings, key: 'earrings' as const, label: '03 Earrings' },
            ].map(({ item, key, label }) => (
              <button
                key={key}
                onClick={() => onExplore(key)}
                className="overflow-hidden rounded-2xl border border-white/85 bg-white/80 p-1.5 text-left shadow-glass backdrop-blur-md active:scale-95"
              >
                <div className="aspect-square overflow-hidden rounded-xl bg-silk">
                  <img
                    src={item.image}
                    alt={label}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: item.objectPosition }}
                  />
                </div>
                <p className="mt-1.5 truncate px-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-plum">
                  {label}
                </p>
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT FLOATING PORTAL — NECKLACES */}
        <motion.div
          style={{ y: rightParallax, x: rightTiltX }}
          className="hidden lg:col-span-3 lg:flex lg:flex-col lg:items-end lg:gap-4"
        >
          <motion.button
            onClick={() => onExplore('necklaces')}
            style={{ y: rightTiltY }}
            initial={{ opacity: 0, x: 38, rotate: 3 }}
            animate={{ opacity: 1, x: 0, rotate: 2 }}
            transition={{ duration: 1.05, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
            className="group relative w-full max-w-[270px] overflow-hidden rounded-[2rem] border border-white/85 bg-white/70 p-2.5 text-left shadow-luxury-lg backdrop-blur-xl transition-shadow duration-500 hover:shadow-gold"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-silk">
              <img
                src={featuredNecklace.image}
                alt={featuredNecklace.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ objectPosition: featuredNecklace.objectPosition }}
              />
              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-plum/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-goldlight backdrop-blur-md">
                02 · Necklaces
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

      {/* Interactive Category Portal Dock — Click Rings / Necklaces / Earrings / etc. straight into Explore Collection */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
        className="silk-glass relative z-10 mx-auto mt-5 w-full max-w-5xl rounded-[1.75rem] p-2 sm:rounded-full"
      >
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6 sm:gap-1">
          {PORTAL_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => onExplore(cat.key)}
              className="group flex items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-left transition-all duration-300 hover:bg-plum hover:text-pearl sm:flex-col sm:items-center sm:justify-center sm:gap-0.5 sm:rounded-full sm:py-2 sm:text-center"
            >
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-champagne transition-colors group-hover:text-goldlight">
                {cat.note}
              </span>
              <span className="font-serif text-[15px] font-medium italic text-plum transition-colors group-hover:text-pearl sm:text-[16px]">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
