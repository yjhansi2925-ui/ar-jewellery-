import type { CategoryKey, MetalFinish, Product } from '../types';
import { PRODUCTS } from './catalogue';

const ATELIER_PREFIXES = [
  'Étoile',
  'Solstice',
  'Vespera',
  'Lumière',
  'Célestia',
  'Aurelia',
  'Nacre',
  'Zéphyr',
  'Rêverie',
  'Mirage',
  'Opaline',
  'Impérial',
  'Souveraine',
  'Améthyste',
  'Valois',
  'Bellecour',
  'Délice',
  'Château',
  'Palais',
  'Marquise',
  'Vénus',
  'Élysée',
  'Irisée',
  'Sérénade',
];

const GEM_NOTES = [
  'Kashmir Sapphire',
  'Muzo Emerald',
  'Golconda Diamond',
  'Padparadscha',
  'Burmese Ruby',
  'South Sea Pearl',
  'Paraiba Tourmaline',
  'Blush Morganite',
  'Champagne Brilliant',
  'Imperial Amethyst',
  'Akoya Pearl',
  'Aquamarine Drop',
];

const ORIGINS = [
  'Place Vendôme, Paris',
  'Geneva High Atelier',
  'Jaipur Royal House',
  'Antwerp Diamond Guild',
  'Milan Goldsmiths',
  'Kyoto Pearl Salon',
];

const CATEGORY_META: Record<
  Exclude<CategoryKey, 'all'>,
  { label: string; nouns: string[]; sizes: string[]; baseUSD: number }
> = {
  rings: {
    label: '1. Rings',
    nouns: ['Solitaire Ring', 'Halo Band', 'Cathedral Ring', 'Pavé Signet', 'East-West Ring'],
    sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8'],
    baseUSD: 4400,
  },
  necklaces: {
    label: '2. Necklaces',
    nouns: ['Pendant Necklace', 'Rivière Collar', 'Silk Drop Chain', 'Lariat Necklace', 'Medallion'],
    sizes: ['16 in', '18 in', '20 in'],
    baseUSD: 5200,
  },
  earrings: {
    label: '3. Earrings',
    nouns: ['Drop Earrings', 'Chandeliers', 'Halo Studs', 'Sculpted Hoops', 'Climber Pair'],
    sizes: ['Standard Drop', 'Petite Drop'],
    baseUSD: 2450,
  },
  bracelets: {
    label: '4. Bracelets',
    nouns: ['Tennis Bracelet', 'Pavé Bangle', 'Sculpted Cuff', 'Link Chain', 'Charm Bracelet'],
    sizes: ['6.5 in', '7 in', '7.5 in'],
    baseUSD: 3650,
  },
  bridal: {
    label: '5. Bridal',
    nouns: ['Bridal Suite', 'Eternity Duo', 'Vow Stack', 'Heirloom Parure', 'Troussseau Set'],
    sizes: ['5', '5.5', '6', '6.5', '7', 'Custom Fit'],
    baseUSD: 8200,
  },
  'high-jewellery': {
    label: '6. High Jewellery',
    nouns: ['Couture Collar', 'Gala Brooch', 'Vault Edition', 'Salon Tiara', 'Royal Parure'],
    sizes: ['Private Salon Allocation'],
    baseUSD: 14800,
  },
};

const TONE_FILTERS: Record<MetalFinish, string>[] = [
  {
    champagne: 'hue-rotate(12deg) saturate(1.1) contrast(1.03)',
    rose: 'sepia(0.18) hue-rotate(-14deg) saturate(1.12)',
    platinum: 'saturate(0.45) brightness(1.05) contrast(1.05)',
  },
  {
    champagne: 'hue-rotate(-8deg) saturate(1.08) brightness(1.03)',
    rose: 'sepia(0.14) hue-rotate(-18deg) saturate(1.15)',
    platinum: 'saturate(0.32) brightness(1.08) contrast(1.04)',
  },
  {
    champagne: 'contrast(1.07) saturate(1.14)',
    rose: 'sepia(0.22) hue-rotate(-10deg) saturate(1.12)',
    platinum: 'saturate(0.75) brightness(1.02) contrast(1.08)',
  },
  {
    champagne: 'brightness(1.04) saturate(0.96) contrast(1.02)',
    rose: 'sepia(0.16) saturate(1.06)',
    platinum: 'saturate(0.25) brightness(1.06) contrast(1.05)',
  },
];

