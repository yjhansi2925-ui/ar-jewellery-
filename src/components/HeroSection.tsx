import React, { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Play, Palette, Sparkles, Smartphone } from 'lucide-react';
import { DiamondOutline, StarGlyph } from './StarGlyph';
import { ARMonogram } from './ARMonogram';
import { SparkleCanvas } from './SparkleCanvas';
import type { CurrencyCode, Product } from '../types';
import { formatPrice } from '../data/catalogue';

interface HeroSectionProps {
  featuredRing: Product;
  featuredNecklace: Product;
  currency: CurrencyCode;
  onExplore: () => void;
  onOpenApp: () => void;
  onQuickView: (product: Product) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredRing,
  featuredNecklace,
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
  const leftParallax = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const rightParallax = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const centerParallax = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const centerOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  // Pointer micro-parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 90, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 90, damping: 18 });

  const leftTiltX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const leftTiltY = useTransform(springY, [-0.5, 0.5], [-10, 10]);
  const rightTiltX = useTransform(springX, [-0.5, 0.5], [14, -14]);
  const rightTiltY = useTransform(springY, [-0.5, 0.5], [10, -10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="silk-canvas relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-10 pt-24 md:px-8 md:pt-28"
    >
      {/* Flowing ambient silk blur orbs */}
      <div className="pointer-events-none absolute -left-24 top-16 h-[420px] w-[420px] rounded-full bg-lavender/45 blur-[110px]" />
      <div className="pointer-events-none absolute -right-28 top-12 h-[480px] w-[480px] rounded-full bg-[#D9C7F2]/55 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[620px] -translate-x-1/2 rounded-full bg-goldlight/25 blur-[100px]" />

      {/* Subtle animated silk ribbon arcs */}
      <svg
        viewBox="0 0 1440 700"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <motion.path
          d="M-80 180 C 260 60, 420 340, 760 220 C 1060 115, 1260 290, 1520 140"
          stroke="url(#silkLine1)"
          strokeWidth="1.2"
          pathLength={1}
          strokeDasharray="1"
          initial={{ strokeDashoffset: 1, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M-100 540 C 280 420, 560 640, 920 480 C 1180 365, 1340 460, 1560 360"
          stroke="url(#silkLine2)"
          strokeWidth="1"
          pathLength={1}
          strokeDasharray="1"
          initial={{ strokeDashoffset: 1, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 0.7 }}
          transition={{ duration: 2.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="silkLine1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.3" stopColor="#B89AD9" stopOpacity="0.65" />
            <stop offset="0.65" stopColor="#C9A46C" stopOpacity="0.45" />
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

      {/* Main Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 py-6 lg:grid-cols-12 lg:gap-4">
        {/* LEFT FLOATING JEWELLERY FRAME (Velvet Ring Box) */}
        <motion.div
          style={{ y: leftParallax, x: leftTiltX }}
          className="hidden lg:col-span-3 lg:flex lg:flex-col lg:items-start"
        >
          <motion.button
            onClick={() => onQuickView(featuredRing)}
            style={{ y: leftTiltY }}
            initial={{ opacity: 0, x: -38, rotate: -3 }}
            animate={{ opacity: 1, x: 0, rotate: -2.2 }}
            transition={{ duration: 1.05, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
            className="group relative w-full max-w-[275px] overflow-hidden rounded-[2rem] border border-white/80 bg-white/65 p-2.5 text-left shadow-luxury-lg backdrop-blur-xl transition-shadow duration-500 hover:shadow-gold"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-silk">
              <img
                src={featuredRing.image}
                alt={featuredRing.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-plum backdrop-blur-md">
                <StarGlyph size={9} className="text-champagne" /> Icon
              </span>
            </div>
            <div className="flex items-end justify-between px-2 pb-1.5 pt-3.5">
              <div>
                <p className="font-serif text-lg italic leading-tight text-plum">
                  {featuredRing.name}
                </p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-iris">
                  {featuredRing.carat} · VVS1
                </p>
              </div>
              <span className="font-serif text-base font-medium text-royal">
                {formatPrice(featuredRing.priceUSD, currency)}
              </span>
            </div>
          </motion.button>
        </motion.div>

        {/* CENTERPIECE EDITORIAL TYPOGRAPHY */}
        <motion.div
          style={{ y: centerParallax, opacity: centerOpacity }}
          className="relative z-20 flex flex-col items-center text-center lg:col-span-6"
        >
          {/* Top hairline eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.34em] text-iris sm:text-[11px]"
          >
            <span className="h-px w-8 bg-plum/25 sm:w-12" />
            <span>Paris · Geneva · Jaipur</span>
            <span className="h-px w-8 bg-plum/25 sm:w-12" />
          </motion.div>

          {/* Soft lavender pill badge with bespoke AR monogram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-lavender/70 bg-white/65 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-royal shadow-glass backdrop-blur-md"
          >
            <ARMonogram size={22} strokeColor="#1E0B38" accentColor="#C9A46C" />
            <span>AR · Maison Haute Joaillerie</span>
            <StarGlyph size={10} className="text-champagne" />
          </motion.div>

          {/* Monumental Title with Sweeping Orbital Ellipse */}
          <div className="relative mt-6 w-full max-w-2xl py-2">
            {/* Diamond outline ornament (echoing challenge poster) */}
            <motion.div
              initial={{ opacity: 0, rotate: -14, scale: 0.7 }}
              animate={{ opacity: 1, rotate: -8, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-[4%] top-[6%] hidden text-royal/75 sm:block"
            >
              <DiamondOutline size={44} />
            </motion.div>

            {/* Right four-point hero sparkle */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: [1, 1.25, 1] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.35 },
                scale: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute right-[5%] top-[18%] hidden text-plum sm:block"
            >
              <StarGlyph size={28} />
            </motion.div>

            {/* Orbital elliptical hairline wrapping around "Jewellery" */}
            <svg
              viewBox="0 0 640 180"
              fill="none"
              className="pointer-events-none absolute left-1/2 top-[54%] h-auto w-[108%] -translate-x-1/2 -translate-y-1/2 opacity-60 sm:w-[104%]"
              aria-hidden="true"
            >
              <motion.ellipse
                cx="320"
                cy="90"
                rx="292"
                ry="54"
                stroke="#2D1154"
                strokeWidth="1"
                strokeOpacity="0.48"
                transform="rotate(-7 320 90)"
                pathLength={1}
                strokeDasharray="1"
                initial={{ strokeDashoffset: 1 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-2xl font-normal italic tracking-[0.02em] text-royal sm:text-4xl"
            >
              Crafted in Light, Draped in Silk
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="text-royal-gradient relative z-10 mt-1 font-serif text-[clamp(4.4rem,10.5vw,8.6rem)] font-medium italic leading-[0.88] tracking-[-0.02em]"
            >
              Jewellery
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-serif text-xl font-normal italic tracking-[0.03em] text-plum sm:text-3xl"
            >
              The Autumn Lumière Collection
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-lg text-sm font-light leading-relaxed text-iris sm:text-[15px]"
          >
            Heirloom solitaires, pear-cut halos, and South Sea pearls imagined for both
            editorial web discovery and a tactile mobile boutique experience.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <button
              onClick={onExplore}
              className="glint-sweep group inline-flex items-center gap-3 rounded-full bg-plum px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-pearl shadow-luxury transition-all duration-300 hover:-translate-y-0.5 hover:bg-royal hover:shadow-luxury-lg"
            >
              <span>Explore Collection</span>
              <ArrowRight
                size={15}
                className="text-goldlight transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <button
              onClick={onOpenApp}
              className="group inline-flex items-center gap-2.5 rounded-full border border-plum/20 bg-white/75 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-plum backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne hover:bg-white hover:shadow-glass"
            >
              <Play size={12} className="fill-royal text-royal" />
              <span>Preview Mobile App</span>
            </button>
          </motion.div>

          {/* Mobile/Tablet Mini Showcase Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.6 }}
            className="mt-8 grid w-full max-w-md grid-cols-2 gap-3 lg:hidden"
          >
            {[featuredRing, featuredNecklace].map((item) => (
              <button
                key={item.id}
                onClick={() => onQuickView(item)}
                className="overflow-hidden rounded-2xl border border-white/80 bg-white/75 p-1.5 text-left shadow-glass backdrop-blur-md"
              >
                <div className="aspect-square overflow-hidden rounded-xl bg-silk">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: item.objectPosition }}
                  />
                </div>
                <p className="mt-2 truncate px-1 font-serif text-sm italic text-plum">{item.name}</p>
                <p className="px-1 pb-1 text-[10px] font-medium text-iris">
                  {formatPrice(item.priceUSD, currency)}
                </p>
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT FLOATING JEWELLERY FRAME (Pear Halo Necklace) */}
        <motion.div
          style={{ y: rightParallax, x: rightTiltX }}
          className="hidden lg:col-span-3 lg:flex lg:flex-col lg:items-end"
        >
          <motion.button
            onClick={() => onQuickView(featuredNecklace)}
            style={{ y: rightTiltY }}
            initial={{ opacity: 0, x: 38, rotate: 3 }}
            animate={{ opacity: 1, x: 0, rotate: 2 }}
            transition={{ duration: 1.05, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
            className="group relative w-full max-w-[275px] overflow-hidden rounded-[2rem] border border-white/80 bg-white/65 p-2.5 text-left shadow-luxury-lg backdrop-blur-xl transition-shadow duration-500 hover:shadow-gold"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-silk">
              <img
                src={featuredNecklace.image}
                alt={featuredNecklace.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ objectPosition: featuredNecklace.objectPosition }}
              />
              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-plum/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-goldlight backdrop-blur-md">
                New Season
              </span>
            </div>
            <div className="flex items-end justify-between px-2 pb-1.5 pt-3.5">
              <div>
                <p className="font-serif text-lg italic leading-tight text-plum">
                  {featuredNecklace.name}
                </p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-iris">
                  {featuredNecklace.carat} · IF
                </p>
              </div>
              <span className="font-serif text-base font-medium text-royal">
                {formatPrice(featuredNecklace.priceUSD, currency)}
              </span>
            </div>
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom Floating Value Highlights Glass Bar (echoing the challenge banner) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="silk-glass relative z-10 mx-auto mt-4 grid w-full max-w-4xl grid-cols-1 divide-y divide-plum/10 rounded-[1.75rem] px-2 py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:rounded-full sm:py-3"
      >
        {[
          {
            icon: Palette,
            eyebrow: 'Art Direction',
            label: 'Silk & Pearl UI',
          },
          {
            icon: Sparkles,
            eyebrow: 'Creative Motion',
            label: '60fps Specular Craft',
          },
          {
            icon: Smartphone,
            eyebrow: 'Web + Mobile',
            label: 'Installable App Boutique',
          },
        ].map(({ icon: Icon, eyebrow, label }) => (
          <div key={label} className="flex items-center justify-center gap-3 px-4 py-2.5 sm:py-1">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lavender/40 text-royal">
              <Icon size={16} strokeWidth={1.7} />
            </span>
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-[0.16em] text-iris">{eyebrow}</p>
              <p className="text-xs font-semibold text-plum">{label}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};
