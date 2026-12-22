import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Eye, ShieldCheck, ShoppingBag, Sparkles, Trophy, XCircle } from 'lucide-react';
import type { CurrencyCode, Product } from '../types';
import { formatPrice } from '../data/catalogue';
import { StarGlyph } from './StarGlyph';

interface FineVsImitationLabProps {
  products: Product[];
  currency: CurrencyCode;
  onOpenDetails: (product: Product) => void;
  onAddToBag: (product: Product) => void;
}

export const FineVsImitationLab: React.FC<FineVsImitationLabProps> = ({
  products,
  currency,
  onOpenDetails,
  onAddToBag,
}) => {
  // Pair each imitation piece that has an inspiredById with its fine twin
  const pairs = useMemo(() => {
    return products
      .filter((p) => p.edition === 'imitation' && p.inspiredById)
      .map((imitation) => {
        const fine = products.find((f) => f.id === imitation.inspiredById);
        return fine ? { fine, imitation } : null;
      })
      .filter((pair): pair is { fine: Product; imitation: Product } => Boolean(pair))
      .slice(0, 6);
  }, [products]);

  const [pairIdx, setPairIdx] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<'A' | 'B' | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const currentPair = pairs[pairIdx];
  if (!currentPair) return null;

  // Deterministic swap pattern so the real one alternates convincingly
  const fineIsSlotA = pairIdx % 2 === 1;
  const slotA = fineIsSlotA ? currentPair.fine : currentPair.imitation;
  const slotB = fineIsSlotA ? currentPair.imitation : currentPair.fine;

  const revealed = selectedSlot !== null;
  const guessedCorrectly =
    revealed && ((selectedSlot === 'A' && fineIsSlotA) || (selectedSlot === 'B' && !fineIsSlotA));

  const handleGuess = (slot: 'A' | 'B') => {
    if (revealed) return;
    setSelectedSlot(slot);
    const isCorrect = (slot === 'A' && fineIsSlotA) || (slot === 'B' && !fineIsSlotA);
    setScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleSelectPair = (idx: number) => {
    setPairIdx(idx);
    setSelectedSlot(null);
  };

  const savingsPercent = Math.round(
    ((currentPair.fine.priceUSD - currentPair.imitation.priceUSD) / currentPair.fine.priceUSD) * 100
  );

  return (
    <section
      id="real-vs-imitation"
      className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24"
    >
      <div className="relative overflow-hidden rounded-[2.6rem] border border-champagne/40 bg-gradient-to-br from-pearl via-silk/90 to-pearl p-6 shadow-luxury sm:p-10 md:p-12">
        {/* Soft aura lighting */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-champagne/25 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-lavender/45 blur-[100px]" />

        {/* Header */}
        <div className="relative z-10 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-champagne/50 bg-white/85 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-plum">
              <Eye size={12} className="text-champagne" /> Spot The Real Challenge
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light italic leading-tight text-plum sm:text-5xl">
              Fine <span className="text-royal">vs</span> Real-Look{' '}
              <span className="text-champagne">Imitation</span>
            </h2>
            <p className="mt-2 max-w-xl text-xs font-light leading-relaxed text-iris sm:text-sm">
              Our <strong>Imitation Edition</strong> mirrors solid gold & GIA diamond icons so
              closely people can’t tell them apart — test your eye below, then choose{' '}
              <strong>Fine Heirloom</strong> or <strong>Imitation Edition</strong> with complete
              transparency before buying.
            </p>
          </div>

          <div className="flex items-center gap-2.5 rounded-full border border-plum/10 bg-white/90 px-4 py-2 shadow-sm">
            <Trophy size={15} className="text-champagne" />
            <span className="text-[11px] font-semibold text-plum">
              Eye Score: {score.correct} / {score.total}
            </span>
          </div>
        </div>

        {/* Twin Pair Selector Pills */}
        <div className="no-scrollbar relative z-10 mt-6 flex items-center gap-2 overflow-x-auto pb-1">
          {pairs.map((p, idx) => {
            const active = idx === pairIdx;
            return (
              <button
                key={p.imitation.id}
                onClick={() => handleSelectPair(idx)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] transition-all ${
                  active
                    ? 'border-plum bg-plum text-goldlight shadow-sm'
                    : 'border-plum/10 bg-white/80 text-iris hover:border-champagne hover:text-plum'
                }`}
              >
                {p.fine.name.split(' ').slice(0, 2).join(' ')}
              </button>
            );
          })}
        </div>

        {/* Side-by-Side Guessing Arena */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPair.imitation.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 mt-7 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {[
              { slot: 'A' as const, item: slotA, isFine: fineIsSlotA },
              { slot: 'B' as const, item: slotB, isFine: !fineIsSlotA },
            ].map(({ slot, item, isFine }) => {
              const isSelected = selectedSlot === slot;
              return (
                <div
                  key={slot}
                  className={`flex flex-col overflow-hidden rounded-[2rem] border-2 bg-white/95 p-3 transition-all duration-300 ${
                    revealed
                      ? isFine
                        ? 'border-champagne shadow-gold'
                        : 'border-royal/40 shadow-glass'
                      : 'border-white hover:border-champagne/70 hover:shadow-luxury'
                  }`}
                >
                  <div className="relative aspect-[4/3.2] overflow-hidden rounded-[1.5rem] bg-silk">
                    <img
                      src={item.image}
                      alt={`Creation ${slot}`}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      style={
                        !isFine && !revealed
                          ? { filter: 'contrast(1.03) brightness(1.02)' }
                          : undefined
                      }
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-midnight/80 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-goldlight backdrop-blur-md">
                      Creation {slot}
                    </span>
                    {revealed && (
                      <span
                        className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] shadow-md ${
                          isFine
                            ? 'bg-champagne text-midnight'
                            : 'bg-royal text-pearl'
                        }`}
                      >
                        {isFine ? 'Real Fine' : 'Imitation Edition'}
                      </span>
                    )}
                  </div>

                  {!revealed ? (
                    <button
                      onClick={() => handleGuess(slot)}
                      className="glint-sweep mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-plum py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-pearl transition-colors hover:bg-royal"
                    >
                      <StarGlyph size={11} className="text-goldlight" />
                      <span>Guess: Creation {slot} is Real</span>
                    </button>
                  ) : (
                    <div className="mt-3 space-y-2.5 px-2 pb-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif text-2xl font-medium italic leading-tight text-plum">
                            {item.name}
                          </h3>
                          <p className="text-[11px] text-iris">{item.purity}</p>
                        </div>
                        <p className="font-serif text-2xl font-semibold text-royal">
                          {formatPrice(item.priceUSD, currency)}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-silk/70 p-2.5 text-[10px]">
                        <div>
                          <span className="block uppercase tracking-[0.16em] text-iris">
                            Stone / Finish
                          </span>
                          <span className="font-semibold text-plum">{item.carat}</span>
                        </div>
                        <div>
                          <span className="block uppercase tracking-[0.16em] text-iris">
                            Authenticity Seal
                          </span>
                          <span className="font-semibold text-plum">
                            {isFine ? 'Hallmarked Real' : 'Honest Imitation'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onOpenDetails(item)}
                          className="flex-1 rounded-full border border-plum/20 bg-white py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-plum hover:bg-silk"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => onAddToBag(item)}
                          className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                            isFine
                              ? 'bg-plum text-pearl hover:bg-royal'
                              : 'bg-champagne text-midnight hover:bg-goldlight'
                          }`}
                        >
                          <ShoppingBag size={12} />
                          <span>{isFine ? 'Buy Real' : 'Buy Imitation'}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {isSelected && revealed && (
                    <div
                      className={`mt-2 flex items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-semibold ${
                        guessedCorrectly
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {guessedCorrectly ? (
                        <>
                          <CheckCircle2 size={14} />
                          <span>Sharp eye! You spotted the real fine piece.</span>
                        </>
                      ) : (
                        <>
                          <XCircle size={14} />
                          <span>Fooled! Our Imitation Edition looks virtually identical.</span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom transparency banner */}
        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-plum/10 bg-white/85 px-5 py-3.5 text-xs text-iris">
          <p className="flex items-center gap-2">
            <ShieldCheck size={16} className="shrink-0 text-emerald-700" />
            <span>
              <strong className="text-plum">Zero Checkout Confusion:</strong> Every product card,
              detail page, and shopping bag line clearly seals{' '}
              <strong className="text-plum">Fine Jewellery</strong> vs{' '}
              <strong className="text-royal">Imitation Edition</strong> (save up to{' '}
              <strong className="text-emerald-700">{savingsPercent}%</strong> on this twin).
            </span>
          </p>

          {revealed && (
            <button
              onClick={() => handleSelectPair((pairIdx + 1) % pairs.length)}
              className="inline-flex items-center gap-1.5 rounded-full bg-plum px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-goldlight hover:bg-royal"
            >
              <Sparkles size={11} />
              <span>Try Next Twin →</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
