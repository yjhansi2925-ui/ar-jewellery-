import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpDown,
  Flame,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import type {
  CategoryGroup,
  CategoryKey,
  CurrencyCode,
  EditionType,
  HighlightFilter,
  MaterialType,
  SortOption,
} from '../types';
import {
  ALL_CATEGORIES,
  CATEGORY_GROUPS,
  formatPrice,
  MATERIAL_OPTIONS,
} from '../data/catalogue';
import { PRICE_CEILING_USD } from '../data/productRepository';

interface FilterToolbarProps {
  search: string;
  onChangeSearch: (v: string) => void;
  category: CategoryKey;
  onChangeCategory: (c: CategoryKey) => void;
  group: CategoryGroup;
  onChangeGroup: (g: CategoryGroup) => void;
  material: MaterialType | 'All';
  onChangeMaterial: (m: MaterialType | 'All') => void;
  maxPriceUSD: number;
  onChangeMaxPrice: (val: number) => void;
  highlight: HighlightFilter;
  onChangeHighlight: (h: HighlightFilter) => void;
  edition: 'all' | EditionType;
  onChangeEdition: (e: 'all' | EditionType) => void;
  sort: SortOption;
  onChangeSort: (s: SortOption) => void;
  currency: CurrencyCode;
  totalMatches: number;
  onResetAll: () => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'popularity', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'New Arrivals' },
  { value: 'discount', label: 'Best Offers' },
];

