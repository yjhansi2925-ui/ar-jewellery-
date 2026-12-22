import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Heart, ShieldCheck, ShoppingBag, Sparkles, Star, X } from 'lucide-react';
import type { CurrencyCode, MetalFinish, Product } from '../types';
import { formatPrice, METAL_META } from '../data/catalogue';

interface QuickViewDrawerProps {
  product: Product | null;
  initialMetal?: MetalFinish;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToBag: (product: Product, metal: MetalFinish, size: string, engraving: string) => void;
  onOpenDetails?: (product: Product, metal: MetalFinish) => void;
}

export const QuickViewDrawer: React.FC<QuickViewDrawerProps> = ({
  product,
  initialMetal,
  currency,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
  onOpenDetails,
}) => {
  const [metal, setMetal] = useState<MetalFinish>('champagne');
  const [size, setSize] = useState('');
  const [engraving, setEngraving] = useState('');
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50, active: false });

  useEffect(() => {
    if (product) {
      setMetal(initialMetal ?? product.availableMetals[0]);
      setSize(product.sizes[0]);
      setEngraving('');
    }
  }, [product, initialMetal]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomOrigin({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[70] flex items-center justify-end p-0 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-midnight/55 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%', opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden bg-pearl shadow-luxury-lg sm:rounded-[2rem]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-plum/10 px-6 py-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-iris">
                  {product.collection}
                </p>
                <p className="font-serif text-lg italic text-plum">{product.origin}</p>
              </div>
              <button
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-plum/10 bg-white text-plum transition-colors hover:bg-silk"
                aria-label="Close quick view"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Interactive Zoom Image */}
                <div>
                  <div
                    onMouseMove={handleMove}
                    onMouseLeave={() => setZoomOrigin((z) => ({ ...z, active: false }))}
                    className="relative aspect-[4/4.5] cursor-zoom-in overflow-hidden rounded-[1.75rem] border border-white bg-silk shadow-glass"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        objectPosition: product.objectPosition ?? 'center',
                        filter: product.imageFilter?.[metal] ?? 'none',
                        transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        transform: zoomOrigin.active ? 'scale(1.65)' : 'scale(1)',
                      }}
                      className="h-full w-full object-cover transition-transform duration-200 ease-out"
                    />
                    <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/85 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-plum backdrop-blur-md">
                      {zoomOrigin.active ? 'Inspecting 1.65×' : 'Hover to Zoom'}
                    </span>
                  </div>

                  {/* Specs pills */}
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="rounded-2xl bg-silk/75 p-3">
                      <p className="text-[9px] uppercase tracking-[0.2em] text-iris">Weight</p>
                      <p className="mt-0.5 font-serif text-base italic text-plum">{product.carat}</p>
                    </div>
                    <div className="rounded-2xl bg-silk/75 p-3">
                      <p className="text-[9px] uppercase tracking-[0.2em] text-iris">Clarity</p>
                      <p className="mt-0.5 font-serif text-base italic text-plum">{product.clarity}</p>
                    </div>
                  </div>
                </div>

                {/* Details & Bespoke Configurator */}
                <div className="flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-serif text-3xl font-light italic leading-tight text-plum">
                      {product.name}
                    </h2>
                    <button
                      onClick={() => onToggleWishlist(product.id)}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isWishlisted
                          ? 'border-royal bg-royal text-pearl'
                          : 'border-plum/15 bg-white text-plum hover:bg-silk'
                      }`}
                      aria-label="Save piece"
                    >
                      <Heart size={16} className={isWishlisted ? 'fill-current' : ''} />
                    </button>
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] ${
                        product.edition === 'imitation'
                          ? 'bg-champagne text-midnight'
                          : 'bg-midnight text-goldlight'
                      }`}
                    >
                      {product.edition === 'imitation' ? 'Imitation · Real-Look' : 'Fine Jewellery'}
                    </span>
                    <span className="text-[10px] text-iris">{product.purity}</span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-2.5">
                    <p className="font-serif text-2xl font-medium text-royal">
                      {formatPrice(product.priceUSD, currency)}
                    </p>
                    {product.originalPriceUSD && (
                      <span className="text-sm text-iris/60 line-through">
                        {formatPrice(product.originalPriceUSD, currency)}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-plum">
                      <Star size={11} className="fill-champagne text-champagne" />
                      {product.rating.toFixed(1)} ({product.reviewCount})
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-light leading-relaxed text-iris">
                    {product.description}
                  </p>

                  {/* Metal Selector */}
                  <div className="mt-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-plum">
                      Metal Finish —{' '}
                      <span className="font-normal text-iris">{METAL_META[metal].label}</span>
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {product.availableMetals.map((m) => {
                        const active = metal === m;
                        return (
                          <button
                            key={m}
                            onClick={() => setMetal(m)}
                            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all ${
                              active
                                ? 'border-plum bg-plum text-pearl'
                                : 'border-plum/15 bg-white text-plum hover:border-champagne'
                            }`}
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-white/50"
                              style={{ background: METAL_META[m].swatch }}
                            />
                            {METAL_META[m].short}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Size Selector */}
                  <div className="mt-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-plum">
                      Size / Length
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {product.sizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSize(s)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                            size === s
                              ? 'border-royal bg-royal text-pearl'
                              : 'border-plum/15 bg-white text-plum hover:border-champagne'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Live Engraving Preview */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-plum">
                        Complimentary Engraving
                      </label>
                      <span className="text-[10px] text-iris">{engraving.length}/22</span>
                    </div>
                    <input
                      type="text"
                      maxLength={22}
                      value={engraving}
                      onChange={(e) => setEngraving(e.target.value)}
                      placeholder="e.g. Forever · 20.12.26"
                      className="mt-2 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none transition-colors placeholder:text-iris/55 focus:border-champagne"
                    />
                    {engraving.trim() && (
                      <div className="mt-2.5 flex items-center justify-center rounded-2xl border border-champagne/40 bg-midnight px-4 py-3 text-center">
                        <span className="font-serif text-lg italic tracking-[0.14em] text-goldlight">
                          “{engraving}”
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 space-y-2 border-t border-plum/10 pt-4 text-[11px] text-iris">
                    <p className="flex items-center gap-2">
                      <Sparkles size={13} className="text-champagne" />
                      {product.craftNote}
                    </p>
                    <p className="flex items-center gap-2">
                      <ShieldCheck size={13} className="text-champagne" />
                      GIA provenance dossier & insured courier delivery
                    </p>
                    <p className="flex items-center gap-2">
                      <Check size={13} className="text-champagne" />
                      {product.stockNote} · {product.availability}
                    </p>
                    {onOpenDetails && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenDetails(product, metal);
                        }}
                        className="inline-flex items-center gap-1.5 pt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-royal hover:text-plum"
                      >
                        <span>Open Full Product Details Page</span>
                        <ArrowUpRight size={13} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="border-t border-plum/10 bg-white/85 px-6 py-4 backdrop-blur-xl">
              <button
                onClick={() => {
                  onAddToBag(product, metal, size, engraving.trim());
                  onClose();
                }}
                className="glint-sweep flex w-full items-center justify-center gap-2.5 rounded-full bg-plum py-4 text-xs font-semibold uppercase tracking-[0.22em] text-pearl shadow-luxury transition-all hover:bg-royal"
              >
                <ShoppingBag size={15} />
                <span>Add to Bag — {formatPrice(product.priceUSD, currency)}</span>
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
