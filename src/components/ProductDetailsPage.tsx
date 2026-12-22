import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import type { CurrencyCode, MetalFinish, Product } from '../types';
import { CATEGORY_MAP, formatPrice, METAL_META } from '../data/catalogue';
import { ProductCard } from './ProductCard';

interface ProductDetailsPageProps {
  product: Product;
  initialMetal?: MetalFinish;
  relatedProducts: Product[];
  currency: CurrencyCode;
  wishlistIds: string[];
  onBack: () => void;
  onSelectCategory: (category: Product['category']) => void;
  onToggleWishlist: (id: string) => void;
  onAddToBag: (
    product: Product,
    metal: MetalFinish,
    size: string,
    engraving: string,
    quantity: number
  ) => void;
  onOpenBag: () => void;
  onQuickView: (product: Product, metal?: MetalFinish) => void;
  onOpenDetails: (product: Product, metal?: MetalFinish) => void;
}

export const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({
  product,
  initialMetal,
  relatedProducts,
  currency,
  wishlistIds,
  onBack,
  onSelectCategory,
  onToggleWishlist,
  onAddToBag,
  onOpenBag,
  onQuickView,
  onOpenDetails,
}) => {
  const images = product.gallery?.length ? product.gallery : [product.image];
  const [activeImage, setActiveImage] = useState(images[0]);
  const [metal, setMetal] = useState<MetalFinish>(initialMetal ?? product.availableMetals[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0] ?? METAL_META[product.availableMetals[0]].label);
  const [engraving, setEngraving] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [infoTab, setInfoTab] = useState<'story' | 'specs' | 'delivery'>('story');
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50, active: false });

  useEffect(() => {
    const imgs = product.gallery?.length ? product.gallery : [product.image];
    setActiveImage(imgs[0]);
    setMetal(initialMetal ?? product.availableMetals[0]);
    setSize(product.sizes[0]);
    setColor(product.colors[0] ?? METAL_META[product.availableMetals[0]].label);
    setEngraving('');
    setQuantity(1);
    setInfoTab('story');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id, initialMetal]);

  const categoryMeta = CATEGORY_MAP[product.category];
  const isWishlisted = wishlistIds.includes(product.id);
  const savingsUSD = product.originalPriceUSD
    ? Math.max(0, product.originalPriceUSD - product.priceUSD)
    : 0;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomOrigin({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <section className="silk-canvas min-h-screen px-4 pb-24 pt-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <nav className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-iris">
            <button onClick={onBack} className="hover:text-plum">
              Boutique
            </button>
            <ChevronRight size={12} />
            {categoryMeta && (
              <>
                <button
                  onClick={() => onSelectCategory(product.category)}
                  className="hover:text-plum"
                >
                  {categoryMeta.label}
                </button>
                <ChevronRight size={12} />
              </>
            )}
            <span className="text-plum">{product.name}</span>
          </nav>

          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-plum/15 bg-white/80 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-plum backdrop-blur-md transition-colors hover:bg-white"
          >
            <ArrowLeft size={13} />
            <span>Back to Collection</span>
          </button>
        </div>

        {/* Main Split Showcase */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Gallery + Loupe Zoom */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              onMouseMove={handleMove}
              onMouseLeave={() => setZoomOrigin((z) => ({ ...z, active: false }))}
              className="relative aspect-[4/4.3] cursor-zoom-in overflow-hidden rounded-[2.2rem] border border-white/85 bg-white p-2.5 shadow-luxury-lg"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[1.7rem] bg-silk">
                <img
                  src={activeImage}
                  alt={product.name}
                  style={{
                    objectPosition: product.objectPosition ?? 'center',
                    filter: product.imageFilter?.[metal] ?? 'none',
                    transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    transform: zoomOrigin.active ? 'scale(1.72)' : 'scale(1)',
                  }}
                  className="h-full w-full object-cover transition-transform duration-200 ease-out"
                />
                {product.discountPercent && (
                  <span className="absolute left-4 top-4 rounded-full bg-royal px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-goldlight shadow-md">
                    Save {product.discountPercent}%
                  </span>
                )}
                <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-plum backdrop-blur-md">
                  {zoomOrigin.active ? 'Atelier Loupe · 1.72×' : 'Hover to Magnify'}
                </span>
              </div>
            </motion.div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    onClick={() => setActiveImage(img)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 p-0.5 transition-all ${
                      activeImage === img
                        ? 'border-plum shadow-md'
                        : 'border-white/70 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      className="h-full w-full rounded-[13px] object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Luxury Details & Purchase Configurator */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${
                    product.edition === 'imitation'
                      ? 'bg-champagne text-midnight'
                      : 'bg-midnight text-goldlight'
                  }`}
                >
                  {product.edition === 'imitation'
                    ? 'Imitation Edition · Real-Look'
                    : 'Fine Jewellery · Authentic'}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender/45 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-royal">
                  <Sparkles size={11} /> {product.collection}
                </span>
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-iris">
                SKU: {product.sku}
              </span>
            </div>

            {product.edition === 'imitation' && (
              <div className="mt-3 rounded-2xl border border-champagne/50 bg-champagne/10 px-4 py-2.5 text-[11px] leading-relaxed text-plum">
                <strong>Honest Imitation Notice:</strong>{' '}
                {product.platingNote ??
                  'Fashion real-look plated jewellery crafted for everyday elegance and travel — not solid gold or natural diamond.'}
              </div>
            )}

            <h1 className="mt-4 font-serif text-4xl font-light italic leading-[1.04] text-plum sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-1.5 text-sm font-light text-iris">{product.subtitle}</p>

            {/* Rating & Availability */}
            <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-plum/10 pb-5">
              <div className="inline-flex items-center gap-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < Math.round(product.rating)
                        ? 'fill-champagne text-champagne'
                        : 'text-lavender'
                    }
                  />
                ))}
                <span className="ml-1 text-xs font-semibold text-plum">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-xs text-iris">({product.reviewCount} verified reviews)</span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {product.availability}
              </span>
            </div>

            {/* Pricing */}
            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <span className="font-serif text-4xl font-medium italic text-royal">
                {formatPrice(product.priceUSD, currency)}
              </span>
              {product.originalPriceUSD && (
                <span className="text-lg text-iris/60 line-through">
                  {formatPrice(product.originalPriceUSD, currency)}
                </span>
              )}
              {savingsUSD > 0 && (
                <span className="rounded-full bg-goldlight/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-plum">
                  You Save {formatPrice(savingsUSD, currency)}
                </span>
              )}
            </div>

            {/* Metal Finish */}
            <div className="mt-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-plum">
                Metal Finish — <span className="font-normal text-iris">{METAL_META[metal].label}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.availableMetals.map((m) => (
                  <button
                    key={m}
                    onClick={() => setMetal(m)}
                    className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                      metal === m
                        ? 'border-plum bg-plum text-pearl shadow-md'
                        : 'border-plum/15 bg-white/85 text-plum hover:border-champagne'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/50"
                      style={{ background: METAL_META[m].swatch }}
                    />
                    {METAL_META[m].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Colours */}
            {product.colors.length > 0 && (
              <div className="mt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-plum">
                  Finish / Colour — <span className="font-normal text-iris">{color}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={`rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition-colors ${
                        color === c
                          ? 'border-royal bg-lavender/40 text-royal'
                          : 'border-plum/15 bg-white text-iris hover:text-plum'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            <div className="mt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-plum">
                Size / Length
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                      size === s
                        ? 'border-royal bg-royal text-pearl'
                        : 'border-plum/15 bg-white/90 text-plum hover:border-champagne'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Engraving */}
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-plum">
                  Complimentary Velvet Engraving
                </label>
                <span className="text-[10px] text-iris">{engraving.length}/24</span>
              </div>
              <input
                type="text"
                maxLength={24}
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
                placeholder="e.g. Forever · With Love"
                className="mt-2 w-full rounded-full border border-plum/15 bg-white/90 px-4 py-2.5 text-xs text-plum outline-none placeholder:text-iris/55 focus:border-champagne"
              />
              {engraving.trim() && (
                <div className="mt-2.5 flex items-center justify-center rounded-2xl border border-champagne/40 bg-midnight px-4 py-3 text-center">
                  <span className="font-serif text-lg italic tracking-[0.14em] text-goldlight">
                    “{engraving}”
                  </span>
                </div>
              )}
            </div>

            {/* Quantity + Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-full border border-plum/15 bg-white px-2">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-plum hover:bg-silk"
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center text-sm font-semibold text-plum">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-plum hover:bg-silk"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                onClick={() => onAddToBag(product, metal, size, engraving.trim(), quantity)}
                className="glint-sweep flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-plum px-6 text-xs font-semibold uppercase tracking-[0.2em] text-pearl shadow-luxury transition-colors hover:bg-royal"
              >
                <ShoppingBag size={15} />
                <span>Add to Bag · {formatPrice(product.priceUSD * quantity, currency)}</span>
              </button>

              <button
                onClick={() => onToggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isWishlisted
                    ? 'border-royal bg-royal text-pearl'
                    : 'border-plum/15 bg-white text-plum hover:border-champagne'
                }`}
              >
                <Heart size={18} className={isWishlisted ? 'fill-current' : ''} />
              </button>
            </div>

            <button
              onClick={() => {
                onAddToBag(product, metal, size, engraving.trim(), quantity);
                onOpenBag();
              }}
              className="mt-3 h-11 w-full rounded-full border border-champagne/65 bg-goldlight/25 text-[11px] font-semibold uppercase tracking-[0.22em] text-royal transition-colors hover:bg-goldlight/45"
            >
              Reserve & Proceed to Cart Summary
            </button>

            {/* Info Tabs */}
            <div className="mt-8 rounded-[1.75rem] border border-white/85 bg-white/75 p-5 shadow-glass backdrop-blur-xl">
              <div className="flex gap-2 border-b border-plum/10 pb-3">
                {[
                  { id: 'story' as const, label: 'Description' },
                  { id: 'specs' as const, label: 'Materials & Specs' },
                  { id: 'delivery' as const, label: 'Delivery & Care' },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setInfoTab(t.id)}
                    className={`rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                      infoTab === t.id ? 'bg-plum text-pearl' : 'text-iris hover:text-plum'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="pt-4 text-xs font-light leading-relaxed text-iris sm:text-[13px]">
                {infoTab === 'story' && (
                  <>
                    <p>{product.description}</p>
                    <p className="mt-3 flex items-center gap-2 font-medium text-plum">
                      <Sparkles size={13} className="text-champagne" /> {product.craftNote}
                    </p>
                  </>
                )}
                {infoTab === 'specs' && (
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Materials', value: product.material.join(', ') },
                      { label: 'Purity', value: product.purity },
                      { label: 'Weight / Spec', value: product.carat },
                      { label: 'Grade / Clarity', value: product.clarity },
                      { label: 'Origin', value: product.origin },
                      { label: 'Availability', value: product.availability },
                    ].map((row) => (
                      <div key={row.label} className="rounded-xl bg-silk/70 p-3">
                        <p className="text-[9px] uppercase tracking-[0.18em] text-iris">
                          {row.label}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-plum">{row.value}</p>
                      </div>
                    ))}
                  </div>
                )}
                {infoTab === 'delivery' && (
                  <div className="space-y-2.5">
                    <p className="flex items-center gap-2">
                      <Truck size={14} className="text-champagne" />
                      Complimentary insured courier worldwide in signature velvet packaging.
                    </p>
                    <p className="flex items-center gap-2">
                      <ShieldCheck size={14} className="text-champagne" />
                      GIA / hallmark authenticity dossier & 5-year atelier polish warranty.
                    </p>
                    <p className="flex items-center gap-2">
                      <Check size={14} className="text-champagne" />
                      {product.stockNote} · 30-day complimentary resizing & exchange.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 border-t border-plum/10 pt-16">
            <div className="mb-10 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-champagne">
                  Complete the Silhouette
                </p>
                <h2 className="mt-1 font-serif text-4xl font-light italic text-plum">
                  Related <span className="text-royal">Creations</span>
                </h2>
              </div>
              <button
                onClick={onBack}
                className="text-[11px] font-semibold uppercase tracking-[0.2em] text-royal underline underline-offset-4 hover:text-plum"
              >
                Explore All Jewellery
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item, idx) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  currency={currency}
                  isWishlisted={wishlistIds.includes(item.id)}
                  onToggleWishlist={onToggleWishlist}
                  onQuickView={onQuickView}
                  onOpenDetails={onOpenDetails}
                  onAddToBag={(p, m) => onAddToBag(p, m, p.sizes[0], '', 1)}
                  index={idx}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