export const FilterToolbar: React.FC<FilterToolbarProps> = ({
  search,
  onChangeSearch,
  category,
  onChangeCategory,
  group,
  onChangeGroup,
  material,
  onChangeMaterial,
  maxPriceUSD,
  onChangeMaxPrice,
  highlight,
  onChangeHighlight,
  edition,
  onChangeEdition,
  sort,
  onChangeSort,
  currency,
  totalMatches,
  onResetAll,
}) => {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const visibleCategories =
    group === 'All'
      ? ALL_CATEGORIES
      : ALL_CATEGORIES.filter((c) => c.group === group);

  const hasActiveFilters =
    Boolean(search.trim()) ||
    category !== 'all' ||
    group !== 'All' ||
    material !== 'All' ||
    maxPriceUSD < PRICE_CEILING_USD ||
    highlight !== 'all' ||
    edition !== 'all';

  return (
    <div className="mx-auto mt-8 w-full max-w-7xl space-y-4">
      {/* Row 0: Edition Switcher — All / Fine Heirloom / Imitation Edition */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {[
          { key: 'all' as const, label: 'All Editions (Fine + Imitation)' },
          { key: 'fine' as const, label: 'Fine Jewellery (18K / 22K / GIA)' },
          { key: 'imitation' as const, label: 'Imitation Edition (Real-Look)' },
        ].map((item) => {
          const active = edition === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onChangeEdition(item.key)}
              className={`rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all ${
                active
                  ? item.key === 'imitation'
                    ? 'border-champagne bg-champagne text-midnight shadow-gold'
                    : 'border-plum bg-plum text-goldlight shadow-luxury'
                  : 'border-plum/15 bg-white/85 text-iris hover:border-champagne hover:text-plum'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Row 1: Search Bar + Highlights + Sort + Advanced Filter Toggle */}
      <div className="silk-glass flex flex-col gap-3 rounded-[1.8rem] p-3 lg:flex-row lg:items-center">
        {/* Live Search */}
        <div className="flex flex-1 items-center gap-2.5 rounded-full border border-plum/10 bg-white px-4 py-2.5">
          <Search size={15} className="shrink-0 text-iris" />
          <input
            value={search}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Search diamond rings, watches, temple gold, sapphire..."
            className="w-full bg-transparent text-xs text-plum outline-none placeholder:text-iris/60"
          />
          {search && (
            <button
              onClick={() => onChangeSearch('')}
              className="text-iris hover:text-plum"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Highlight Quick Filters */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
          {[
            { key: 'all' as const, label: 'All', icon: null },
            { key: 'new' as const, label: 'New Arrivals', icon: Sparkles },
            { key: 'bestseller' as const, label: 'Best Sellers', icon: Flame },
            { key: 'trending' as const, label: 'Trending', icon: TrendingUp },
          ].map(({ key, label, icon: Icon }) => {
            const active = highlight === key;
            return (
              <button
                key={key}
                onClick={() => onChangeHighlight(key)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'border-plum bg-plum text-pearl'
                    : 'border-plum/10 bg-white/85 text-iris hover:text-plum'
                }`}
              >
                {Icon && <Icon size={11} />}
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Sort & Filter Controls */}
        <div className="flex items-center gap-2">
          <div className="relative flex items-center rounded-full border border-plum/10 bg-white px-3 py-2">
            <ArrowUpDown size={13} className="mr-1.5 shrink-0 text-royal" />
            <select
              value={sort}
              onChange={(e) => onChangeSort(e.target.value as SortOption)}
              aria-label="Sort products"
              className="bg-transparent text-[11px] font-semibold text-plum outline-none"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setFiltersOpen((o) => !o)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
              filtersOpen
                ? 'border-royal bg-royal text-pearl'
                : 'border-plum/15 bg-white text-plum hover:border-champagne'
            }`}
          >
            <SlidersHorizontal size={13} />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Row 2: Category Groups */}
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
        {CATEGORY_GROUPS.map((g) => {
          const active = group === g && category === 'all';
          return (
            <button
              key={g}
              onClick={() => {
                onChangeGroup(g);
                onChangeCategory('all');
              }}
              className={`relative shrink-0 rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                active
                  ? 'bg-plum text-pearl shadow-sm'
                  : 'border border-plum/10 bg-white/75 text-iris hover:border-champagne hover:text-plum'
              }`}
            >
              {g}
            </button>
          );
        })}
      </div>

      {/* Row 3: All 24 Luxury Categories Scroll Strip */}
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-plum/10 bg-silk/65 p-2">
        <button
          onClick={() => onChangeCategory('all')}
          className={`shrink-0 rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-all ${
            category === 'all'
              ? 'bg-royal text-goldlight shadow-sm'
              : 'bg-white/80 text-plum hover:bg-white'
          }`}
        >
          All 24 Categories
        </button>
        {visibleCategories.map((cat) => {
          const active = category === cat.key;
          return (
            <button
              key={cat.key}
              onClick={() => onChangeCategory(cat.key)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[10px] font-medium tracking-[0.06em] transition-all ${
                active
                  ? 'bg-plum text-pearl shadow-sm'
                  : 'bg-white/80 text-iris hover:bg-white hover:text-plum'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Expandable Advanced Material & Price Range Panel */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 gap-6 rounded-[1.8rem] border border-white/85 bg-white/80 p-5 shadow-glass backdrop-blur-xl md:grid-cols-12">
              {/* Material Filter */}
              <div className="md:col-span-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-plum">
                  Filter by Material & Gemstone
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {MATERIAL_OPTIONS.map((m) => (
                    <button
                      key={m}
                      onClick={() => onChangeMaterial(m)}
                      className={`rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition-colors ${
                        material === m
                          ? 'border-plum bg-plum text-pearl'
                          : 'border-plum/15 bg-pearl text-iris hover:border-champagne hover:text-plum'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Slider */}
              <div className="md:col-span-5">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-plum">
                    Maximum Price
                  </p>
                  <span className="font-serif text-lg font-medium italic text-royal">
                    Up to {formatPrice(maxPriceUSD, currency)}
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={PRICE_CEILING_USD}
                  step={50}
                  value={maxPriceUSD}
                  onChange={(e) => onChangeMaxPrice(Number(e.target.value))}
                  className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-lavender accent-[#2D1154]"
                />
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[
                    { label: 'Under $100', val: 100 },
                    { label: 'Under $250', val: 250 },
                    { label: 'Under $3,000', val: 3000 },
                    { label: 'Under $7,500', val: 7500 },
                    { label: 'All Prices', val: PRICE_CEILING_USD },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      onClick={() => onChangeMaxPrice(preset.val)}
                      className={`rounded-full border px-3 py-1 text-[10px] font-medium transition-colors ${
                        maxPriceUSD === preset.val
                          ? 'border-royal bg-lavender/45 text-royal'
                          : 'border-plum/10 bg-white text-iris hover:text-plum'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Result Count & Reset Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-iris">
        <p>
          Showing <strong className="font-semibold text-plum">{totalMatches}</strong> curated
          creation{totalMatches === 1 ? '' : 's'}
          {category !== 'all' ? (
            <>
              {' '}
              in{' '}
              <strong className="text-royal">
                {ALL_CATEGORIES.find((c) => c.key === category)?.label}
              </strong>
            </>
          ) : null}
        </p>

        {hasActiveFilters && (
          <button
            onClick={onResetAll}
            className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-royal hover:text-plum"
          >
            <RotateCcw size={11} />
            <span>Reset Filters</span>
          </button>
        )}
      </div>
    </div>
  );
};