// Group base photography by category so generated editions ALWAYS match the category
const CATEGORY_IMAGES: Record<Exclude<CategoryKey, 'all'>, string[]> = {
  rings: PRODUCTS.filter((p) => p.category === 'rings').map((p) => p.image),
  necklaces: PRODUCTS.filter((p) => p.category === 'necklaces').map((p) => p.image),
  earrings: PRODUCTS.filter((p) => p.category === 'earrings').map((p) => p.image),
  bracelets: PRODUCTS.filter((p) => p.category === 'bracelets').map((p) => p.image),
  bridal: PRODUCTS.filter((p) => p.category === 'bridal').map((p) => p.image),
  'high-jewellery': PRODUCTS.filter((p) => p.category === 'high-jewellery').map((p) => p.image),
};

const ALL_CATEGORIES: Exclude<CategoryKey, 'all'>[] = [
  'rings',
  'necklaces',
  'earrings',
  'bracelets',
  'bridal',
  'high-jewellery',
];

export function generateVaultBatch(
  startIndex: number,
  count: number,
  preferredCategory: CategoryKey = 'all'
): Product[] {
  const results: Product[] = [];

  for (let i = 0; i < count; i++) {
    const seq = startIndex + i;
    const cat =
      preferredCategory !== 'all'
        ? preferredCategory
        : ALL_CATEGORIES[seq % ALL_CATEGORIES.length];

    const meta = CATEGORY_META[cat];
    const prefix = ATELIER_PREFIXES[(seq * 5 + 3) % ATELIER_PREFIXES.length];
    const noun = meta.nouns[(seq * 3 + 1) % meta.nouns.length];
    const gem = GEM_NOTES[(seq * 7 + 2) % GEM_NOTES.length];
    const origin = ORIGINS[(seq * 2 + 1) % ORIGINS.length];
    const imgPool = CATEGORY_IMAGES[cat];
    const image = imgPool[seq % imgPool.length];
    const imageFilter = TONE_FILTERS[seq % TONE_FILTERS.length];

    const caratValue = (1.15 + ((seq * 37) % 58) * 0.1).toFixed(2);
    const priceUSD = meta.baseUSD + ((seq * 733) % 9400);
    const editionNum = String(seq + 1).padStart(3, '0');

    results.push({
      id: `vault-${cat}-${seq + 1}`,
      name: `${prefix} ${noun}`,
      subtitle: `${gem} · Vault Edition #${editionNum}`,
      collection: `${meta.label} · AR Vault`,
      category: cat,
      priceUSD: Math.round(priceUSD / 10) * 10,
      image,
      objectPosition: 'center center',
      imageFilter,
      carat: `${caratValue} ctw`,
      clarity: seq % 2 === 0 ? 'VVS1 · Color D' : 'IF · Color E',
      purity: seq % 3 === 0 ? '950 Pure Platinum' : '18K Recycled Gold',
      origin,
      tag: `Vault #${editionNum}`,
      description: `An archival AR Vault creation pairing ${gem.toLowerCase()} radiance with hand-finished precious metalwork crafted inside our ${origin} atelier.`,
      craftNote: 'Individually numbered edition from the limitless AR digital vault.',
      sizes: meta.sizes,
      availableMetals: ['champagne', 'rose', 'platinum'],
      stockNote: 'Made to order · Bespoke vault allocation',
    });
  }

  return results;
}
