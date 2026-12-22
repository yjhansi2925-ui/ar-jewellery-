import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import type { CurrencyCode, MetalFinish, Product } from '../types';
import { CATEGORY_MAP, formatPrice, METAL_META } from '../data/catalogue';

interface ProductCardProps {
  product: Product;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product, metal?: MetalFinish) => void;
  onOpenDetails: (product: Product, metal?: MetalFinish) => void;
  onAddToBag: (product: Product, metal: MetalFinish) => void;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onOpenDetails,
  onAddToBag,
  index = 0,
}) => {
  const [selectedMetal, setSelectedMetal] = useState<MetalFinish>(product.availableMetals[0]);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 6,
      rotateY: (x - 0.5) * 6,
      glowX: x * 100,
      glowY: y * 100,
    });
  };

  const resetTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  const activeFilter = product.imageFilter?.[selectedMetal] ?? 'none';
  const categoryLabel = CATEGORY_MAP[product.category]?.shortLabel ?? product.collection;
  const lowStock = product.availability === 'Only 2 Left' || product.availability === 'Low Stock';

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.04, 0.24), ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transformStyle: 'preserve-3d',
      }}
      className="group relative flex flex-col overflow-hidden rounded-[1.85rem] border border-white/85 bg-white/80 p-2.5 shadow-glass backdrop-blur-xl transition-[transform,box-shadow] duration-300 ease-out hover:shadow-luxury-lg"
    >
      {/* Dynamic specular glint overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-20 rounded-[1.85rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(280px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(255,255,255,0.42), transparent 65%)`,
        }}
      />

      {/* Image Frame */}
      <div className="relative aspect-[4/4.35] overflow-hidden rounded-[1.45rem] bg-silk">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          onClick={() => onOpenDetails(product, selectedMetal)}
          style={{
            objectPosition: product.objectPosition ?? 'center',
            filter: activeFilter,
          }}
          className="h-full w-full cursor-pointer object-cover transition-all duration-700 group-hover:scale-[1.06]"
        />

        {/* Top badges */}
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-col items-start gap-1.5">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.18em] shadow-sm backdrop-blur-md ${
                product.edition === 'imitation'
                  ? 'bg-champagne/95 text-midnight'
                  : 'bg-midnight/80 text-goldlight'
              }`}
            >
              {product.edition === 'imitation' ? 'Imitation · Real-Look' : 'Fine Jewellery'}
            </span>
            {product.tag && (
              <span className="rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-plum shadow-sm backdrop-blur-md">
                {product.tag}
              </span>
            )}
            {product.discountPercent && product.discountPercent > 0 && (
              <span className="rounded-full bg-royal px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.12em] text-goldlight shadow-sm">
                −{product.discountPercent}% OFF
              </span>
            )}
          </div>

          <motion.button
            whileTap={{ scale: 0.78 }}
            onClick={() => onToggleWishlist(product.id)}
            aria-label={isWishlisted ? 'Remove from saved' : 'Save piece'}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full backdrop-blur-md transition-colors ${
              isWishlisted
                ? 'bg-royal text-pearl shadow-md'
                : 'bg-white/85 text-plum hover:bg-white'
            }`}
          >
            <Heart size={15} className={isWishlisted ? 'fill-current' : ''} />
          </motion.button>
        </div>

        {/* Slide-up Hover Actions */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex translate-y-2 items-center gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={() => onQuickView(product, selectedMetal)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white/95 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-plum shadow-md backdrop-blur-md transition-colors hover:bg-white"
          >
            <Eye size={13} />
            <span>Quick View</span>
          </button>
          <button
            onClick={() => onAddToBag(product, selectedMetal)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-plum/95 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-pearl shadow-md backdrop-blur-md transition-colors hover:bg-royal"
          >
            <ShoppingBag size={13} />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* Product Copy */}
      <div className="flex flex-1 flex-col px-2.5 pb-2 pt-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[9px] font-semibold uppercase tracking-[0.2em] text-iris">
            {categoryLabel}
          </p>
          <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-plum">
            <Star size={10} className="fill-champagne text-champagne" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="font-normal text-iris/75">({product.reviewCount})</span>
          </span>
        </div>

        <h3
          onClick={() => onOpenDetails(product, selectedMetal)}
          className="mt-1 cursor-pointer font-serif text-xl font-medium italic leading-tight text-plum transition-colors hover:text-royal line-clamp-1"
        >
          {product.name}
        </h3>
        <p className="mt-0.5 truncate text-[11px] font-light text-iris">{product.subtitle}</p>

        {/* Price + Original Price */}
        <div className="mt-2.5 flex items-baseline gap-2">
          <span className="font-serif text-xl font-semibold text-royal">
            {formatPrice(product.priceUSD, currency)}
          </span>
          {product.originalPriceUSD && (
            <span className="text-xs text-iris/65 line-through">
              {formatPrice(product.originalPriceUSD, currency)}
            </span>
          )}
          <span
            className={`ml-auto inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.12em] ${
              lowStock ? 'text-amber-700' : 'text-emerald-700'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                lowStock ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
            />
            {product.availability}
          </span>
        </div>

        {/* Bottom row: Metal Finish swatches & primary material */}
        <div className="mt-auto flex items-center justify-between border-t border-plum/10 pt-3">
          <div className="flex items-center gap-1.5">
            {product.availableMetals.map((metal) => {
              const active = selectedMetal === metal;
              return (
                <button
                  key={metal}
                  onClick={() => setSelectedMetal(metal)}
                  title={METAL_META[metal].label}
                  className={`flex h-5 w-5 items-center justify-center rounded-full transition-transform ${
                    active ? 'scale-110 ring-1 ring-plum ring-offset-1' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full"
                    style={{ background: METAL_META[metal].swatch }}
                  />
                </button>
              );
            })}
            <span className="ml-1 text-[10px] text-iris">{METAL_META[selectedMetal].short}</span>
          </div>

          <button
            onClick={() => onOpenDetails(product, selectedMetal)}
            className="text-[10px] font-semibold uppercase tracking-[0.14em] text-royal hover:text-champagne"
          >
            Details →
          </button>
        </div>
      </div>
    </motion.article>
  );
};
