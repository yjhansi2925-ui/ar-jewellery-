import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Globe2, Search } from 'lucide-react';
import type { CurrencyCode } from '../types';
import { CURRENCY_LIST, CURRENCY_RATES } from '../data/catalogue';

interface CurrencySelectorProps {
  currency: CurrencyCode;
  onChangeCurrency: (code: CurrencyCode) => void;
  variant?: 'pill' | 'card';
  align?: 'left' | 'right';
}

export const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  currency,
  onChangeCurrency,
  variant = 'pill',
  align = 'right',
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  const current = CURRENCY_RATES[currency] ?? CURRENCY_RATES.USD;
  const filtered = CURRENCY_LIST.filter((item) =>
    `${item.code} ${item.label} ${item.region}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Select currency and country"
        className={
          variant === 'card'
            ? 'inline-flex items-center gap-2 rounded-full border border-plum/15 bg-white/85 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-plum backdrop-blur-md transition-colors hover:border-champagne hover:bg-white'
            : 'inline-flex h-9 items-center gap-1 rounded-full border border-plum/10 bg-white/75 px-2.5 text-[10px] font-semibold tracking-[0.12em] text-plum transition-colors hover:border-champagne/60 hover:bg-white sm:px-3'
        }
      >
        <Globe2 size={12} className="text-royal" />
        <span>{current.symbol.trim()}</span>
        <span className={variant === 'card' ? '' : 'hidden sm:inline'}>{current.code}</span>
        <ChevronDown
          size={12}
          className={`text-iris transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute top-full z-[90] mt-2 w-64 overflow-hidden rounded-2xl border border-white/80 bg-pearl/95 p-2 shadow-luxury-lg backdrop-blur-xl ${
              align === 'left' ? 'left-0' : 'right-0'
            }`}
          >
            <div className="flex items-center gap-2 rounded-xl border border-plum/10 bg-white px-2.5 py-2">
              <Search size={13} className="shrink-0 text-iris" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Country or currency..."
                className="w-full bg-transparent text-[11px] text-plum outline-none placeholder:text-iris/60"
              />
            </div>

            <div className="mt-1.5 max-h-64 space-y-0.5 overflow-y-auto pr-0.5">
              {filtered.map((item) => {
                const active = item.code === currency;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      onChangeCurrency(item.code);
                      setOpen(false);
                      setQuery('');
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition-colors ${
                      active ? 'bg-plum text-pearl' : 'text-plum hover:bg-silk'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold">
                        <span>{item.code}</span>
                        <span className={active ? 'text-goldlight' : 'text-royal'}>
                          ({item.symbol.trim()})
                        </span>
                      </p>
                      <p
                        className={`truncate text-[10px] ${
                          active ? 'text-mist/85' : 'text-iris'
                        }`}
                      >
                        {item.region}
                      </p>
                    </div>
                    {active && <Check size={13} className="shrink-0 text-goldlight" />}
                  </button>
                );
              })}
              {filtered.length === 0 && (
                <p className="py-5 text-center text-[11px] text-iris">No matching currency.</p>
              )}
            </div>
            <p className="mt-1.5 border-t border-plum/10 px-2 pb-1 pt-1.5 text-[9px] text-iris/75">
              Prices auto-convert across Web, App & Bag.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
