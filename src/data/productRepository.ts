import type { EditionType, Product, ProductPageResult, ProductQuery } from '../types';
import { CATEGORY_MAP, PRODUCTS } from './catalogue';
import { IMITATION_PRODUCTS } from './imitationCatalogue';

const BASE_PRODUCTS: Product[] = [...PRODUCTS, ...IMITATION_PRODUCTS];

/**
 * Scalable product repository abstraction.
 * Ready to swap the backing source for Supabase / REST / GraphQL without changing UI components.
 */
export interface ProductDataAdapter {
  getAll(): Product[];
  queryPage(query: ProductQuery, page: number, pageSize: number): ProductPageResult;
  getById(id: string): Product | undefined;
  getRelated(product: Product, limit?: number): Product[];
  addProduct(product: Product): Product[];
}

const CUSTOM_DB_KEY = 'ar-maison-custom-products-v1';

function readStoredProducts(): Product[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_DB_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Product[]) : [];
  } catch {
    return [];
  }
}

function deduplicateProducts(list: Product[]): Product[] {
  const seenIds = new Set<string>();
  const seenNames = new Set<string>();
  const result: Product[] = [];

  for (const item of list) {
    const normName = item.name.trim().toLowerCase();
    if (seenIds.has(item.id) || seenNames.has(normName)) continue;
    seenIds.add(item.id);
    seenNames.add(normName);
    result.push(item);
  }
  return result;
}

export function filterAndSortProducts(list: Product[], query: ProductQuery): Product[] {
  const search = (query.search ?? '').trim().toLowerCase();
  const category = query.category ?? 'all';
  const group = query.group ?? 'All';
  const material = query.material ?? 'All';
  const minPrice = query.minPriceUSD ?? 0;
  const maxPrice = query.maxPriceUSD ?? Number.POSITIVE_INFINITY;
  const highlight = query.highlight ?? 'all';
  const edition = query.edition ?? 'all';
  const sort = query.sort ?? 'featured';

  const filtered = list.filter((p) => {
    const itemEdition: EditionType = p.edition ?? 'fine';
    if (edition !== 'all' && itemEdition !== edition) return false;

    if (category !== 'all' && p.category !== category) return false;

    if (category === 'all' && group !== 'All') {
      const catMeta = CATEGORY_MAP[p.category];
      if (!catMeta || catMeta.group !== group) return false;
    }

    if (material !== 'All' && !p.material.includes(material)) return false;

    if (p.priceUSD < minPrice || p.priceUSD > maxPrice) return false;

    if (highlight === 'new' && !p.isNewArrival) return false;
    if (highlight === 'bestseller' && !p.isBestSeller) return false;
    if (highlight === 'trending' && !p.isTrending) return false;

    if (search) {
      const meta = CATEGORY_MAP[p.category];
      const haystack = [
        p.name,
        p.subtitle,
        p.collection,
        p.sku,
        p.description,
        p.origin,
        p.purity,
        ...p.material,
        meta?.label ?? '',
        meta?.group ?? '',
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(search)) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (sort) {
      case 'price-asc':
        return a.priceUSD - b.priceUSD;
      case 'price-desc':
        return b.priceUSD - a.priceUSD;
      case 'popularity':
        return b.popularity - a.popularity;
      case 'rating':
        return b.rating - a.rating || b.reviewCount - a.reviewCount;
      case 'newest':
        return b.createdAt.localeCompare(a.createdAt);
      case 'discount':
        return (b.discountPercent ?? 0) - (a.discountPercent ?? 0) || b.popularity - a.popularity;
      case 'featured':
      default:
        return (
          Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) ||
          b.popularity - a.popularity
        );
    }
  });

  return sorted;
}

export function getRelatedProducts(all: Product[], product: Product, limit = 4): Product[] {
  const others = all.filter((p) => p.id !== product.id);
  const currentGroup = CATEGORY_MAP[product.category]?.group;

  return [...others]
    .sort((a, b) => {
      const score = (item: Product) => {
        let s = 0;
        if (item.category === product.category) s += 5;
        if (CATEGORY_MAP[item.category]?.group === currentGroup) s += 3;
        if (item.material.some((m) => product.material.includes(m))) s += 2;
        if (item.collection === product.collection) s += 2;
        s += item.popularity / 100;
        return s;
      };
      return score(b) - score(a);
    })
    .slice(0, limit);
}

