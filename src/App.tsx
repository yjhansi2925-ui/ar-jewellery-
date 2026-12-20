import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUpRight, Check, LayoutGrid, Rows3, Sparkles } from 'lucide-react';
import { CATEGORIES, CURRENCY_RATES, PRODUCTS } from './data/catalogue';
import type { BagItem, CategoryKey, CurrencyCode, MetalFinish, Product, ViewMode } from './types';
import { SilkPreloader } from './components/SilkPreloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { NocturneSpotlight } from './components/NocturneSpotlight';
import { AtelierStory } from './components/AtelierStory';
import { LookbookPress } from './components/LookbookPress';
import { QuickViewDrawer } from './components/QuickViewDrawer';
import {
  BagDrawer,
  BookingModal,
  SearchOverlay,
  WishlistDrawer,
} from './components/BagAndWishlistDrawers';
import { PinterestImportModal } from './components/PinterestImportModal';
import { MobileAppShowcase } from './components/MobileAppShowcase';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Footer } from './components/Footer';
import { StarGlyph } from './components/StarGlyph';

const PINTEREST_STORAGE_KEY = 'ar-pinterest-jewellery-v1';

const CATEGORY_TABS: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'All Creations' },
  { key: 'rings', label: 'Rings' },
  { key: 'necklaces', label: 'Necklaces' },
  { key: 'earrings', label: 'Earrings' },
  { key: 'bracelets', label: 'Bracelets' },
  { key: 'bridal', label: 'Bridal' },
  { key: 'high-jewellery', label: 'High Jewellery' },
];

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('web');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');

  const [wishlistIds, setWishlistIds] = useState<string[]>(['celeste-solitaire']);
  const [bagItems, setBagItems] = useState<BagItem[]>([
    { productId: 'aurora-pear-necklace', metal: 'champagne', size: '18 in', quantity: 1 },
  ]);

  const [pinterestPins, setPinterestPins] = useState<Product[]>(() => {
    try {
      const saved = window.localStorage.getItem(PINTEREST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Product[]) : [];
    } catch {
      return [];
    }
  });
  const [pinterestOpen, setPinterestOpen] = useState(false);
  const [masonryMode, setMasonryMode] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(PINTEREST_STORAGE_KEY, JSON.stringify(pinterestPins));
    } catch {
      // ignore storage quota errors for large uploads
    }
  }, [pinterestPins]);

  const allProducts = useMemo(
    () => [...pinterestPins, ...PRODUCTS],
    [pinterestPins]
  );

  const handleAddPinterestPins = (pins: Product[]) => {
    setPinterestPins((prev) => [...pins, ...prev]);
    if (pins[0]) setActiveCategory(pins[0].category);
    showToast(
      pins.length === 1
        ? `Imported "${pins[0].name}" from Pinterest`
        : `Imported ${pins.length} Pinterest jewellery pins`
    );
  };

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewMetal, setQuickViewMetal] = useState<MetalFinish | undefined>(undefined);
  const [bagOpen, setBagOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  };

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from saved curation' : 'Saved to your private wishlist');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const addToBag = (product: Product, metal: MetalFinish, size?: string, engraving?: string) => {
    const finalSize = size ?? product.sizes[0];
    setBagItems((prev) => {
      const existingIdx = prev.findIndex(
        (i) =>
          i.productId === product.id &&
          i.metal === metal &&
          i.size === finalSize &&
          (i.engraving ?? '') === (engraving ?? '')
      );
      if (existingIdx >= 0) {
        const clone = [...prev];
        clone[existingIdx] = { ...clone[existingIdx], quantity: clone[existingIdx].quantity + 1 };
        return clone;
      }
      return [...prev, { productId: product.id, metal, size: finalSize, engraving, quantity: 1 }];
    });
    showToast(`Added ${product.name} to your velvet bag`);
  };

  const updateQty = (idx: number, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return allProducts;
    return allProducts.filter((p) => p.category === activeCategory);
  }, [activeCategory, allProducts]);

  const darkSpotlightProducts = useMemo(
    () => allProducts.filter((p) => p.isDarkSpotlight),
    [allProducts]
  );

  const navigateSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleExploreCategory = (category: CategoryKey = 'all') => {
    setActiveCategory(category);
    if (viewMode !== 'web') setViewMode('web');
    window.setTimeout(() => navigateSection('collections'), viewMode !== 'web' ? 120 : 40);
  };

  const activeCategoryLabel =
    CATEGORY_TABS.find((t) => t.key === activeCategory)?.label ?? 'All Creations';

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      {!loaded && <SilkPreloader onComplete={() => setLoaded(true)} />}

      <div className="min-h-screen bg-pearl text-plum">
        <Navbar
          viewMode={viewMode}
          onChangeView={(mode) => {
            setViewMode(mode);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          currency={currency}
          onChangeCurrency={(code) => {
            setCurrency(code);
            showToast(`Prices switched to ${CURRENCY_RATES[code].label} (${code})`);
          }}
          wishlistCount={wishlistIds.length}
          bagCount={bagCount}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenBag={() => setBagOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onNavigateSection={navigateSection}
        />

        <AnimatePresence mode="wait">
          {viewMode === 'app' ? (
            <motion.main
              key="app-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <MobileAppShowcase
                products={allProducts}
                currency={currency}
                onChangeCurrency={(code) => {
                  setCurrency(code);
                  showToast(`Prices switched to ${CURRENCY_RATES[code].label} (${code})`);
                }}
                wishlistIds={wishlistIds}
                bagItems={bagItems}
                onToggleWishlist={toggleWishlist}
                onAddToBag={(p, m, s) => addToBag(p, m, s)}
                onBackToWeb={() => {
                  setViewMode('web');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenBagDrawer={() => setBagOpen(true)}
              />
            </motion.main>
          ) : (
            <motion.main
              key="web-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Sculptural AR Opening Stage */}
              <HeroSection
                featuredRing={PRODUCTS[0]}
                featuredNecklace={PRODUCTS[4]}
                featuredEarrings={PRODUCTS[9]}
                currency={currency}
                onExplore={handleExploreCategory}
                onOpenApp={() => {
                  setViewMode('app');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onQuickView={(p) => {
                  setQuickViewMetal(undefined);
                  setQuickViewProduct(p);
                }}
              />

              {/* Luxury Editorial Ribbon */}
              <div className="relative overflow-hidden border-y border-plum/10 bg-midnight py-3.5 text-goldlight">
                <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
                  {[...Array(2)].map((_, repeat) => (
                    <div key={repeat} className="flex items-center gap-10">
                      {[
                        'PARIS · GENEVA · JAIPUR',
                        'ETHICALLY SOURCED GIA DIAMONDS',
                        '18K RECYCLED CHAMPAGNE GOLD',
                        'HAND-SET IN LAVENDER SILK',
                        'GLOBAL MULTI-CURRENCY BOUTIQUE',
                      ].map((phrase) => (
                        <span
                          key={`${repeat}-${phrase}`}
                          className="inline-flex items-center gap-10 text-[10px] font-semibold uppercase tracking-[0.34em]"
                        >
                          <span>{phrase}</span>
                          <StarGlyph size={11} className="text-lavender/75" />
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Explore Collection */}
              <section id="collections" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 md:px-8 md:py-24">
                <div className="flex flex-col items-center text-center">
                  <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.32em] text-iris">
                    <StarGlyph size={11} className="text-champagne" /> Signature Collection
                  </p>
                  <h2 className="mt-2 font-serif text-4xl font-light italic text-plum sm:text-6xl">
                    {activeCategory === 'all' ? (
                      <>
                        Luminous <span className="text-royal">Creations</span>
                      </>
                    ) : (
                      <>
                        Fine <span className="text-royal">{activeCategoryLabel}</span>
                      </>
                    )}
                  </h2>
                  <p className="mt-2 max-w-md text-xs font-light text-iris sm:text-sm">
                    Hover to experience delicate specular light, switch precious metals live, or
                    inspect every facet in our velvet loupe view.
                  </p>

                  {/* Clean Spring Filter Pills */}
                  <div className="no-scrollbar mt-8 flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-plum/10 bg-silk/80 p-1.5">
                    {CATEGORY_TABS.map((tab) => {
                      const active = activeCategory === tab.key;
                      return (
                        <button
                          key={tab.key}
                          onClick={() => setActiveCategory(tab.key)}
                          className={`relative shrink-0 rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors sm:px-5 ${
                            active ? 'text-pearl' : 'text-iris hover:text-plum'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="collection-tab-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-plum shadow-sm"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Subtle Pinterest Import & Masonry Layout Toggle */}
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      onClick={() => setPinterestOpen(true)}
                      className="glint-sweep inline-flex items-center gap-2 rounded-full border border-[#B82034]/25 bg-white/85 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B82034] shadow-glass backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#B82034]/55 hover:bg-white"
                    >
                      <Sparkles size={12} />
                      <span>
                        Import from Pinterest
                        {pinterestPins.length > 0 ? ` (${pinterestPins.length})` : ''}
                      </span>
                    </button>
                    <button
                      onClick={() => setMasonryMode((m) => !m)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                        masonryMode
                          ? 'border-plum bg-plum text-pearl'
                          : 'border-plum/15 bg-white/80 text-iris hover:text-plum'
                      }`}
                    >
                      {masonryMode ? <LayoutGrid size={12} /> : <Rows3 size={12} />}
                      <span>{masonryMode ? 'Classic Grid' : 'Pinterest Masonry'}</span>
                    </button>
                  </div>
                </div>

                {masonryMode ? (
                  <div className="mt-12 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-4">
                    {filteredProducts.map((product, index) => (
                      <div key={product.id} className="break-inside-avoid">
                        <ProductCard
                          product={product}
                          currency={currency}
                          isWishlisted={wishlistIds.includes(product.id)}
                          onToggleWishlist={toggleWishlist}
                          onQuickView={(p, m) => {
                            setQuickViewMetal(m);
                            setQuickViewProduct(p);
                          }}
                          onAddToBag={(p, m) => addToBag(p, m)}
                          index={index}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <motion.div
                    layout
                    className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                  >
                    <AnimatePresence mode="popLayout">
                      {filteredProducts.map((product, index) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          currency={currency}
                          isWishlisted={wishlistIds.includes(product.id)}
                          onToggleWishlist={toggleWishlist}
                          onQuickView={(p, m) => {
                            setQuickViewMetal(m);
                            setQuickViewProduct(p);
                          }}
                          onAddToBag={(p, m) => addToBag(p, m)}
                          index={index}
                        />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}
              </section>

              {/* Curated Maison Pillars */}
              <section className="mx-auto max-w-7xl px-4 pb-24 pt-6 md:px-8">
                <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-iris">
                      <StarGlyph size={11} className="text-champagne" /> The Maison Pillars
                    </p>
                    <h2 className="mt-2 font-serif text-4xl font-light italic text-plum sm:text-5xl">
                      Sculpted by <span className="text-royal">Silhouette</span>
                    </h2>
                  </div>
                  <p className="max-w-sm text-xs font-light leading-relaxed text-iris sm:text-sm">
                    Select any universe to explore handcrafted solitaires, drops, and heirloom
                    bracelets tailored to your moment.
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {CATEGORIES.map((cat, idx) => (
                    <motion.button
                      key={cat.key}
                      onClick={() => handleExploreCategory(cat.key)}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.6, delay: idx * 0.06 }}
                      className="group relative overflow-hidden rounded-[2rem] border border-white/85 bg-white/75 p-2 text-left shadow-glass transition-all duration-500 hover:-translate-y-1 hover:shadow-luxury-lg"
                    >
                      <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.5rem] bg-silk">
                        <img
                          src={cat.image}
                          alt={cat.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/75 via-midnight/10 to-transparent" />
                        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-plum backdrop-blur-md">
                          {cat.count}
                        </span>
                        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-pearl">
                          <div>
                            <p className="text-[9px] uppercase tracking-[0.22em] text-goldlight">
                              {cat.eyebrow}
                            </p>
                            <h3 className="font-serif text-2xl italic leading-tight">{cat.title}</h3>
                          </div>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-transform duration-300 group-hover:rotate-45 group-hover:bg-goldlight group-hover:text-midnight">
                            <ArrowUpRight size={15} />
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </section>

              {/* Dramatic Midnight Amethyst Spotlight */}
              <NocturneSpotlight
                products={darkSpotlightProducts}
                currency={currency}
                onQuickView={(p) => {
                  setQuickViewMetal(undefined);
                  setQuickViewProduct(p);
                }}
                onBookViewing={() => setBookingOpen(true)}
              />

              {/* Maison Savoir-Faire Sticky Storytelling */}
              <AtelierStory />

              {/* Interactive Mobile App Teaser Band */}
              <section className="mx-auto max-w-7xl px-4 pb-10 md:px-8">
                <div className="silk-glass relative overflow-hidden rounded-[2.4rem] p-8 md:p-14">
                  <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                    <div className="md:col-span-7">
                      <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-champagne">
                        <StarGlyph size={11} /> Seamless Web & App
                      </p>
                      <h2 className="mt-2 font-serif text-4xl font-light italic leading-tight text-plum sm:text-5xl">
                        Carry the Maison <br />
                        <span className="text-royal">in Your Palm</span>
                      </h2>
                      <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-iris">
                        Switch straight into our live interactive mobile boutique featuring a Pearl
                        & Midnight theme toggle, synced bag, concierge chat, and installable PWA
                        support for iOS & Android.
                      </p>
                      <button
                        onClick={() => {
                          setViewMode('app');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="glint-sweep mt-7 inline-flex items-center gap-2.5 rounded-full bg-plum px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-pearl shadow-luxury transition-transform hover:-translate-y-0.5 hover:bg-royal"
                      >
                        <span>Launch Mobile App Studio</span>
                        <ArrowUpRight size={15} className="text-goldlight" />
                      </button>
                    </div>

                    <div className="flex justify-center md:col-span-5">
                      <button
                        onClick={() => {
                          setViewMode('app');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="group relative h-[320px] w-[190px] overflow-hidden rounded-[2.2rem] bg-midnight p-2 shadow-phone transition-transform duration-500 hover:-translate-y-2 hover:rotate-1"
                      >
                        <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] bg-pearl">
                          <img
                            src={PRODUCTS[0].image}
                            alt="AR mobile app preview"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight/85 via-midnight/35 to-transparent p-3.5 text-left text-pearl">
                            <p className="text-[8px] uppercase tracking-[0.24em] text-goldlight">
                              AR Maison App
                            </p>
                            <p className="font-serif text-lg italic">Tap to Preview</p>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Lookbook & Press */}
              <LookbookPress
                products={PRODUCTS}
                onQuickView={(p) => {
                  setQuickViewMetal(undefined);
                  setQuickViewProduct(p);
                }}
              />
            </motion.main>
          )}
        </AnimatePresence>

        <Footer
          onOpenApp={() => {
            setViewMode('app');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateSection={(id) => {
            if (viewMode !== 'web') setViewMode('web');
            window.setTimeout(() => navigateSection(id), viewMode !== 'web' ? 120 : 0);
          }}
          onBookViewing={() => setBookingOpen(true)}
        />

        {/* Mobile Native Bottom Tab Bar */}
        <MobileBottomBar
          viewMode={viewMode}
          wishlistCount={wishlistIds.length}
          bagCount={bagCount}
          onChangeView={(mode) => {
            setViewMode(mode);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateSection={navigateSection}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenBag={() => setBagOpen(true)}
        />

        {/* Interactive Overlays & Drawers */}
        <QuickViewDrawer
          product={quickViewProduct}
          initialMetal={quickViewMetal}
          currency={currency}
          isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
          onClose={() => setQuickViewProduct(null)}
          onToggleWishlist={toggleWishlist}
          onAddToBag={(p, m, s, eng) => addToBag(p, m, s, eng)}
        />

        <BagDrawer
          open={bagOpen}
          items={bagItems}
          products={allProducts}
          currency={currency}
          onClose={() => setBagOpen(false)}
          onUpdateQty={updateQty}
          onRemove={(idx) => setBagItems((prev) => prev.filter((_, i) => i !== idx))}
          onClear={() => setBagItems([])}
        />

        <WishlistDrawer
          open={wishlistOpen}
          wishlistIds={wishlistIds}
          products={allProducts}
          currency={currency}
          onClose={() => setWishlistOpen(false)}
          onToggleWishlist={toggleWishlist}
          onQuickView={(p) => {
            setQuickViewMetal(undefined);
            setQuickViewProduct(p);
          }}
        />

        <SearchOverlay
          open={searchOpen}
          products={allProducts}
          currency={currency}
          onClose={() => setSearchOpen(false)}
          onQuickView={(p) => {
            setQuickViewMetal(undefined);
            setQuickViewProduct(p);
          }}
        />

        <PinterestImportModal
          open={pinterestOpen}
          onClose={() => setPinterestOpen(false)}
          onAddProducts={handleAddPinterestPins}
          onRemoveProduct={(id) => {
            setPinterestPins((prev) => prev.filter((p) => p.id !== id));
            showToast('Removed Pinterest pin');
          }}
          onClearAll={() => {
            setPinterestPins([]);
            showToast('Cleared imported Pinterest pins');
          }}
          importedPins={pinterestPins}
        />

        <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />

        {/* Subtle luxury toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed bottom-20 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2 rounded-full border border-champagne/40 bg-midnight/95 px-5 py-2.5 text-[11px] font-medium text-pearl shadow-luxury-lg backdrop-blur-xl sm:bottom-6"
            >
              <Check size={13} className="text-goldlight" />
              <span className="whitespace-nowrap">{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
