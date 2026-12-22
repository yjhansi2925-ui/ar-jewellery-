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
  { key: 'gold-bangles', label: 'Bangles', note: '22K & Pavé' },
  { key: 'diamond-rings', label: 'Rings', note: 'Solitaires' },
  { key: 'diamond-necklaces', label: 'Necklaces', note: 'Pendants' },
  { key: 'diamond-earrings', label: 'Earrings', note: 'Drops & Studs' },
  { key: 'bridal-jewellery', label: 'Bridal', note: 'Indian & Temple' },
  { key: 'luxury-watches', label: 'Watches', note: 'Swiss Horology' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredRing,
  featuredNecklace,
  currency,
  onExplore,
  onOpenApp,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const leftParallax = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const rightParallax = useTransform(scrollYProgress, [0, 1], [0, 62]);
  const centerParallax = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const centerOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.25]);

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
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-4 pb-8 pt-24 md:px-8 md:pb-10 md:pt-28"
      style={{
        background: `
          radial-gradient(65% 58% at 12% 28%, rgba(45, 17, 84, 0.14) 0%, rgba(205, 184, 238, 0.44) 38%, transparent 72%),
          radial-gradient(60% 56% at 88% 26%, rgba(30, 11, 56, 0.22) 0%, rgba(201, 164, 108, 0.22) 42%, transparent 74%),
          radial-gradient(55% 45% at 50% 55%, rgba(255, 250, 244, 0.94) 0%, rgba(242, 236, 249, 0.65) 55%, rgba(226, 212, 242, 0.85) 100%),
          linear-gradient(160deg, #EFE7F7 0%, #FAF7FC 48%, #E9DFF3 100%)
        `,
      }}
    >
      {/* Rich jewellery-shaded velvet & champagne lighting orbs (animated aurora) */}
      <div className="animate-hero-aurora pointer-events-none absolute -left-28 top-10 h-[520px] w-[520px] rounded-full bg-royal/20 blur-[130px]" />
      <div
        className="animate-hero-aurora pointer-events-none absolute -right-24 top-8 h-[540px] w-[540px] rounded-full bg-plum/20 blur-[140px]"
        style={{ animationDelay: '-4s' }}
      />
      <div
        className="animate-hero-aurora pointer-events-none absolute bottom-0 left-1/2 h-[320px] w-[780px] -translate-x-1/2 rounded-full bg-champagne/30 blur-[120px]"
        style={{ animationDelay: '-2s' }}
      />

      {/* Sweeping diagonal champagne sunlight beam */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-hero-beam absolute -top-1/2 left-0 h-[200%] w-64 bg-gradient-to-r from-transparent via-goldlight/45 to-transparent blur-2xl"
        />
      </div>

      {/* Concentric pulsing aura rings behind the AR monogram */}
      <div className="pointer-events-none absolute left-1/2 top-[44%] h-[360px] w-[360px] rounded-full border border-champagne/35 animate-ring-pulse sm:h-[460px] sm:w-[460px]" />
      <div
        className="pointer-events-none absolute left-1/2 top-[44%] h-[420px] w-[420px] rounded-full border border-royal/15 animate-ring-pulse sm:h-[540px] sm:w-[540px]"
        style={{ animationDelay: '2.4s' }}
      />

      {/* Soft top-to-bottom jewellery shadow vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 80% at 50% 45%, transparent 52%, rgba(24, 9, 46, 0.14) 100%)',
        }}
      />

      {/* Delicate silk ribbon hairlines */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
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
          animate={{ strokeDashoffset: 0, opacity: 0.7 }}
          transition={{ duration: 2.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="silkLine1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.3" stopColor="#C9A46C" stopOpacity="0.6" />
            <stop offset="0.65" stopColor="#2D1154" stopOpacity="0.35" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silkLine2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#C9A46C" stopOpacity="0.45" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Ambient diamond sparkles */}
      <SparkleCanvas />

      {/* Main Opening Stage — Modern Muses Wearing Jewellery flanking sculpted AR Monogram */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 py-4 lg:grid-cols-12 lg:gap-4">
        {/* LEFT FLOATING MODERN MUSE — Pearl Silk & Diamond Halo Suite */}
        <motion.div
          style={{ y: leftParallax, x: leftTiltX }}
          className="hidden lg:col-span-3 lg:flex lg:flex-col lg:items-start"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.button
              onClick={() => onExplore('diamond-necklaces')}
              style={{ y: leftTiltY }}
              initial={{ opacity: 0, x: -40, rotate: -3 }}
              animate={{ opacity: 1, x: 0, rotate: -2.2 }}
              transition={{ duration: 1.0, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
              className="group relative w-full max-w-[290px] overflow-hidden rounded-[2.1rem] border border-white/85 bg-white/65 p-2 text-left shadow-[0_36px_80px_-18px_rgba(30,11,56,0.34)] backdrop-blur-xl transition-shadow duration-500 hover:shadow-[0_40px_90px_-15px_rgba(201,164,108,0.45)]"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.65rem] bg-plum/10">
                <img
                  src="./images/hero-muse-light.jpg"
                  alt="Modern muse wearing pear diamond halo necklace, earrings and solitaire ring"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                {/* Velvet bottom jewellery shade for crisp text legibility */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/15 to-transparent" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/40 bg-white/85 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-plum backdrop-blur-md">
                  <Sparkles size={10} className="text-champagne" /> Worn in Light
                </span>
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-pearl">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-goldlight">
                      Necklaces & Drops
                    </p>
                    <p className="font-serif text-xl italic leading-tight">
                      {featuredNecklace.name}
                    </p>
                    <p className="mt-0.5 text-[10px] text-mist/85">Explore Collection →</p>
                  </div>
                  <span className="font-serif text-base font-medium text-goldlight">
                    {formatPrice(featuredNecklace.priceUSD, currency)}
                  </span>
                </div>
              </div>
            </motion.button>
          </motion.div>

          {/* Floating mini jewellery preview pill — Bangles */}
          <motion.button
            onClick={() => onExplore('gold-bangles')}
            initial={{ opacity: 0.9, y: 10 }}
            animate={{ opacity: 1, y: [0, -5, 0] }}
            transition={{
              opacity: { duration: 0.45 },
              y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
            }}
            whileHover={{ scale: 1.05 }}
            className="silk-glass relative z-20 mt-3.5 ml-6 inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 shadow-luxury transition-colors hover:border-champagne"
          >
            <img
              src="./images/bangles-rosegold-pave.jpg"
              alt="Pavé bangles"
              className="h-9 w-9 rounded-full object-cover"
            />
            <span className="text-left leading-tight">
              <span className="block font-serif text-sm italic text-plum">Pavé Bangles</span>
              <span className="block text-[9px] uppercase tracking-[0.16em] text-iris">
                New Drop
              </span>
            </span>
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
            className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.38em] text-plum/75 sm:text-[11px]"
          >
            <span className="h-px w-8 bg-champagne/80 sm:w-12" />
            <span>Paris · Geneva · Jaipur</span>
            <span className="h-px w-8 bg-champagne/80 sm:w-12" />
          </motion.div>

          {/* Bespoke Interlocked AR Sculptural Artwork */}
          <motion.div
            style={{ x: crestTiltX, y: crestTiltY }}
            initial={{ opacity: 0, scale: 0.88, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-2 w-full max-w-[330px] sm:max-w-[430px]"
          >
            <ARHeroSculpture className="h-auto w-full drop-shadow-[0_22px_40px_rgba(30,11,56,0.2)]" />
          </motion.div>

          {/* Editorial Title */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="text-royal-gradient font-serif text-[clamp(2.9rem,6.3vw,4.9rem)] font-normal italic leading-[0.98] tracking-[-0.015em]"
          >
            Fine Jewellery
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34 }}
            className="mt-3 max-w-lg text-sm font-light leading-relaxed text-plum/80 sm:text-[15px]"
          >
            Modern heirlooms worn with effortless grace—diamonds, South Sea pearls, and sculpted
            gold shaded in velvet plum and champagne light.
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
              className="glint-sweep group inline-flex items-center gap-3 rounded-full bg-plum px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-pearl shadow-luxury-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-royal"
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

          {/* Mobile/Tablet Modern Muses Wearing Jewellery */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.54 }}
            className="mt-8 grid w-full max-w-md grid-cols-2 gap-3 lg:hidden"
          >
            <button
              onClick={() => onExplore('diamond-necklaces')}
              className="group relative overflow-hidden rounded-[1.5rem] border border-white/80 bg-white/70 p-1.5 text-left shadow-luxury backdrop-blur-md"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.2rem]">
                <img
                  src="./images/hero-muse-light.jpg"
                  alt="Modern muse wearing pear diamond necklace"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
                <div className="absolute inset-x-3 bottom-3 text-pearl">
                  <p className="text-[8px] uppercase tracking-[0.2em] text-goldlight">Necklaces</p>
                  <p className="font-serif text-sm italic">Pear Halo Suite</p>
                </div>
              </div>
            </button>
            <button
              onClick={() => onExplore('bracelets')}
              className="group relative overflow-hidden rounded-[1.5rem] border border-white/80 bg-midnight/80 p-1.5 text-left shadow-luxury backdrop-blur-md"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.2rem]">
                <img
                  src="./images/hero-muse-dark.jpg"
                  alt="Modern muse wearing diamond bracelets and solitaire ring"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-transparent to-transparent" />
                <div className="absolute inset-x-3 bottom-3 text-pearl">
                  <p className="text-[8px] uppercase tracking-[0.2em] text-goldlight">After Dark</p>
                  <p className="font-serif text-sm italic">Tennis & Solitaire</p>
                </div>
              </div>
            </button>
          </motion.div>
        </motion.div>

        {/* RIGHT FLOATING MODERN MUSE — Midnight Plum Silk & Tennis Bracelets */}
        <motion.div
          style={{ y: rightParallax, x: rightTiltX }}
          className="hidden lg:col-span-3 lg:flex lg:flex-col lg:items-end"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.button
              onClick={() => onExplore('diamond-rings')}
              style={{ y: rightTiltY }}
              initial={{ opacity: 0, x: 40, rotate: 3 }}
              animate={{ opacity: 1, x: 0, rotate: 2.2 }}
              transition={{ duration: 1.0, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
              className="group relative w-full max-w-[290px] overflow-hidden rounded-[2.1rem] border border-champagne/40 bg-midnight/85 p-2 text-left shadow-[0_38px_85px_-16px_rgba(19,7,36,0.48)] backdrop-blur-xl transition-shadow duration-500 hover:shadow-[0_40px_90px_-15px_rgba(201,164,108,0.45)]"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.65rem] bg-midnight">
                <img
                  src="./images/hero-muse-dark.jpg"
                  alt="Modern muse wearing stacked diamond tennis bracelets, emerald-cut ring and pendant"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                {/* Deep aubergine jewellery shading gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/15 to-transparent" />
                <span className="absolute right-3 top-3 rounded-full border border-champagne/50 bg-midnight/75 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-goldlight backdrop-blur-md">
                  After Midnight
                </span>
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-pearl">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-goldlight">
                      Rings & Bracelets
                    </p>
                    <p className="font-serif text-xl italic leading-tight">
                      {featuredRing.name}
                    </p>
                    <p className="mt-0.5 text-[10px] text-mist/85">Explore Collection →</p>
                  </div>
                  <span className="font-serif text-base font-medium text-goldlight">
                    {formatPrice(featuredRing.priceUSD, currency)}
                  </span>
                </div>
              </div>
            </motion.button>
          </motion.div>

          {/* Floating mini jewellery preview pill — Oval Halo Ring */}
          <motion.button
            onClick={() => onExplore('engagement-rings')}
            initial={{ opacity: 0.9, y: 10 }}
            animate={{ opacity: 1, y: [0, -5, 0] }}
            transition={{
              opacity: { duration: 0.45 },
              y: { duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
            }}
            whileHover={{ scale: 1.05 }}
            className="silk-glass relative z-20 mt-3.5 mr-6 inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 shadow-luxury transition-colors hover:border-champagne"
          >
            <img
              src="./images/ring-oval-halo.jpg"
              alt="Oval Halo Engagement Ring"
              className="h-9 w-9 rounded-full object-cover"
            />
            <span className="text-left leading-tight">
              <span className="block font-serif text-sm italic text-plum">Halo Solitaires</span>
              <span className="block text-[9px] uppercase tracking-[0.16em] text-iris">
                GIA Certified
              </span>
            </span>
          </motion.button>
        </motion.div>
      </div>

      {/* Clean Luxury Category Portal Bar */}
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