export const localProductRepository: ProductDataAdapter = {
  getAll(): Product[] {
    return deduplicateProducts([...readStoredProducts(), ...BASE_PRODUCTS]);
  },

  queryPage(query: ProductQuery, page: number, pageSize: number): ProductPageResult {
    const all = filterAndSortProducts(this.getAll(), query);
    const total = all.length;
    const end = Math.max(pageSize, page * pageSize);
    const items = all.slice(0, end);
    return {
      items,
      total,
      page,
      pageSize,
      hasMore: end < total,
    };
  },

  getById(id: string): Product | undefined {
    return this.getAll().find((p) => p.id === id);
  },

  getRelated(product: Product, limit = 4): Product[] {
    return getRelatedProducts(this.getAll(), product, limit);
  },

  addProduct(product: Product): Product[] {
    const current = readStoredProducts();
    const merged = deduplicateProducts([product, ...current, ...BASE_PRODUCTS]);
    const customOnly = merged.filter((p) => !BASE_PRODUCTS.some((base) => base.id === p.id));
    try {
      window.localStorage.setItem(CUSTOM_DB_KEY, JSON.stringify(customOnly));
    } catch {
      // Ignore storage quota exceptions
    }
    return merged;
  },
};

const ENDLESS_ADJECTIVES = [
  'Celestial',
  'Imperial',
  'Opulent',
  'Aurelia',
  'Nocturne',
  'Velvet',
  'Sovereign',
  'Seraphina',
  'Luminescent',
  'Maharani',
  'Mirage',
  'Elysian',
];

const ENDLESS_FINISHES = [
  'Signature Edition',
  'Collector Run',
  'Festive Release',
  'Royal Capsule',
  'Atelier Reserve',
  'Bespoke Study',
];

/**
 * Generates an additional batch of unique Fine & Imitation creations dynamically
 * so the storefront supports genuinely unlimited browsing on demand.
 */
export function generateUnlimitedBatch(batchNumber: number, count = 8): Product[] {
  const seedPool = BASE_PRODUCTS;
  const generated: Product[] = [];
  for (let i = 0; i < count; i += 1) {
    const idx = (batchNumber * count + i) % seedPool.length;
    const base = seedPool[idx];
    const adj = ENDLESS_ADJECTIVES[(batchNumber * 3 + i) % ENDLESS_ADJECTIVES.length];
    const fin = ENDLESS_FINISHES[(batchNumber + i) % ENDLESS_FINISHES.length];
    const isImitation = (batchNumber + i) % 2 === 0;
    const baseCore = base.name.split(' ').slice(1).join(' ') || base.name;
    const newPrice = isImitation
      ? Math.max(22, Math.min(185, Math.round(34 + ((batchNumber * 17 + i * 19) % 130))))
      : Math.max(950, Math.round(base.priceUSD * (0.9 + ((i % 4) * 0.08))));
    const origPrice = Math.round(newPrice * (isImitation ? 1.38 : 1.14));

    generated.push({
      ...base,
      id: `vault-${batchNumber}-${i}-${base.id}`,
      sku: `AR-${isImitation ? 'IM' : 'FN'}-${String(batchNumber).padStart(2, '0')}${i + 1}`,
      name: `${adj} ${baseCore} ${batchNumber}.${i + 1}`,
      subtitle: `${isImitation ? 'Imitation Real-Look' : 'Fine Atelier'} · ${fin}`,
      collection: isImitation ? 'Imitation Vault' : 'Endless Maison Vault',
      edition: isImitation ? 'imitation' : 'fine',
      inspiredById: isImitation ? base.inspiredById ?? base.id : undefined,
      priceUSD: newPrice,
      originalPriceUSD: origPrice,
      discountPercent: Math.round(((origPrice - newPrice) / origPrice) * 100),
      purity: isImitation ? '1-Gram Gold / AAA CZ Plate' : base.purity,
      tag: isImitation ? 'Imitation · Endless' : 'Vault Reserve',
      isNewArrival: true,
      popularity: 80 + ((batchNumber + i) % 18),
      createdAt: new Date().toISOString().slice(0, 10),
    });
  }
  return generated;
}

export const PRICE_CEILING_USD = 26000;
