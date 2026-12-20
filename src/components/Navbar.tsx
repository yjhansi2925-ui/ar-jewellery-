import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Search, ShoppingBag, Smartphone, Globe } from 'lucide-react';
import type { CurrencyCode, ViewMode } from '../types';
import { StarGlyph } from './StarGlyph';

interface NavbarProps {
  viewMode: ViewMode;
  onChangeView: (mode: ViewMode) => void;
  currency: CurrencyCode;
  onChangeCurrency: (c: CurrencyCode) => void;
  wishlistCount: number;
  bagCount: number;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onOpenSearch: () => void;
  onNavigateSection: (id: string) => void;
}

const CURRENCIES: CurrencyCode[] = ['USD', 'EUR', 'INR'];

export const Navbar: React.FC<NavbarProps> = ({
  viewMode,
  onChangeView,
  currency,
  onChangeCurrency,
  wishlistCount,
  bagCount,
  onOpenWishlist,
  onOpenBag,
  onOpenSearch,
  onNavigateSection,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nextCurrency = () => {
    const idx = CURRENCIES.indexOf(currency);
    onChangeCurrency(CURRENCIES[(idx + 1) % CURRENCIES.length]);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? 'px-3 pt-3 md:px-6' : 'px-4 pt-4 md:px-8 md:pt-5'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 transition-all duration-500 md:px-6 ${
          scrolled
            ? 'silk-glass h-14 shadow-luxury'
            : 'h-16 border border-white/55 bg-white/45 backdrop-blur-xl'
        }`}
      >
        {/* Brand */}
        <button
          onClick={() => {
            onChangeView('web');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex items-center gap-2 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-plum text-goldlight transition-transform duration-500 group-hover:rotate-45">
            <StarGlyph size={14} />
          </span>
          <span className="font-serif text-2xl font-medium italic tracking-[0.06em] text-plum">
            Calysse
          </span>
        </button>

        {/* Center Nav links (Desktop) */}
        <nav className="hidden items-center gap-6 lg:flex">
          {[
            { label: 'Collections', id: 'collections' },
            { label: 'Nocturne', id: 'nocturne' },
            { label: 'Atelier', id: 'atelier' },
            { label: 'Lookbook', id: 'lookbook' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                if (viewMode !== 'web') onChangeView('web');
                window.setTimeout(() => onNavigateSection(item.id), viewMode !== 'web' ? 120 : 0);
              }}
              className="group relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-iris transition-colors hover:text-plum"
            >
              {item.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-champagne transition-transform duration-300 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 md:gap-2.5">
          {/* Web / App Switcher */}
          <div className="hidden items-center rounded-full border border-plum/10 bg-silk/80 p-1 sm:flex">
            <button
              onClick={() => onChangeView('web')}
              className={`relative flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                viewMode === 'web' ? 'text-pearl' : 'text-iris hover:text-plum'
              }`}
            >
              {viewMode === 'web' && (
                <motion.span
                  layoutId="nav-mode-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-plum"
                />
              )}
              <Globe size={12} className="relative z-10" />
              <span className="relative z-10">Web</span>
            </button>
            <button
              onClick={() => onChangeView('app')}
              className={`relative flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                viewMode === 'app' ? 'text-pearl' : 'text-iris hover:text-plum'
              }`}
            >
              {viewMode === 'app' && (
                <motion.span
                  layoutId="nav-mode-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-plum"
                />
              )}
              <Smartphone size={12} className="relative z-10" />
              <span className="relative z-10">App</span>
            </button>
          </div>

          <button
            onClick={nextCurrency}
            title="Switch currency"
            className="hidden h-9 items-center rounded-full border border-plum/10 bg-white/70 px-3 text-[10px] font-semibold tracking-[0.16em] text-plum transition-colors hover:border-champagne/60 hover:bg-white md:flex"
          >
            {currency}
          </button>

          <button
            onClick={onOpenSearch}
            aria-label="Search creations"
            className="flex h-9 w-9 items-center justify-center rounded-full text-plum transition-colors hover:bg-mist/60"
          >
            <Search size={17} strokeWidth={1.6} />
          </button>

          <button
            onClick={onOpenWishlist}
            aria-label="Saved pieces"
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-plum transition-colors hover:bg-mist/60"
          >
            <Heart size={17} strokeWidth={1.6} />
            {wishlistCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-royal px-1 text-[9px] font-semibold text-pearl">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenBag}
            aria-label="Shopping bag"
            className="glint-sweep flex h-9 items-center gap-2 rounded-full bg-plum px-3.5 text-pearl transition-all hover:bg-royal md:px-4"
          >
            <ShoppingBag size={14} strokeWidth={1.7} />
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.16em] sm:inline">
              Bag
            </span>
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-champagne/25 px-1.5 text-[10px] font-semibold text-goldlight">
              {bagCount}
            </span>
          </button>
        </div>
      </div>
    </motion.header>
  );
};
