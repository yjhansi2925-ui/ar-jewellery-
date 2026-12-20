import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Compass,
  Download,
  Heart,
  Home,
  Maximize2,
  Minimize2,
  Moon,
  ShoppingBag,
  Sparkles,
  Sun,
  Wifi,
} from 'lucide-react';
import type { AppScreen, BagItem, CurrencyCode, MetalFinish, Product } from '../types';
import { formatPrice, METAL_META } from '../data/catalogue';
import { CurrencySelector } from './CurrencySelector';
import { ARWordmark } from './ARMonogram';

interface MobileAppShowcaseProps {
  products: Product[];
  currency: CurrencyCode;
  onChangeCurrency: (code: CurrencyCode) => void;
  wishlistIds: string[];
  bagItems: BagItem[];
  onToggleWishlist: (id: string) => void;
  onAddToBag: (product: Product, metal: MetalFinish, size: string) => void;
  onBackToWeb: () => void;
  onOpenBagDrawer: () => void;
}

export const MobileAppShowcase: React.FC<MobileAppShowcaseProps> = ({
  products,
  currency,
  onChangeCurrency,
  wishlistIds,
  bagItems,
  onToggleWishlist,
  onAddToBag,
  onBackToWeb,
  onOpenBagDrawer,
}) => {
  const [screen, setScreen] = useState<AppScreen>('discover');
  const [darkTheme, setDarkTheme] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [selectedMetal, setSelectedMetal] = useState<MetalFinish>(products[0].availableMetals[0]);
  const [ringSize, setRingSize] = useState(products[0].sizes[0]);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [bookingSent, setBookingSent] = useState(false);
  const [pwaToast, setPwaToast] = useState(false);

  const openProduct = (p: Product) => {
    setSelectedProduct(p);
    setSelectedMetal(p.availableMetals[0]);
    setRingSize(p.sizes[0]);
    setScreen('product');
  };

  const bagCount = bagItems.reduce((sum, i) => sum + i.quantity, 0);
  const filteredProducts =
    categoryFilter === 'all'
      ? products
      : products.filter((p) => p.category === categoryFilter);

  const bgSurface = darkTheme ? 'bg-midnight text-pearl' : 'bg-pearl text-plum';
  const cardSurface = darkTheme
    ? 'bg-white/[0.06] border-white/10 text-pearl'
    : 'bg-white/85 border-plum/10 text-plum';
  const mutedText = darkTheme ? 'text-mist/70' : 'text-iris';

  const phoneContent = (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden transition-colors duration-500 ${bgSurface}`}
    >
      {/* iOS-style status bar */}
      <div className="flex shrink-0 items-center justify-between px-6 pb-1.5 pt-3.5 text-[10px] font-semibold">
        <span>9:41</span>
        <div className="h-[22px] w-24 rounded-full bg-black/90" />
        <div className="flex items-center gap-1.5">
          <Wifi size={11} />
          <div className="h-2.5 w-5 rounded-[3px] border border-current p-[1px]">
            <div className="h-full w-3/4 rounded-[1.5px] bg-current" />
          </div>
        </div>
      </div>

      {/* App Header */}
      <div className="flex shrink-0 items-center justify-between px-5 py-2.5">
        {screen === 'product' ? (
          <button
            onClick={() => setScreen('discover')}
            className={`flex h-8 w-8 items-center justify-center rounded-full border ${cardSurface}`}
          >
            <ArrowLeft size={14} />
          </button>
        ) : (
          <ARWordmark size="sm" dark={darkTheme} />
        )}

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkTheme((d) => !d)}
            aria-label="Toggle app theme"
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${cardSurface}`}
          >
            {darkTheme ? <Sun size={13} className="text-goldlight" /> : <Moon size={13} />}
          </button>
          <button
            onClick={() => setScreen('bag')}
            className="relative flex h-8 w-8 items-center justify-center rounded-full bg-plum text-pearl"
          >
            <ShoppingBag size={13} />
            {bagCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-champagne px-1 text-[9px] font-bold text-midnight">
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Scrollable Screen Body */}
      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-24 pt-1">
        <AnimatePresence mode="wait">
          {/* SCREEN 1: DISCOVER */}
          {screen === 'discover' && (
            <motion.div
              key="discover"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <p className={`text-[9px] font-semibold uppercase tracking-[0.26em] ${mutedText}`}>
                Private Boutique App
              </p>
              <h2 className="mt-0.5 font-serif text-3xl font-light italic leading-tight">
                Autumn <span className={darkTheme ? 'text-champagne-gradient' : 'text-royal'}>Lumière</span>
              </h2>

              {/* Hero Card inside App */}
              <button
                onClick={() => openProduct(products[0])}
                className="group relative mt-4 block w-full overflow-hidden rounded-[1.6rem] shadow-luxury"
              >
                <div className="relative aspect-[4/4.3]">
                  <img
                    src={products[0].image}
                    alt={products[0].name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-plum backdrop-blur-md">
                    Featured Icon
                  </span>
                  <div className="absolute inset-x-4 bottom-4 text-left text-pearl">
                    <p className="font-serif text-xl italic">{products[0].name}</p>
                    <div className="mt-1 flex items-center justify-between text-[11px]">
                      <span className="text-goldlight">{products[0].carat} · VVS1</span>
                      <span className="font-medium">
                        {formatPrice(products[0].priceUSD, currency)}
                      </span>
                    </div>
                  </div>
                </div>
              </button>

              {/* Quick Categories Carousel */}
              <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
                {[
                  { key: 'all', label: 'All' },
                  { key: 'diamond-rings', label: 'Rings' },
                  { key: 'diamond-necklaces', label: 'Necklaces' },
                  { key: 'diamond-earrings', label: 'Earrings' },
                  { key: 'bracelets', label: 'Bracelets' },
                  { key: 'bridal-jewellery', label: 'Bridal' },
                  { key: 'luxury-watches', label: 'Watches' },
                ].map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => {
                      setCategoryFilter(cat.key);
                      setScreen('collections');
                    }}
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      cat.key === 'all' ? 'border-plum bg-plum text-pearl' : cardSurface
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Curated Mini Grid */}
              <div className="mt-5 flex items-center justify-between">
                <p className="font-serif text-lg italic">Curated for You</p>
                <button
                  onClick={() => setScreen('collections')}
                  className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne"
                >
                  See All
                </button>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {[products[7], products[14], products[20], products[28]].filter(Boolean).map((p) => {
                  const saved = wishlistIds.includes(p.id);
                  return (
                    <div
                      key={p.id}
                      className={`overflow-hidden rounded-2xl border p-1.5 transition-transform active:scale-95 ${cardSurface}`}
                    >
                      <div className="relative aspect-square overflow-hidden rounded-xl">
                        <img
                          src={p.image}
                          alt={p.name}
                          onClick={() => openProduct(p)}
                          className="h-full w-full cursor-pointer object-cover"
                          style={{ objectPosition: p.objectPosition }}
                        />
                        <button
                          onClick={() => onToggleWishlist(p.id)}
                          className={`absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full backdrop-blur-md ${
                            saved ? 'bg-royal text-pearl' : 'bg-white/80 text-plum'
                          }`}
                        >
                          <Heart size={11} className={saved ? 'fill-current' : ''} />
                        </button>
                      </div>
                      <button
                        onClick={() => openProduct(p)}
                        className="mt-2 block w-full px-1 pb-1 text-left"
                      >
                        <p className="truncate font-serif text-sm italic">{p.name}</p>
                        <p className={`text-[10px] ${mutedText}`}>
                          {formatPrice(p.priceUSD, currency)}
                        </p>
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* SCREEN 2: COLLECTIONS */}
          {screen === 'collections' && (
            <motion.div
              key="collections"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="font-serif text-2xl italic">The Collection</h2>
              <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-1">
                {[
                  { key: 'all', label: 'All' },
                  { key: 'diamond-rings', label: 'Rings' },
                  { key: 'diamond-necklaces', label: 'Necklaces' },
                  { key: 'diamond-earrings', label: 'Earrings' },
                  { key: 'bracelets', label: 'Bracelets' },
                  { key: 'bridal-jewellery', label: 'Bridal' },
                  { key: 'temple-jewellery', label: 'Temple' },
                  { key: 'luxury-watches', label: 'Watches' },
                ].map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => setCategoryFilter(cat.key)}
                    className={`shrink-0 rounded-full border px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] ${
                      categoryFilter === cat.key ? 'border-plum bg-plum text-pearl' : cardSurface
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="mt-4 space-y-3">
                {filteredProducts.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => openProduct(p)}
                    className={`flex w-full items-center gap-3 rounded-2xl border p-2 text-left transition-transform active:scale-[0.98] ${cardSurface}`}
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className={`text-[9px] font-semibold uppercase tracking-[0.16em] ${mutedText}`}>
                        {p.collection}
                      </p>
                      <p className="truncate font-serif text-base italic">{p.name}</p>
                      <p className="text-[11px] font-medium text-champagne">
                        {formatPrice(p.priceUSD, currency)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* SCREEN 3: PRODUCT STORY */}
          {screen === 'product' && (
            <motion.div
              key="product"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative aspect-[4/4.2] overflow-hidden rounded-[1.7rem] shadow-md">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  style={{
                    objectPosition: selectedProduct.objectPosition,
                    filter: selectedProduct.imageFilter?.[selectedMetal] ?? 'none',
                  }}
                  className="h-full w-full object-cover"
                />
                <button
                  onClick={() => onToggleWishlist(selectedProduct.id)}
                  className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md ${
                    wishlistIds.includes(selectedProduct.id)
                      ? 'bg-royal text-pearl'
                      : 'bg-white/85 text-plum'
                  }`}
                >
                  <Heart
                    size={15}
                    className={wishlistIds.includes(selectedProduct.id) ? 'fill-current' : ''}
                  />
                </button>
              </div>

              <div className="mt-4">
                <p className={`text-[9px] font-semibold uppercase tracking-[0.22em] ${mutedText}`}>
                  {selectedProduct.collection} · {selectedProduct.carat}
                </p>
                <div className="mt-1 flex items-start justify-between gap-2">
                  <h3 className="font-serif text-2xl italic leading-tight">
                    {selectedProduct.name}
                  </h3>
                  <span className="shrink-0 font-serif text-lg font-medium text-champagne">
                    {formatPrice(selectedProduct.priceUSD, currency)}
                  </span>
                </div>
                <p className={`mt-2 text-[11px] font-light leading-relaxed ${mutedText}`}>
                  {selectedProduct.description}
                </p>

                <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.2em]">
                  Metal Finish
                </p>
                <div className="mt-2 flex gap-2">
                  {selectedProduct.availableMetals.map((m) => (
                    <button
                      key={m}
                      onClick={() => setSelectedMetal(m)}
                      className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] ${
                        selectedMetal === m ? 'border-plum bg-plum text-pearl' : cardSurface
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ background: METAL_META[m].swatch }}
                      />
                      {METAL_META[m].short}
                    </button>
                  ))}
                </div>

                <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.2em]">Size</p>
                <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto pb-1">
                  {selectedProduct.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setRingSize(s)}
                      className={`shrink-0 rounded-full border px-3 py-1 text-[10px] ${
                        ringSize === s ? 'border-royal bg-royal text-pearl' : cardSurface
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => {
                    onAddToBag(selectedProduct, selectedMetal, ringSize);
                    setScreen('bag');
                  }}
                  className="glint-sweep mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-plum py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-pearl shadow-lg"
                >
                  <ShoppingBag size={13} />
                  <span>Add to Velvet Bag</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* SCREEN 4: CONCIERGE */}
          {screen === 'concierge' && (
            <motion.div
              key="concierge"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="space-y-4"
            >
              <p className={`text-[9px] font-semibold uppercase tracking-[0.26em] ${mutedText}`}>
                Private Atelier
              </p>
              <h2 className="font-serif text-3xl font-light italic">Salon Concierge</h2>

              <div className="overflow-hidden rounded-2xl border border-champagne/30 bg-midnight p-4 text-pearl">
                <p className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.22em] text-goldlight">
                  <Sparkles size={11} /> Personal Stylist
                </p>
                <p className="mt-2 font-serif text-lg italic leading-snug">
                  “Arrange a candlelit viewing in Paris, Geneva, or via private video suite.”
                </p>
                <button
                  onClick={() => setBookingSent(true)}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-goldlight px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-midnight"
                >
                  <Calendar size={11} />
                  <span>{bookingSent ? 'Requested ✓' : 'Request Viewing'}</span>
                </button>
              </div>

              <div className={`rounded-2xl border p-4 ${cardSurface}`}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em]">
                  Ring & Chain Guide
                </p>
                <div className="mt-3 space-y-2 text-[11px]">
                  {[
                    { size: '5 (US)', mm: '15.7 mm inner diameter' },
                    { size: '6 (US)', mm: '16.5 mm inner diameter' },
                    { size: '7 (US)', mm: '17.3 mm inner diameter' },
                  ].map((row) => (
                    <div
                      key={row.size}
                      className="flex justify-between border-b border-current/10 pb-1.5 last:border-0"
                    >
                      <span className="font-medium">{row.size}</span>
                      <span className={mutedText}>{row.mm}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* SCREEN 5: BAG */}
          {screen === 'bag' && (
            <motion.div
              key="bag"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <h2 className="font-serif text-2xl italic">Velvet Bag ({bagCount})</h2>
              {bagItems.length === 0 ? (
                <div className="py-12 text-center">
                  <ShoppingBag size={28} strokeWidth={1.2} className="mx-auto text-lavender" />
                  <p className="mt-3 font-serif text-xl italic">Your bag awaits</p>
                  <button
                    onClick={() => setScreen('collections')}
                    className="mt-4 rounded-full bg-plum px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-pearl"
                  >
                    Browse Pieces
                  </button>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {bagItems.map((item, idx) => {
                    const p = products.find((x) => x.id === item.productId);
                    if (!p) return null;
                    return (
                      <div
                        key={idx}
                        className={`flex items-center gap-3 rounded-2xl border p-2.5 ${cardSurface}`}
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-14 w-14 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-sm italic">{p.name}</p>
                          <p className={`text-[10px] ${mutedText}`}>
                            {METAL_META[item.metal].short} · Qty {item.quantity}
                          </p>
                        </div>
                        <span className="font-serif text-sm text-champagne">
                          {formatPrice(p.priceUSD * item.quantity, currency)}
                        </span>
                      </div>
                    );
                  })}
                  <button
                    onClick={onOpenBagDrawer}
                    className="mt-2 w-full rounded-full bg-plum py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-pearl"
                  >
                    Open Full Checkout
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Native Floating Bottom Tab Bar inside Phone */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-3.5 pt-2">
        <div
          className={`pointer-events-auto flex items-center justify-around rounded-full border px-2 py-2 shadow-luxury backdrop-blur-xl ${
            darkTheme
              ? 'border-white/15 bg-midnight/90 text-mist'
              : 'border-white/90 bg-white/90 text-iris'
          }`}
        >
          {[
            { id: 'discover' as AppScreen, icon: Home, label: 'Home' },
            { id: 'collections' as AppScreen, icon: Compass, label: 'Shop' },
            { id: 'concierge' as AppScreen, icon: Sparkles, label: 'Salon' },
            { id: 'bag' as AppScreen, icon: ShoppingBag, label: 'Bag' },
          ].map(({ id, icon: Icon, label }) => {
            const active = screen === id || (screen === 'product' && id === 'collections');
            return (
              <button
                key={id}
                onClick={() => setScreen(id)}
                className={`relative flex flex-col items-center gap-0.5 px-3 py-1 transition-colors ${
                  active ? (darkTheme ? 'text-goldlight' : 'text-plum') : ''
                }`}
              >
                <Icon size={16} strokeWidth={active ? 2 : 1.5} />
                <span className="text-[8px] font-semibold uppercase tracking-[0.12em]">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-[60] flex flex-col bg-midnight">
        <div className="flex items-center justify-between px-4 py-2 text-pearl">
          <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-goldlight">
            AR App — Fullscreen Mode
          </span>
          <button
            onClick={() => setFullscreen(false)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-[10px] uppercase tracking-[0.18em]"
          >
            <Minimize2 size={12} /> Exit
          </button>
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 overflow-hidden sm:my-2 sm:rounded-[2.4rem] sm:border sm:border-white/20">
          {phoneContent}
        </div>
      </div>
    );
  }

  return (
    <section className="silk-canvas relative min-h-screen overflow-hidden px-4 pb-24 pt-28 md:px-8">
      <div className="pointer-events-none absolute -left-24 top-28 h-[420px] w-[420px] rounded-full bg-lavender/45 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-[420px] w-[420px] rounded-full bg-goldlight/30 blur-[110px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Studio Controls */}
        <div className="lg:col-span-5">
          <button
            onClick={onBackToWeb}
            className="inline-flex items-center gap-2 rounded-full border border-plum/15 bg-white/75 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-plum backdrop-blur-md transition-colors hover:bg-white"
          >
            <ArrowLeft size={12} /> Back to Web Storefront
          </button>

          <h1 className="mt-6 font-serif text-5xl font-light italic leading-[0.98] text-plum sm:text-6xl">
            The Mobile <span className="text-royal">Boutique App</span>
          </h1>
          <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-iris">
            Designed as an installable Progressive Web App with native-style bottom navigation,
            live theme switching, synced shopping bag & wishlist, and tactile gesture polish.
          </p>

          {/* Interactive Screen Jumpers */}
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:max-w-md">
            {[
              { id: 'discover' as AppScreen, label: 'Discover Feed' },
              { id: 'collections' as AppScreen, label: 'Collections' },
              { id: 'product' as AppScreen, label: 'Product Story' },
              { id: 'concierge' as AppScreen, label: 'Salon Concierge' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setScreen(item.id)}
                className={`rounded-2xl border px-4 py-3 text-left text-xs font-medium transition-all ${
                  screen === item.id
                    ? 'border-plum bg-plum text-pearl shadow-luxury'
                    : 'border-white/80 bg-white/75 text-plum hover:border-champagne'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Theme + Fullscreen + PWA */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              onClick={() => setDarkTheme((d) => !d)}
              className="inline-flex items-center gap-2 rounded-full border border-plum/15 bg-white/80 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-plum transition-colors hover:bg-white"
            >
              {darkTheme ? <Sun size={13} /> : <Moon size={13} />}
              <span>{darkTheme ? 'Pearl Light' : 'Midnight Theme'}</span>
            </button>

            <button
              onClick={() => setFullscreen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-pearl transition-colors hover:bg-royal"
            >
              <Maximize2 size={13} />
              <span>Fullscreen App</span>
            </button>

            <button
              onClick={() => setPwaToast(true)}
              className="inline-flex items-center gap-2 rounded-full border border-champagne/60 bg-goldlight/25 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-royal transition-colors hover:bg-goldlight/45"
            >
              <Download size={13} />
              <span>Install PWA</span>
            </button>

            <CurrencySelector
              currency={currency}
              onChangeCurrency={onChangeCurrency}
              variant="card"
              align="left"
            />
          </div>

          <AnimatePresence>
            {pwaToast && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 max-w-md rounded-2xl border border-champagne/40 bg-white/80 p-3 text-xs text-iris backdrop-blur-md"
              >
                Open the live deployed URL on iOS Safari or Android Chrome and tap{' '}
                <strong className="text-plum">Add to Home Screen</strong>—AR ships with a full
                web manifest & offline service worker.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Right Floating iPhone Studio Pedestal */}
        <div className="flex flex-col items-center justify-center lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Outer brushed champagne-plum frame */}
            <div className="relative h-[680px] w-[334px] rounded-[3.2rem] bg-gradient-to-br from-[#3B2163] via-midnight to-[#24133D] p-[11px] shadow-phone sm:h-[710px] sm:w-[350px]">
              <div className="h-full w-full overflow-hidden rounded-[2.6rem] border border-white/10">
                {phoneContent}
              </div>
            </div>

            {/* Marble pedestal glow */}
            <div className="mx-auto mt-6 h-5 w-64 rounded-full bg-plum/20 blur-xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
