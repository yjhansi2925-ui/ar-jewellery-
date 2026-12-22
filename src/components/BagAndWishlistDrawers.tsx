import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { BagItem, CurrencyCode, Product } from '../types';
import { formatPrice, METAL_META } from '../data/catalogue';
import { StarGlyph } from './StarGlyph';

/* ---------------- BAG DRAWER ---------------- */
interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  products: Product[];
  currency: CurrencyCode;
  onClose: () => void;
  onUpdateQty: (idx: number, delta: number) => void;
  onRemove: (idx: number) => void;
  onClear: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  open,
  items,
  products,
  currency,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [checkedOut, setCheckedOut] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const originalTotalUSD = items.reduce((sum, item) => {
    const p = products.find((x) => x.id === item.productId);
    return sum + (p ? (p.originalPriceUSD ?? p.priceUSD) * item.quantity : 0);
  }, 0);

  const subtotalUSD = items.reduce((sum, item) => {
    const p = products.find((x) => x.id === item.productId);
    return sum + (p ? p.priceUSD * item.quantity : 0);
  }, 0);

  const saleSavingsUSD = Math.max(0, originalTotalUSD - subtotalUSD);
  const promoDiscountUSD = promoApplied ? subtotalUSD * 0.1 : 0;
  const finalTotalUSD = Math.max(0, subtotalUSD - promoDiscountUSD);

  const handleCheckout = () => {
    setCheckedOut(true);
    window.setTimeout(() => {
      onClear();
      setGiftNote('');
      setPromoApplied(false);
      setPromoInput('');
    }, 350);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[75] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setCheckedOut(false);
              onClose();
            }}
            className="absolute inset-0 bg-midnight/55 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-pearl shadow-luxury-lg"
          >
            <div className="flex items-center justify-between border-b border-plum/10 px-6 py-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-iris">
                  Your Velvet Coffret
                </p>
                <h2 className="font-serif text-2xl italic text-plum">
                  Shopping Bag ({items.reduce((a, b) => a + b.quantity, 0)})
                </h2>
              </div>
              <button
                onClick={() => {
                  setCheckedOut(false);
                  onClose();
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-plum/10 bg-white text-plum hover:bg-silk"
              >
                <X size={17} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkedOut ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-lavender/45 text-royal">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="mt-5 font-serif text-3xl italic text-plum">
                    Reservation Confirmed
                  </h3>
                  <p className="mt-2 max-w-xs text-xs font-light leading-relaxed text-iris">
                    This is a concept UI showcase—your lavender silk coffret demo order sparkles
                    with gratitude.
                  </p>
                  <button
                    onClick={() => {
                      setCheckedOut(false);
                      onClose();
                    }}
                    className="mt-6 rounded-full bg-plum px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-pearl"
                  >
                    Continue Exploring
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-silk text-iris">
                    <ShoppingBag size={24} strokeWidth={1.4} />
                  </div>
                  <p className="mt-4 font-serif text-2xl italic text-plum">Your bag is serene</p>
                  <p className="mt-1 text-xs font-light text-iris">
                    Add a luminaire ring, pendant, or pearl collar to preview your velvet box.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item, idx) => {
                    const product = products.find((p) => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <motion.div
                        layout
                        key={`${item.productId}-${item.metal}-${item.size}-${idx}`}
                        className="flex gap-3.5 rounded-2xl border border-plum/10 bg-white/85 p-3 shadow-sm"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          style={{ filter: product.imageFilter?.[item.metal] ?? 'none' }}
                          className="h-20 w-20 shrink-0 rounded-xl object-cover"
                        />
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <p className="truncate font-serif text-base italic text-plum">
                              {product.name}
                            </p>
                            <button
                              onClick={() => onRemove(idx)}
                              className="text-iris/60 hover:text-plum"
                              aria-label="Remove item"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                          <p className="text-[10px] text-iris">
                            <span
                              className={`mr-1.5 rounded-full px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.1em] ${
                                product.edition === 'imitation'
                                  ? 'bg-champagne/30 text-plum'
                                  : 'bg-plum/10 text-royal'
                              }`}
                            >
                              {product.edition === 'imitation' ? 'Imitation' : 'Fine'}
                            </span>
                            {METAL_META[item.metal].short} · Size {item.size}
                          </p>
                          {item.engraving && (
                            <p className="mt-0.5 text-[10px] italic text-champagne">
                              Engraved: “{item.engraving}”
                            </p>
                          )}
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="inline-flex items-center rounded-full border border-plum/15 bg-pearl">
                              <button
                                onClick={() => onUpdateQty(idx, -1)}
                                className="px-2 py-1 text-plum"
                              >
                                <Minus size={11} />
                              </button>
                              <span className="px-1.5 text-[11px] font-semibold text-plum">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQty(idx, 1)}
                                className="px-2 py-1 text-plum"
                              >
                                <Plus size={11} />
                              </button>
                            </div>
                            <span className="font-serif text-base font-medium text-royal">
                              {formatPrice(product.priceUSD * item.quantity, currency)}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}

                  <div className="rounded-2xl border border-dashed border-champagne/45 bg-silk/60 p-4">
                    <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                      <Sparkles size={12} className="text-champagne" /> Silk Card Note
                    </p>
                    <textarea
                      rows={2}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="Write a personal dedication sealed with wax..."
                      className="mt-2 w-full resize-none rounded-xl border border-plum/10 bg-white/80 p-2.5 text-xs text-plum outline-none placeholder:text-iris/50 focus:border-champagne"
                    />
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && !checkedOut && (
              <div className="border-t border-plum/10 bg-white/95 px-6 py-4 backdrop-blur-xl">
                {/* Optional Promo Code */}
                <div className="mb-3 flex items-center gap-2">
                  <input
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    placeholder="Promo code (try AR10)"
                    className="flex-1 rounded-full border border-plum/15 bg-pearl px-3.5 py-1.5 text-[11px] uppercase tracking-[0.12em] text-plum outline-none focus:border-champagne"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (promoInput.trim() === 'AR10') setPromoApplied(true);
                    }}
                    className="rounded-full border border-plum/20 bg-white px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-plum hover:bg-silk"
                  >
                    {promoApplied ? 'Applied ✓' : 'Apply'}
                  </button>
                </div>

                <div className="space-y-1.5 text-xs text-iris">
                  <div className="flex items-center justify-between">
                    <span>Subtotal ({items.reduce((a, b) => a + b.quantity, 0)} items)</span>
                    <span className="font-medium text-plum">{formatPrice(subtotalUSD, currency)}</span>
                  </div>
                  {saleSavingsUSD > 0 && (
                    <div className="flex items-center justify-between text-emerald-700">
                      <span>Catalog Savings</span>
                      <span>−{formatPrice(saleSavingsUSD, currency)}</span>
                    </div>
                  )}
                  {promoApplied && (
                    <div className="flex items-center justify-between text-emerald-700">
                      <span>Code AR10 (10% Off)</span>
                      <span>−{formatPrice(promoDiscountUSD, currency)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span>Insured Silk Courier</span>
                    <span className="font-medium text-royal">Complimentary</span>
                  </div>
                </div>
                <div className="mt-2.5 flex items-baseline justify-between border-t border-plum/10 pt-2.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-plum">
                    Cart Total
                  </span>
                  <span className="font-serif text-3xl font-medium italic text-plum">
                    {formatPrice(finalTotalUSD, currency)}
                  </span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="glint-sweep mt-3.5 w-full rounded-full bg-plum py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-pearl shadow-luxury transition-colors hover:bg-royal"
                >
                  Complete Demo Order
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- WISHLIST DRAWER ---------------- */
interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  products: Product[];
  currency: CurrencyCode;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  wishlistIds,
  products,
  currency,
  onClose,
  onToggleWishlist,
  onQuickView,
}) => {
  const saved = products.filter((p) => wishlistIds.includes(p.id));
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[75] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-midnight/55 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-pearl shadow-luxury-lg"
          >
            <div className="flex items-center justify-between border-b border-plum/10 px-6 py-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-iris">
                  Private Curation
                </p>
                <h2 className="font-serif text-2xl italic text-plum">
                  Saved Pieces ({saved.length})
                </h2>
              </div>
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-plum/10 bg-white text-plum hover:bg-silk"
              >
                <X size={17} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {saved.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <Heart size={28} strokeWidth={1.3} className="text-lavender" />
                  <p className="mt-4 font-serif text-2xl italic text-plum">No saved pieces yet</p>
                  <p className="mt-1 text-xs font-light text-iris">
                    Tap the heart on any creation to compose your private wish list.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {saved.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-3.5 rounded-2xl border border-plum/10 bg-white p-3"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-[72px] w-[72px] rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-lg italic text-plum">{p.name}</p>
                        <p className="text-xs text-iris">{formatPrice(p.priceUSD, currency)}</p>
                        <button
                          onClick={() => {
                            onClose();
                            onQuickView(p);
                          }}
                          className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-royal underline underline-offset-4"
                        >
                          Inspect
                        </button>
                      </div>
                      <button
                        onClick={() => onToggleWishlist(p.id)}
                        className="rounded-full p-2 text-royal hover:bg-silk"
                      >
                        <Heart size={16} className="fill-current" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- SEARCH OVERLAY ---------------- */
interface SearchOverlayProps {
  open: boolean;
  products: Product[];
  currency: CurrencyCode;
  onClose: () => void;
  onQuickView: (product: Product) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  open,
  products,
  currency,
  onClose,
  onQuickView,
}) => {
  const [query, setQuery] = useState('');
  const filtered = products.filter((p) =>
    `${p.name} ${p.subtitle} ${p.collection} ${p.category}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-midnight/60 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/60 bg-pearl/95 p-5 shadow-luxury-lg backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 rounded-full border border-plum/15 bg-white px-4 py-3">
              <Search size={18} className="text-iris" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search solitaires, pear drop, pearl collar..."
                className="flex-1 bg-transparent text-sm text-plum outline-none placeholder:text-iris/60"
              />
              <button onClick={onClose} className="text-iris hover:text-plum">
                <X size={18} />
              </button>
            </div>
            <div className="mt-4 max-h-80 space-y-2 overflow-y-auto pr-1">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    onClose();
                    onQuickView(p);
                  }}
                  className="flex w-full items-center gap-3.5 rounded-2xl p-2 text-left transition-colors hover:bg-silk"
                >
                  <img src={p.image} alt={p.name} className="h-14 w-14 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-lg italic text-plum">{p.name}</p>
                    <p className="text-[11px] text-iris">
                      {p.collection} · {p.carat}
                    </p>
                  </div>
                  <span className="font-serif text-base text-royal">
                    {formatPrice(p.priceUSD, currency)}
                  </span>
                </button>
              ))}
              {filtered.length === 0 && (
                <p className="py-8 text-center text-xs text-iris">No creations match “{query}”.</p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- PRIVATE VIEWING MODAL ---------------- */
interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ open, onClose }) => {
  const [salon, setSalon] = useState('Paris · Place Vendôme');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            className="absolute inset-0 bg-midnight/65 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative z-10 w-full max-w-md rounded-[2rem] border border-white/75 bg-pearl p-7 shadow-luxury-lg"
          >
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-plum/10 bg-white text-plum"
            >
              <X size={16} />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-lavender/45 text-royal">
                  <StarGlyph size={24} />
                </span>
                <h3 className="mt-4 font-serif text-3xl italic text-plum">Invitation Sent</h3>
                <p className="mt-2 text-xs font-light text-iris">
                  We look forward to welcoming you at {salon}. (UI showcase demo)
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="mt-6 rounded-full bg-plum px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-pearl"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-champagne">
                  <Calendar size={12} /> Private Concierge
                </p>
                <h3 className="mt-2 font-serif text-3xl italic text-plum">
                  Reserve a Private Salon
                </h3>
                <p className="mt-1 text-xs font-light text-iris">
                  Experience our High Jewellery pieces with champagne and natural daylight viewing.
                </p>

                <div className="mt-5 space-y-3">
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  />
                  <div className="grid grid-cols-1 gap-2">
                    {['Paris · Place Vendôme', 'Geneva · Rue du Rhône', 'Private Virtual Salon'].map(
                      (s) => (
                        <button
                          type="button"
                          key={s}
                          onClick={() => setSalon(s)}
                          className={`rounded-full border px-4 py-2 text-left text-xs transition-colors ${
                            salon === s
                              ? 'border-plum bg-plum text-pearl'
                              : 'border-plum/15 bg-white text-plum hover:border-champagne'
                          }`}
                        >
                          {s}
                        </button>
                      )
                    )}
                  </div>
                </div>
                <button
                  type="submit"
                  className="glint-sweep mt-5 w-full rounded-full bg-plum py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-pearl hover:bg-royal"
                >
                  Request Appointment
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
