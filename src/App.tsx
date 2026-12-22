import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, Infinity as InfinityIcon, Plus, Sparkles } from 'lucide-react';
import {
  ALL_CATEGORIES,
  CATEGORY_MAP,
  CURRENCY_RATES,
  FEATURED_BANNERS,
} from './data/catalogue';
import {
  filterAndSortProducts,
  generateUnlimitedBatch,
  getRelatedProducts,
  localProductRepository,
  PRICE_CEILING_USD,
} from './data/productRepository';
import type {
  BagItem,
  CategoryGroup,
  CategoryKey,
  CurrencyCode,
  EditionType,
  HighlightFilter,
  MaterialType,
  MetalFinish,
  Product,
  SortOption,
  ViewMode,
} from './types';
import { SilkPreloader } from './components/SilkPreloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FilterToolbar } from './components/FilterToolbar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailsPage } from './components/ProductDetailsPage';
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
import { MobileAppShowcase } from './components/MobileAppShowcase';
import { MobileBottomBar } from './components/MobileBottomBar';
import { AddJewelleryModal } from './components/AddJewelleryModal';
import { BespokeAtelierLab } from './components/BespokeAtelierLab';
import { CompleteTheLookStylist } from './components/CompleteTheLookStylist';
import { FineVsImitationLab } from './components/FineVsImitationLab';
import { ScrollProgressGold } from './components/ScrollProgressGold';
import { Footer } from './components/Footer';
import { StarGlyph } from './components/StarGlyph';

const PAGE_SIZE = 12;

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('web');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  // Repository-backed scalable product store (supports unlimited additions + endless vault batches)
  const [allProducts, setAllProducts] = useState<Product[]>(() => localProductRepository.getAll());
  const [endlessBatchCount, setEndlessBatchCount] = useState(0);
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Advanced Filter, Search, Sort & Pagination State
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [activeGroup, setActiveGroup] = useState<CategoryGroup>('All');
  const [activeMaterial, setActiveMaterial] = useState<MaterialType | 'All'>('All');
  const [maxPriceUSD, setMaxPriceUSD] = useState<number>(PRICE_CEILING_USD);
  const [highlight, setHighlight] = useState<HighlightFilter>('all');
  const [edition, setEdition] = useState<'all' | EditionType>('all');
  const [sort, setSort] = useState<SortOption>('featured');
  const [page, setPage] = useState(1);
  const [autoLoad, setAutoLoad] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Full Product Details Page State
  const [detailsProduct, setDetailsProduct] = useState<Product | null>(null);
  const [detailsMetal, setDetailsMetal] = useState<MetalFinish | undefined>(undefined);

  // Persistent Wishlist & Shopping Bag
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem('ar-wishlist-v1');
      return saved ? (JSON.parse(saved) as string[]) : ['celeste-solitaire'];
    } catch {
      return ['celeste-solitaire'];
    }
  });

  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = window.localStorage.getItem('ar-bag-v1');
      return saved
        ? (JSON.parse(saved) as BagItem[])
        : [{ productId: 'aurora-pear-necklace', metal: 'champagne', size: '18 in', quantity: 1 }];
    } catch {
      return [{ productId: 'aurora-pear-necklace', metal: 'champagne', size: '18 in', quantity: 1 }];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('ar-wishlist-v1', JSON.stringify(wishlistIds));
    } catch {
      // ignore storage issues
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem('ar-bag-v1', JSON.stringify(bagItems));
    } catch {
      // ignore storage issues
    }
  }, [bagItems]);

  // Reset pagination whenever any filter/sort changes
  useEffect(() => {
    setPage(1);
  }, [search, activeCategory, activeGroup, activeMaterial, maxPriceUSD, highlight, edition, sort]);

  // Combine repository products with dynamically generated endless vault batches
  const liveCatalog = useMemo(() => {
    if (endlessBatchCount <= 0) return allProducts;
    const extras: Product[] = [];
    for (let b = 1; b <= endlessBatchCount; b += 1) {
      extras.push(...generateUnlimitedBatch(b, 8));
    }
    return [...allProducts, ...extras];
  }, [allProducts, endlessBatchCount]);

  // Query paginated products from live catalogue (Fine + Imitation + Custom + Endless Vault)
  const pageResult = useMemo(() => {
    const filtered = filterAndSortProducts(liveCatalog, {
      search,
      category: activeCategory,
      group: activeGroup,
      material: activeMaterial,
      maxPriceUSD,
      highlight,
      edition,
      sort,
    });
    const total = filtered.length;
    const end = Math.max(PAGE_SIZE, page * PAGE_SIZE);
    return {
      items: filtered.slice(0, end),
      total,
      page,
      pageSize: PAGE_SIZE,
      hasMore: end < total,
    };
  }, [liveCatalog, search, activeCategory, activeGroup, activeMaterial, maxPriceUSD, highlight, edition, sort, page]);

  // Optional auto-load infinite scrolling via IntersectionObserver (auto-expands endless vault too!)
  useEffect(() => {
    if (!autoLoad || viewMode !== 'web') return;
    const node = loadMoreRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          if (pageResult.hasMore) {
            setPage((prev) => prev + 1);
          } else {
            setEndlessBatchCount((b) => b + 1);
            setPage((prev) => prev + 1);
          }
        }
      },
      { rootMargin: '240px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [autoLoad, pageResult.hasMore, viewMode]);

  const darkSpotlightProducts = useMemo(
    () => allProducts.filter((p) => p.isDarkSpotlight),
    [allProducts]
  );

  const relatedProducts = useMemo(
    () => (detailsProduct ? getRelatedProducts(allProducts, detailsProduct, 4) : []),
    [allProducts, detailsProduct]
  );

  // Overlays & Toasts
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

  const addToBag = (
    product: Product,
    metal: MetalFinish,
    size?: string,
    engraving?: string,
    quantity = 1
  ) => {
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
        clone[existingIdx] = {
          ...clone[existingIdx],
          quantity: clone[existingIdx].quantity + quantity,
        };
        return clone;
      }
      return [
        ...prev,
        { productId: product.id, metal, size: finalSize, engraving, quantity },
      ];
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

  const navigateSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleExploreCategory = (category: CategoryKey = 'all') => {
    setActiveCategory(category);
    if (category !== 'all') {
      const meta = CATEGORY_MAP[category];
      if (meta) setActiveGroup(meta.group);
    } else {
      setActiveGroup('All');
    }
    setViewMode('web');
    window.setTimeout(() => navigateSection('collections'), 80);
  };

  const handleOpenDetails = (product: Product, metal?: MetalFinish) => {
    setDetailsProduct(product);
    setDetailsMetal(metal);
    setViewMode('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSearch('');
    setActiveCategory('all');
    setActiveGroup('All');
    setActiveMaterial('All');
    setMaxPriceUSD(PRICE_CEILING_USD);
    setHighlight('all');
    setEdition('all');
    setSort('featured');
    setPage(1);
  };

  const activeCategoryHeading =
    activeCategory !== 'all'
      ? CATEGORY_MAP[activeCategory]?.label
      : activeGroup !== 'All'
      ? activeGroup
      : null;

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      {!loaded && <SilkPreloader onComplete={() => setLoaded(true)} />}

      <div className="min-h-screen w-full overflow-x-clip bg-pearl text-plum">
        <ScrollProgressGold />
        <Navbar
          viewMode={viewMode === 'app' ? 'app' : 'web'}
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
          onNavigateSection={(id) => {
            if (viewMode !== 'web') setViewMode('web');
            window.setTimeout(() => navigateSection(id), viewMode !== 'web' ? 120 : 0);
          }}
        />

        <AnimatePresence mode="wait">
          {viewMode === 'app' ? (
            <motion.main
              key="app-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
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
          ) : viewMode === 'product' && detailsProduct ? (
            <motion.main
              key={`product-${detailsProduct.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <ProductDetailsPage
                product={detailsProduct}
                initialMetal={detailsMetal}
                relatedProducts={relatedProducts}
                currency={currency}
                wishlistIds={wishlistIds}
                onBack={() => {
                  setViewMode('web');
                  window.setTimeout(() => navigateSection('collections'), 80);
                }}
                onSelectCategory={(cat) => handleExploreCategory(cat)}
                onToggleWishlist={toggleWishlist}
                onAddToBag={(p, m, s, eng, qty) => addToBag(p, m, s, eng, qty)}
                onOpenBag={() => setBagOpen(true)}
                onQuickView={(p, m) => {
                  setQuickViewMetal(m);
                  setQuickViewProduct(p);
                }}
                onOpenDetails={handleOpenDetails}
              />
            </motion.main>
          ) : (
            <motion.main
              key="web-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              {/* Sculptural AR Opening Stage with Modern Muses */}
              <div id="hero-top">
                <HeroSection
                  featuredRing={allProducts[0]}
                  featuredNecklace={allProducts[7] ?? allProducts[1]}
                  featuredEarrings={allProducts[14] ?? allProducts[2]}
                  currency={currency}
                  onExplore={handleExploreCategory}
                  onOpenApp={() => {
                    setViewMode('app');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onQuickView={(p) => handleOpenDetails(p)}
                />
              </div>

              {/* Luxury Editorial Ribbon */}
              <div className="relative overflow-hidden border-y border-plum/10 bg-midnight py-3.5 text-goldlight">
                <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
                  {[...Array(2)].map((_, repeat) => (
                    <div key={repeat} className="flex items-center gap-10">
                      {[
                        'PARIS · GENEVA · JAIPUR',
                        '22K BANGLES, RINGS & TEMPLE CHOKERS',
                        'UNLIMITED JEWELLERY VAULT',
                        'GIA DIAMONDS & SWISS HOROLOGY',
                        'COMPLIMENTARY INSURED WORLDWIDE COURIER',
                        '20 GLOBAL CURRENCIES SUPPORTED',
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

              {/* Animated Gliding Jewellery Showcase Strip — Instant Visual Attraction */}
              <section className="relative overflow-hidden border-b border-plum/10 bg-gradient-to-b from-silk/80 to-pearl py-8">
                <div className="mx-auto mb-5 flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 md:px-8">
                  <div className="flex items-center gap-2">
                    <Sparkles size={14} className="text-champagne" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-plum">
                      Trending Highlights · Hover to Pause · Click to Inspect
                    </span>
                  </div>
                  <button
                    onClick={() => setAddModalOpen(true)}
                    className="glint-sweep inline-flex items-center gap-1.5 rounded-full border border-plum/20 bg-white px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-plum shadow-sm transition-colors hover:border-champagne hover:bg-plum hover:text-pearl"
                  >
                    <Plus size={12} />
                    <span>Add Jewellery</span>
                  </button>
                </div>

                <div className="group relative overflow-hidden">
                  <div className="flex w-max animate-marquee-reverse gap-4 px-4 group-hover:[animation-play-state:paused]">
                    {[...Array(2)].map((_, rep) =>
                      allProducts
                        .filter((p) =>
                          [
                            'maharani-royal-gold-bangles',
                            'celeste-oval-halo-engagement',
                            'lakshmi-temple-gold-choker',
                            'jardin-emerald-chandelier-drops',
                            'lumiere-rosegold-pave-bangles',
                            'celeste-solitaire',
                            'aurora-pear-necklace',
                            'seamaster-blue-chronograph',
                          ].includes(p.id)
                        )
                        .map((item) => (
                          <button
                            key={`reel-${rep}-${item.id}`}
                            onClick={() => handleOpenDetails(item)}
                            className="flex w-60 shrink-0 items-center gap-3 rounded-2xl border border-white/90 bg-white/85 p-2 text-left shadow-glass backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-champagne hover:bg-white hover:shadow-luxury sm:w-64"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              loading="lazy"
                              className="h-16 w-16 shrink-0 rounded-xl object-cover"
                            />
                            <div className="min-w-0 flex-1 pr-1">
                              <p className="truncate text-[9px] font-semibold uppercase tracking-[0.16em] text-champagne">
                                {CATEGORY_MAP[item.category]?.shortLabel}
                              </p>
                              <p className="truncate font-serif text-base font-medium italic leading-tight text-plum">
                                {item.name}
                              </p>
                              <p className="mt-0.5 text-[11px] font-medium text-royal">
                                {CURRENCY_RATES[currency].symbol}
                                {Math.round(item.priceUSD * CURRENCY_RATES[currency].rate).toLocaleString()}
                              </p>
                            </div>
                          </button>
                        ))
                    )}
                  </div>
                </div>
              </section>

              {/* MAIN CATALOGUE — Advanced Search, 24 Categories, Filters & Progressive Loading */}
              <section
                id="collections"
                className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 md:px-8 md:py-24"
              >
                <div className="flex flex-col items-center text-center">
                  <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.32em] text-iris">
                    <StarGlyph size={11} className="text-champagne" /> Signature Catalogue
                  </p>
                  <h2 className="mt-2 font-serif text-4xl font-light italic text-plum sm:text-6xl">
                    {activeCategoryHeading ? (
                      <>
                        Fine <span className="text-royal">{activeCategoryHeading}</span>
                      </>
                    ) : (
                      <>
                        Luminous <span className="text-royal">Creations</span>
                      </>
                    )}
                  </h2>
                  <p className="mt-2 max-w-lg text-xs font-light text-iris sm:text-sm">
                    Explore bangles, diamond rings, necklaces, bridal trousseaus, temple gold,
                    men’s icons, and Swiss watches—plus expand the vault with unlimited custom
                    pieces anytime.
                  </p>
                  <button
                    onClick={() => setAddModalOpen(true)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-champagne/60 bg-white/85 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-plum shadow-sm transition-all hover:-translate-y-0.5 hover:bg-plum hover:text-pearl"
                  >
                    <Plus size={13} className="text-champagne" />
                    <span>Add Unlimited Jewellery</span>
                  </button>
                </div>

                {/* Advanced Filter, Search & Sort Suite */}
                <FilterToolbar
                  search={search}
                  onChangeSearch={setSearch}
                  category={activeCategory}
                  onChangeCategory={(cat) => {
                    setActiveCategory(cat);
                    if (cat !== 'all') {
                      const meta = CATEGORY_MAP[cat];
                      if (meta) setActiveGroup(meta.group);
                    }
                  }}
                  group={activeGroup}
                  onChangeGroup={setActiveGroup}
                  material={activeMaterial}
                  onChangeMaterial={setActiveMaterial}
                  maxPriceUSD={maxPriceUSD}
                  onChangeMaxPrice={setMaxPriceUSD}
                  highlight={highlight}
                  onChangeHighlight={setHighlight}
                  edition={edition}
                  onChangeEdition={setEdition}
                  sort={sort}
                  onChangeSort={setSort}
                  currency={currency}
                  totalMatches={pageResult.total}
                  onResetAll={handleResetFilters}
                />

                {/* Product Grid */}
                {pageResult.items.length === 0 ? (
                  <div className="mt-14 rounded-[2rem] border border-plum/10 bg-white/75 px-6 py-16 text-center shadow-glass">
                    <p className="font-serif text-3xl italic text-plum">
                      No matching pieces found
                    </p>
                    <p className="mt-2 text-xs font-light text-iris">
                      Try clearing your search or widening the material and price range filters.
                    </p>
                    <button
                      onClick={handleResetFilters}
                      className="mt-6 rounded-full bg-plum px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-pearl hover:bg-royal"
                    >
                      Show All Creations
                    </button>
                  </div>
                ) : (
                  <motion.div
                    layout
                    className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                  >
                    <AnimatePresence mode="popLayout">
                      {pageResult.items.map((product, index) => (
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
                          onOpenDetails={handleOpenDetails}
                          onAddToBag={(p, m) => addToBag(p, m)}
                          index={index}
                        />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}

                {/* Progressive Load More / Endless Unlimited Vault Controls */}
                <div
                  ref={loadMoreRef}
                  className="mt-12 flex flex-col items-center gap-3 text-center"
                >
                  <p className="text-[11px] text-iris">
                    Displaying{' '}
                    <strong className="font-semibold text-plum">{pageResult.items.length}</strong>{' '}
                    of <strong className="font-semibold text-plum">{pageResult.total}</strong>{' '}
                    matching creations
                    {endlessBatchCount > 0 && (
                      <span className="ml-1 text-royal">
                        (+{endlessBatchCount * 8} Endless Vault editions loaded)
                      </span>
                    )}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {pageResult.hasMore ? (
                      <button
                        onClick={() => setPage((p) => p + 1)}
                        className="glint-sweep inline-flex items-center gap-2 rounded-full bg-plum px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-pearl shadow-luxury transition-transform hover:-translate-y-0.5 hover:bg-royal"
                      >
                        <span>Load More Creations</span>
                        <ChevronDown size={15} className="text-goldlight" />
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setEndlessBatchCount((b) => b + 1);
                          setPage((p) => p + 1);
                          showToast('Loaded 8 fresh Fine & Imitation creations into your vault');
                        }}
                        className="glint-sweep inline-flex items-center gap-2 rounded-full bg-champagne px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-midnight shadow-gold transition-transform hover:-translate-y-0.5 hover:bg-goldlight"
                      >
                        <InfinityIcon size={15} />
                        <span>Unlock More Unlimited Creations</span>
                      </button>
                    )}

                    <button
                      onClick={() => setAutoLoad((a) => !a)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                        autoLoad
                          ? 'border-royal bg-royal text-pearl'
                          : 'border-plum/15 bg-white/85 text-plum hover:border-champagne'
                      }`}
                    >
                      <InfinityIcon size={14} />
                      <span>{autoLoad ? 'Infinite Scroll On' : 'Enable Infinite Scroll'}</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* Featured Category Banners */}
              <section className="mx-auto max-w-7xl px-4 pb-16 pt-4 md:px-8">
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
                    Jump directly into our signature universes—from diamond solitaires to royal
                    bridal trousseaus and Swiss horology.
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {FEATURED_BANNERS.map((cat, idx) => (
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
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/78 via-midnight/12 to-transparent" />
                        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-plum backdrop-blur-md">
                          {cat.tag}
                        </span>
                        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-pearl">
                          <div>
                            <p className="text-[9px] uppercase tracking-[0.22em] text-goldlight">
                              {cat.eyebrow}
                            </p>
                            <h3 className="font-serif text-2xl italic leading-tight">
                              {cat.title}
                            </h3>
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

              {/* Complete 24-Category Directory Grid */}
              <section className="mx-auto max-w-7xl px-4 pb-24 pt-6 md:px-8">
                <div className="silk-glass rounded-[2.2rem] p-6 sm:p-10">
                  <div className="mb-8 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-champagne">
                        Browse Every Department
                      </p>
                      <h2 className="mt-1 font-serif text-3xl font-light italic text-plum sm:text-4xl">
                        All 24 Luxury <span className="text-royal">Departments</span>
                      </h2>
                    </div>
                    <p className="text-xs font-light text-iris">
                      Tap any department to filter the boutique instantly.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {ALL_CATEGORIES.map((cat) => (
                      <button
                        key={cat.key}
                        onClick={() => handleExploreCategory(cat.key)}
                        className="group flex flex-col items-start rounded-2xl border border-plum/10 bg-white/80 p-2 text-left transition-all hover:-translate-y-0.5 hover:border-champagne hover:bg-white hover:shadow-glass"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-silk">
                          <img
                            src={cat.image}
                            alt={cat.label}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-2 line-clamp-1 px-0.5 font-serif text-sm font-medium italic text-plum group-hover:text-royal">
                          {cat.label}
                        </p>
                        <p className="px-0.5 pb-0.5 text-[9px] uppercase tracking-[0.14em] text-iris">
                          {cat.group}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Interactive Spot-the-Real Fine vs Imitation Twin Challenge */}
              <FineVsImitationLab
                products={allProducts}
                currency={currency}
                onOpenDetails={handleOpenDetails}
                onAddToBag={(p) => addToBag(p, p.availableMetals[0], p.sizes[0], undefined, 1)}
              />

              {/* Interactive Bespoke Jewellery Customizer Lab */}
              <BespokeAtelierLab
                currency={currency}
                onAddCustomToBag={(customProd, metal, size, engraving) => {
                  const updated = localProductRepository.addProduct(customProd);
                  setAllProducts(updated);
                  addToBag(customProd, metal, size, engraving, 1);
                  setBagOpen(true);
                }}
              />

              {/* Curated Complete the Look Suite Stylist */}
              <CompleteTheLookStylist
                products={allProducts}
                currency={currency}
                onOpenDetails={handleOpenDetails}
                onAddSuiteToBag={(items) => {
                  items.forEach((p) => {
                    addToBag(p, p.availableMetals[0], p.sizes[0], undefined, 1);
                  });
                  showToast(`Added complete ${items.length}-piece suite to your bag`);
                  setBagOpen(true);
                }}
              />

              {/* Dramatic Midnight Amethyst Spotlight */}
              <NocturneSpotlight
                products={darkSpotlightProducts}
                currency={currency}
                onQuickView={(p) => handleOpenDetails(p)}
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
                            src="./images/hero-muse-light.jpg"
                            alt="AR mobile app preview"
                            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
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
                products={allProducts}
                onQuickView={(p) => handleOpenDetails(p)}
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
          viewMode={viewMode === 'app' ? 'app' : 'web'}
          wishlistCount={wishlistIds.length}
          bagCount={bagCount}
          onChangeView={(mode) => {
            setViewMode(mode);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateSection={(id) => {
            setViewMode('web');
            window.setTimeout(() => navigateSection(id), 80);
          }}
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
          onOpenDetails={handleOpenDetails}
        />

        <BagDrawer
          open={bagOpen}
          items={bagItems}
          products={liveCatalog}
          currency={currency}
          onClose={() => setBagOpen(false)}
          onUpdateQty={updateQty}
          onRemove={(idx) => setBagItems((prev) => prev.filter((_, i) => i !== idx))}
          onClear={() => setBagItems([])}
        />

        <WishlistDrawer
          open={wishlistOpen}
          wishlistIds={wishlistIds}
          products={liveCatalog}
          currency={currency}
          onClose={() => setWishlistOpen(false)}
          onToggleWishlist={toggleWishlist}
          onQuickView={(p) => handleOpenDetails(p)}
        />

        <SearchOverlay
          open={searchOpen}
          products={liveCatalog}
          currency={currency}
          onClose={() => setSearchOpen(false)}
          onQuickView={(p) => handleOpenDetails(p)}
        />

        <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />

        <AddJewelleryModal
          open={addModalOpen}
          onClose={() => setAddModalOpen(false)}
          onAddProduct={(newProd) => {
            const updated = localProductRepository.addProduct(newProd);
            setAllProducts(updated);
            setActiveCategory('all');
            setActiveGroup('All');
            setHighlight('all');
            setSort('newest');
            setPage(1);
            showToast(`Added "${newProd.name}" to your unlimited vault`);
            window.setTimeout(() => navigateSection('collections'), 120);
          }}
        />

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
