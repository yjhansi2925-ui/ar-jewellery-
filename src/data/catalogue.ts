import type { CraftChapter, CurrencyCode, MetalFinish, PressQuote, Product } from '../types';

export const METAL_META: Record<
  MetalFinish,
  { label: string; short: string; swatch: string; ring: string; note: string }
> = {
  champagne: {
    label: '18K Champagne Gold',
    short: 'Champagne',
    swatch: 'linear-gradient(135deg, #F0DDB8 0%, #C9A46C 58%, #9D7743 100%)',
    ring: '#C9A46C',
    note: 'Warm satin gold alloy signature to the Maison',
  },
  rose: {
    label: '18K Blush Rose Gold',
    short: 'Rose Gold',
    swatch: 'linear-gradient(135deg, #F2D3C4 0%, #D9A18E 56%, #B07260 100%)',
    ring: '#D9A18E',
    note: 'Hand-blushed rose gold with mirror polish',
  },
  platinum: {
    label: '950 Pure Platinum',
    short: 'Platinum',
    swatch: 'linear-gradient(135deg, #F5F7FA 0%, #CFD4DF 58%, #969EB0 100%)',
    ring: '#A8B0C2',
    note: 'Mirror-white heirloom platinum, hypoallergenic',
  },
};

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  rate: number;
  label: string;
  region: string;
  locale: string;
}

export const CURRENCY_LIST: CurrencyMeta[] = [
  { code: 'USD', symbol: '$', rate: 1, label: 'US Dollar', region: 'United States', locale: 'en-US' },
  { code: 'INR', symbol: '₹', rate: 84.5, label: 'Indian Rupee', region: 'India (All States)', locale: 'en-IN' },
  { code: 'EUR', symbol: '€', rate: 0.92, label: 'Euro', region: 'European Union', locale: 'de-DE' },
  { code: 'GBP', symbol: '£', rate: 0.79, label: 'British Pound', region: 'United Kingdom', locale: 'en-GB' },
  { code: 'AED', symbol: 'AED ', rate: 3.67, label: 'UAE Dirham', region: 'United Arab Emirates', locale: 'en-AE' },
  { code: 'SAR', symbol: 'SAR ', rate: 3.75, label: 'Saudi Riyal', region: 'Saudi Arabia', locale: 'en-SA' },
  { code: 'QAR', symbol: 'QAR ', rate: 3.64, label: 'Qatari Riyal', region: 'Qatar', locale: 'en-QA' },
  { code: 'KWD', symbol: 'KWD ', rate: 0.31, label: 'Kuwaiti Dinar', region: 'Kuwait', locale: 'en-KW' },
  { code: 'CHF', symbol: 'CHF ', rate: 0.88, label: 'Swiss Franc', region: 'Switzerland', locale: 'de-CH' },
  { code: 'JPY', symbol: '¥', rate: 154, label: 'Japanese Yen', region: 'Japan', locale: 'ja-JP' },
  { code: 'CNY', symbol: '¥', rate: 7.24, label: 'Chinese Yuan', region: 'China', locale: 'zh-CN' },
  { code: 'SGD', symbol: 'S$', rate: 1.34, label: 'Singapore Dollar', region: 'Singapore', locale: 'en-SG' },
  { code: 'HKD', symbol: 'HK$', rate: 7.78, label: 'Hong Kong Dollar', region: 'Hong Kong', locale: 'en-HK' },
  { code: 'AUD', symbol: 'A$', rate: 1.54, label: 'Australian Dollar', region: 'Australia', locale: 'en-AU' },
  { code: 'CAD', symbol: 'C$', rate: 1.4, label: 'Canadian Dollar', region: 'Canada', locale: 'en-CA' },
  { code: 'NZD', symbol: 'NZ$', rate: 1.69, label: 'New Zealand Dollar', region: 'New Zealand', locale: 'en-NZ' },
  { code: 'MYR', symbol: 'RM ', rate: 4.46, label: 'Malaysian Ringgit', region: 'Malaysia', locale: 'en-MY' },
  { code: 'KRW', symbol: '₩', rate: 1410, label: 'South Korean Won', region: 'South Korea', locale: 'ko-KR' },
  { code: 'BRL', symbol: 'R$', rate: 5.85, label: 'Brazilian Real', region: 'Brazil', locale: 'pt-BR' },
  { code: 'ZAR', symbol: 'R', rate: 18.1, label: 'South African Rand', region: 'South Africa', locale: 'en-ZA' },
];

export const CURRENCY_RATES: Record<CurrencyCode, CurrencyMeta> = CURRENCY_LIST.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<CurrencyCode, CurrencyMeta>
);

export function formatPrice(amountUSD: number, currency: CurrencyCode): string {
  const meta = CURRENCY_RATES[currency] ?? CURRENCY_RATES.USD;
  const value = Math.round(amountUSD * meta.rate);
  return `${meta.symbol}${value.toLocaleString(meta.locale)}`;
}

export const CATEGORIES = [
  {
    key: 'rings' as const,
    number: '1',
    title: '1. Rings',
    eyebrow: 'Solitaires & Gemstone',
    count: '3 Unique Pieces',
    image: './images/hero-ring.jpg',
    description: 'Cathedral solitaires, two-tone diamond halos, and rose-gold morganite cuts.',
  },
  {
    key: 'necklaces' as const,
    number: '2',
    title: '2. Necklaces',
    eyebrow: 'Pendants & Pearls',
    count: '3 Unique Pieces',
    image: './images/hero-necklace.jpg',
    description: 'Fluid pear diamond drops, crescent sapphire layers, and classic pearl strands.',
  },
  {
    key: 'earrings' as const,
    number: '3',
    title: '3. Earrings',
    eyebrow: 'Drops, Hoops & Chandeliers',
    count: '4 Unique Pieces',
    image: './images/earrings-drop.jpg',
    description: 'Pear halos, twisted gold hoops, sapphire hearts, and baguette chandeliers.',
  },
  {
    key: 'bracelets' as const,
    number: '4',
    title: '4. Bracelets',
    eyebrow: 'Tennis, Links & Toggle',
    count: '3 Unique Pieces',
    image: './images/bracelet-tennis-2.jpg',
    description: 'Luminous diamond tennis links, sculptural gold chains, and fine wrist stacks.',
  },
];

export const PRODUCTS: Product[] = [
  /* ===================== 1. RINGS (3 UNIQUE) ===================== */
  {
    id: 'celeste-solitaire',
    name: 'Céleste Solitaire Ring',
    subtitle: 'Round Brilliant · Pavé Gallery',
    collection: '1. Rings · Lumière',
    category: 'rings',
    priceUSD: 6850,
    image: './images/hero-ring.jpg',
    objectPosition: 'center center',
    imageFilter: {
      champagne: 'saturate(1.02) contrast(1.02)',
      rose: 'sepia(0.14) hue-rotate(-14deg) saturate(1.08)',
      platinum: 'saturate(0.45) brightness(1.03) contrast(1.04)',
    },
    carat: '2.10 ct',
    clarity: 'VVS1 · Color D',
    purity: '18K Recycled Gold',
    origin: 'Place Vendôme, Paris',
    tag: 'Ring Icon',
    isFeatured: true,
    isDarkSpotlight: true,
    description:
      'Set atop a whisper-thin cathedral gallery lined with 28 micro-pavé diamonds, the Céleste captures light from every horizon inside our dusty-lavender velvet coffret.',
    craftNote: 'Individually hand-set under 40× magnification over 36 atelier hours.',
    sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8'],
    availableMetals: ['champagne', 'rose', 'platinum'],
    stockNote: 'Made to order · Ships in 5 days',
  },
  {
    id: 'nocturne-split-halo-ring',
    name: 'Nocturne Split-Shank Halo',
    subtitle: 'Two-Tone Diamond Pavé Ring',
    collection: '1. Rings · Heritage',
    category: 'rings',
    priceUSD: 5950,
    image: './images/ring-solitaire-2.jpg',
    objectPosition: 'center center',
    imageFilter: {
      champagne: 'saturate(1.04) contrast(1.03)',
      rose: 'sepia(0.16) hue-rotate(-14deg) saturate(1.1)',
      platinum: 'saturate(0.35) brightness(1.05) contrast(1.04)',
    },
    carat: '1.85 ct',
    clarity: 'VVS1 · Color E',
    purity: '18K Rose & 950 Pt',
    origin: 'Antwerp & Paris',
    tag: 'Two-Tone',
    isFeatured: true,
    description:
      'A luminous round diamond embraced by a warm blush-gold bezel halo and suspended between twin platinum split-shanks studded in antique milgrain pavé.',
    craftNote: 'Hand-beaded milgrain edges frame both sides of the split gallery.',
    sizes: ['5', '5.5', '6', '6.5', '7', '7.5'],
    availableMetals: ['rose', 'champagne', 'platinum'],
    stockNote: 'In stock · Ready for engraving',
  },
  {
    id: 'rose-morganite-ring',
    name: 'Rosé Morganite Halo Ring',
    subtitle: 'Emerald-Cut Pink Sapphire',
    collection: '1. Rings · Jardin',
    category: 'rings',
    priceUSD: 4780,
    image: './images/ring-band-3.jpg',
    objectPosition: 'center center',
    imageFilter: {
      champagne: 'saturate(1.0) contrast(1.02)',
      rose: 'saturate(1.12) contrast(1.03)',
      platinum: 'saturate(0.6) brightness(1.04)',
    },
    carat: '2.65 ct',
    clarity: 'Eye-Clean Pink Cut',
    purity: '18K Blush Rose Gold',
    origin: 'Jaipur Gem House',
    tag: 'Rare Color',
    description:
      'A velvet-rose emerald-cut gemstone floating inside a scalloped halo of brilliant white diamonds atop a delicate pavé-lined 18k rose-gold band.',
    craftNote: 'Open cathedral basket floods the center stone with rose-gold warmth.',
    sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8'],
    availableMetals: ['rose', 'champagne', 'platinum'],
    stockNote: 'Limited parcel · 4 pieces left',
  },

  /* ===================== 2. NECKLACES (3 UNIQUE) ===================== */
  {
    id: 'aurora-pear-necklace',
    name: 'Aurora Pear Halo Pendant',
    subtitle: 'Bezel-Set Diamond Chain',
    collection: '2. Necklaces · Soie',
    category: 'necklaces',
    priceUSD: 5400,
    image: './images/hero-necklace.jpg',
    objectPosition: 'center 52%',
    imageFilter: {
      champagne: 'saturate(1.04) contrast(1.02)',
      rose: 'sepia(0.16) hue-rotate(-12deg) saturate(1.08)',
      platinum: 'saturate(0.38) brightness(1.04) contrast(1.04)',
    },
    carat: '1.65 ct',
    clarity: 'IF · Color E',
    purity: '18K Champagne Gold',
    origin: 'Geneva Workshop',
    tag: 'New Season',
    isFeatured: true,
    isDarkSpotlight: true,
    description:
      'A suspended teardrop diamond framed by a lace-fine halo glides along a ribbon of bezel-set melee stones—weightless as brushed lilac silk across the collarbone.',
    craftNote: 'Flexible articulated bail allows natural pendant sway with breath.',
    sizes: ['16 in', '18 in', '20 in'],
    availableMetals: ['champagne', 'rose', 'platinum'],
    stockNote: '3 pieces ready in Paris salon',
  },
  {
    id: 'selene-crescent-necklace',
    name: 'Sélène Crescent & Sapphire',
    subtitle: 'Layered Celestial Gold Duo',
    collection: '2. Necklaces · Nocturne',
    category: 'necklaces',
    priceUSD: 3650,
    image: './images/necklace-gold-2.jpg',
    objectPosition: 'center center',
    imageFilter: {
      champagne: 'saturate(1.04) contrast(1.04)',
      rose: 'sepia(0.15) hue-rotate(-14deg) saturate(1.1)',
      platinum: 'saturate(0.35) brightness(1.05)',
    },
    carat: '1.40 ctw',
    clarity: 'VVS2 · Teal Sapphire',
    purity: '18K Yellow Gold',
    origin: 'Place Vendôme, Paris',
    tag: 'Layered Set',
    description:
      'Two effortlessly balanced chains: a geometric teal-sapphire tablet perched delicately above a star-studded crescent moon set with flush-mounted champagne diamonds.',
    craftNote: 'Detachable clasps let you style either pendant solo or stacked.',
    sizes: ['16+18 in', '18+20 in'],
    availableMetals: ['champagne', 'rose', 'platinum'],
    stockNote: 'Ships today · Silk gift box',
  },
  {
    id: 'opale-pearl-strand',
    name: 'Opale Classic Pearl Strand',
    subtitle: 'Diamond Rose Clasp Necklace',
    collection: '2. Necklaces · Heritage',
    category: 'necklaces',
    priceUSD: 7200,
    image: './images/necklace-chain-3.jpg',
    objectPosition: 'center center',
    imageFilter: {
      champagne: 'saturate(1.02) contrast(1.03)',
      rose: 'sepia(0.12) hue-rotate(-10deg) saturate(1.06)',
      platinum: 'saturate(0.3) brightness(1.05)',
    },
    carat: '9.5 mm Akoya Pearls',
    clarity: 'AAA Mirror Luster',
    purity: '18K White Gold Clasp',
    origin: 'Kyoto & Paris',
    tag: 'Heirloom',
    description:
      'Uniform luminous Akoya pearls individually hand-knotted on ivory silk and crowned by a sculpted pavé diamond rose clasp designed to be worn front or side.',
    craftNote: 'Double-knotted silk filament ensures graceful drape and security.',
    sizes: ['16 in Choker', '18 in Princess'],
    availableMetals: ['platinum', 'champagne'],
    stockNote: 'Numbered velvet presentation box',
  },

  /* ===================== 3. EARRINGS (4 UNIQUE) ===================== */
  {
    id: 'lilas-drop-earrings',
    name: 'Lilas Pear Drop Earrings',
    subtitle: 'Matched Halo Pair',
    collection: '3. Earrings · Jardin',
    category: 'earrings',
    priceUSD: 4950,
    image: './images/earrings-drop.jpg',
    objectPosition: 'center center',
    imageFilter: {
      champagne: 'saturate(1.02) contrast(1.02)',
      rose: 'sepia(0.18) hue-rotate(-15deg) saturate(1.1)',
      platinum: 'saturate(0.35) brightness(1.05) contrast(1.05)',
    },
    carat: '2.40 ctw',
    clarity: 'VVS2 · Color D',
    purity: '18K Rose Champagne',
    origin: 'Jaipur & Paris',
    tag: 'Bestseller',
    isFeatured: true,
    description:
      'Two optically matched pear-cut diamonds framed in warm gold scallops suspended from hinged lever-backs engineered for all-evening poise and effortless sparkle.',
    craftNote: 'Optical pairing takes an average of 4 months between rough selection and polish.',
    sizes: ['Standard Drop', 'Petite Drop'],
    availableMetals: ['champagne', 'rose', 'platinum'],
    stockNote: 'In stock · Complimentary courier',
  },
  {
    id: 'torsade-gold-hoops',
    name: 'Torsade Sculpted Hoops',
    subtitle: 'Braided 18K Gold Earrings',
    collection: '3. Earrings · Lumière',
    category: 'earrings',
    priceUSD: 1480,
    image: './images/necklace-heritage.jpg',
    objectPosition: 'center 68%',
    imageFilter: {
      champagne: 'saturate(1.06) contrast(1.03)',
      rose: 'sepia(0.18) hue-rotate(-14deg) saturate(1.1)',
      platinum: 'saturate(0.28) brightness(1.06)',
    },
    carat: 'Hollow-Form 18K',
    clarity: 'Mirror Satin Finish',
    purity: '18K Recycled Gold',
    origin: 'Milan Atelier',
    tag: 'Everyday Icon',
    description:
      'Bold twisted-rope silhouettes engineered feather-light inside a hollow gold core—reflecting sculptural light arcs from morning espresso to evening salon.',
    craftNote: 'Precision seamless click-hinge closes with a crisp acoustic snap.',
    sizes: ['22 mm Classic', '30 mm Statement'],
    availableMetals: ['champagne', 'rose', 'platinum'],
    stockNote: 'Ready to ship today',
  },
  {
    id: 'azure-heart-earrings',
    name: 'Azuré Sapphire Heart Drops',
    subtitle: 'Cobalt Crystal Hook Earrings',
    collection: '3. Earrings · Jardin',
    category: 'earrings',
    priceUSD: 1890,
    image: './images/earrings-hoop-2.jpg',
    objectPosition: 'center center',
    imageFilter: {
      champagne: 'saturate(1.04) contrast(1.02)',
      rose: 'sepia(0.1) hue-rotate(-10deg) saturate(1.06)',
      platinum: 'saturate(0.75) brightness(1.04)',
    },
    carat: '3.10 ctw',
    clarity: 'Faceted Cobalt Cut',
    purity: '18K Gold Wire',
    origin: 'Geneva Workshop',
    tag: 'Color Pop',
    description:
      'Translucent cobalt-blue faceted heart stones dancing freely on slender curved 18k gold ear wires—whispering delicate movement with every turn.',
    craftNote: 'Hand-beveled pavilion amplifies sapphire brilliance in daylight.',
    sizes: ['Standard Drop'],
    availableMetals: ['champagne', 'rose', 'platinum'],
    stockNote: 'In stock · Gift-wrapped in silk',
  },
  {
    id: 'imperiale-chandelier-earrings',
    name: 'Impériale Baguette Drops',
    subtitle: 'Royal Sapphire Chandeliers',
    collection: '3. Earrings · Nocturne',
    category: 'earrings',
    priceUSD: 6300,
    image: './images/earrings-gold-3.jpg',
    objectPosition: 'center center',
    imageFilter: {
      champagne: 'saturate(1.02) contrast(1.03)',
      rose: 'sepia(0.14) hue-rotate(-12deg) saturate(1.08)',
      platinum: 'saturate(0.8) brightness(1.05)',
    },
    carat: '5.40 ctw',
    clarity: 'Royal Blue · Baguette',
    purity: '950 Pure Platinum',
    origin: 'Place Vendôme, Paris',
    tag: 'Gala Pair',
    description:
      'Art-Deco symmetry reborn: a vivid pear-shaped sapphire anchored inside an open lattice of icy emerald-cut baguettes and pear moonstone accents.',
    craftNote: 'Articulated double-link hinge sways gracefully along the jawline.',
    sizes: ['Gala Drop (52 mm)'],
    availableMetals: ['platinum', 'champagne'],
    stockNote: 'Only 2 pairs available',
  },

  /* ===================== 4. BRACELETS (3 UNIQUE) ===================== */
  {
    id: 'eternel-tennis-bracelet',
    name: 'Éternel Halo Tennis Bracelet',
    subtitle: 'Openwork Diamond Link Piece',
    collection: '4. Bracelets · Nocturne',
    category: 'bracelets',
    priceUSD: 9400,
    image: './images/bracelet-tennis-2.jpg',
    objectPosition: 'center center',
    imageFilter: {
      champagne: 'sepia(0.16) saturate(1.08)',
      rose: 'sepia(0.22) hue-rotate(-15deg) saturate(1.1)',
      platinum: 'saturate(0.85) brightness(1.05) contrast(1.06)',
    },
    carat: '6.80 ctw',
    clarity: 'VVS1 · Color D',
    purity: '950 Pure Platinum',
    origin: 'Geneva Workshop',
    tag: 'Showpiece',
    description:
      'Alternating brilliant solitaire halos bridged by luminous diamond-studded infinity loops—engineered to wrap the wrist in uninterrupted midnight fire.',
    craftNote: 'Double-safety concealed tongue clasp disappears cleanly into the line.',
    sizes: ['6.5 in', '7 in', '7.5 in'],
    availableMetals: ['platinum', 'champagne', 'rose'],
    stockNote: 'Insured armored courier delivery',
  },
  {
    id: 'atelier-gold-link-bracelet',
    name: 'Atelier Sculpted Link Chain',
    subtitle: 'Heavyweight 18K Oval Bracelet',
    collection: '4. Bracelets · Lumière',
    category: 'bracelets',
    priceUSD: 2890,
    image: './images/bracelet-cuff.jpg',
    objectPosition: 'center center',
    imageFilter: {
      champagne: 'saturate(1.06) contrast(1.03)',
      rose: 'sepia(0.18) hue-rotate(-14deg) saturate(1.1)',
      platinum: 'saturate(0.25) brightness(1.05)',
    },
    carat: '28.4g Solid 18K',
    clarity: 'Hand-Burnished Polish',
    purity: '18K Recycled Gold',
    origin: 'Milan & Paris',
    tag: 'Architectural',
    description:
      'Interlocking oval links crafted with supple domed profiles that catch sunlight like liquid ribbon—substantial in feel, effortless layered beside a timepiece.',
    craftNote: 'Every individual link is soldered and tumbled over 12 hours.',
    sizes: ['6.5 in', '7 in', '7.5 in', '8 in'],
    availableMetals: ['champagne', 'rose', 'platinum'],
    stockNote: 'In stock · Ships in 24h',
  },
  {
    id: 'lumiere-toggle-bracelet',
    name: 'Lumière Toggle Wrist Chain',
    subtitle: 'Fine Gold T-Bar Bracelet',
    collection: '4. Bracelets · Soie',
    category: 'bracelets',
    priceUSD: 1950,
    image: './images/necklace-pearl-2.jpg',
    objectPosition: 'center 50%',
    imageFilter: {
      champagne: 'saturate(1.04) contrast(1.02)',
      rose: 'sepia(0.16) hue-rotate(-12deg) saturate(1.08)',
      platinum: 'saturate(0.32) brightness(1.04)',
    },
    carat: '14.2g 18K Gold',
    clarity: 'Mirror Ribbon Links',
    purity: '18K Champagne Gold',
    origin: 'Place Vendôme, Paris',
    tag: 'Gift Pick',
    description:
      'Elongated sculpted oval links fastened with our signature minimalist T-bar toggle—an intimate daily signature that pairs seamlessly with stacked solitaire bands.',
    craftNote: 'Weighted toggle bar keeps the clasp effortlessly centered on the wrist.',
    sizes: ['6.25 in', '6.75 in', '7.25 in'],
    availableMetals: ['champagne', 'rose', 'platinum'],
    stockNote: 'Complimentary silk wrapping',
  },

  /* ===================== 5. BRIDAL (1 UNIQUE DUO) ===================== */
  {
    id: 'seraphine-eternity-duo',
    name: 'Séraphine Eternity Duo',
    subtitle: 'Emerald-Cut & Pavé Stack',
    collection: '5. Bridal · Lumière',
    category: 'bridal',
    priceUSD: 8900,
    image: './images/ring-eternity.jpg',
    objectPosition: 'center center',
    imageFilter: {
      champagne: 'saturate(1.02) contrast(1.02)',
      rose: 'sepia(0.15) hue-rotate(-14deg) saturate(1.08)',
      platinum: 'saturate(0.32) brightness(1.04) contrast(1.05)',
    },
    carat: '3.05 ctw',
    clarity: 'VVS1 · Color D',
    purity: '18K Champagne & Rose',
    origin: 'Geneva Workshop',
    tag: 'Bridal Suite',
    isFeatured: true,
    description:
      'Architectural step-cut clarity meets romantic eternity shimmer. Interlocking low-profile galleries let the emerald solitaire and full pavé band embrace without a single gap.',
    craftNote: 'Custom-calibrated inner arc for weightless everyday comfort.',
    sizes: ['4.5', '5', '5.5', '6', '6.5', '7', '7.5'],
    availableMetals: ['champagne', 'rose', 'platinum'],
    stockNote: 'Engraving included · 7 days',
  },

  /* ===================== 6. HIGH JEWELLERY (2 UNIQUE) ===================== */
  {
    id: 'operanacre-collar',
    name: 'Nacre & Marquise Collar',
    subtitle: 'South Sea Pearl High Jewellery',
    collection: '6. High Jewellery · Nocturne',
    category: 'high-jewellery',
    priceUSD: 14200,
    image: './images/pearl-collar.jpg',
    objectPosition: 'center center',
    imageFilter: {
      champagne: 'saturate(1.02) contrast(1.03)',
      rose: 'sepia(0.15) hue-rotate(-10deg) saturate(1.06)',
      platinum: 'saturate(0.4) brightness(1.04) contrast(1.05)',
    },
    carat: '4.20 ctw + 11mm Pearls',
    clarity: 'VVS1 · Color D',
    purity: '18K Brushed Gold',
    origin: 'Place Vendôme, Paris',
    tag: 'One of 8',
    isFeatured: true,
    isDarkSpotlight: true,
    description:
      'Iridescent Australian South Sea pearls drift in a sculptural crescent beside marquise-cut diamond blossoms—composed strictly for evening salons and heirloom vaults.',
    craftNote: 'Hand-knotted silk filament interior with concealed platinum box clasp.',
    sizes: ['15 in Collar', '16.5 in Classic'],
    availableMetals: ['champagne', 'platinum'],
    stockNote: 'Private Salon Allocation',
  },
  {
    id: 'atelier-bespoke-ring',
    name: 'L’Atelier Commission',
    subtitle: 'Bespoke Solitaire Creation',
    collection: '6. High Jewellery · Bespoke',
    category: 'high-jewellery',
    priceUSD: 11500,
    image: './images/atelier-craft.jpg',
    objectPosition: 'center 35%',
    imageFilter: {
      champagne: 'saturate(1.05) contrast(1.04)',
      rose: 'sepia(0.16) hue-rotate(-12deg) saturate(1.08)',
      platinum: 'saturate(0.42) brightness(1.02) contrast(1.06)',
    },
    carat: 'From 2.50 ct',
    clarity: 'GIA Certified D–F',
    purity: '18K Gold or 950 Pt',
    origin: 'Bespoke Atelier',
    tag: 'Bespoke',
    description:
      'Begin with a private sketch session with our lead Paris designer. Choose your ethically sourced solitaire directly from loose vault parcels and witness each prong sculpted by hand.',
    craftNote: 'Includes archival gouache painting & numbered leather provenance folio.',
    sizes: ['Bespoke Fit'],
    availableMetals: ['champagne', 'rose', 'platinum'],
    stockNote: '4–6 week private commission',
  },
];

export const CRAFT_CHAPTERS: CraftChapter[] = [
  {
    index: '01',
    title: 'The Gouache Sketch',
    subtitle: 'Imagination Before Gold',
    duration: '18 Hours',
    description:
      'Every piece begins by hand in water-based gouache on charcoal-tinted vellum, balancing silhouette proportion, drape, and negative space before a single gram of gold is cast.',
  },
  {
    index: '02',
    title: 'Optical Stone Curation',
    subtitle: 'One in Ten Thousand',
    duration: '6 Weeks',
    description:
      'Our gemologists inspect ethically traced parcels under northern daylight, choosing only diamonds that harmonize in fire, scintillation, and icy transparency.',
  },
  {
    index: '03',
    title: 'Micro-Pavé Architecture',
    subtitle: 'Invisible Support',
    duration: '84 Hours',
    description:
      'Seated beneath 40× microscopes, master setters carve gossamer seats into 18k champagne gold so each diamond rests edge-to-edge like woven silk.',
  },
  {
    index: '04',
    title: 'Velvet Mirror Finish',
    subtitle: 'Born to Glow',
    duration: '40 Hours',
    description:
      'Cotton thread and diamond paste polish even hidden inner galleries, culminating in a warm glow sealed inside our hand-numbered lavender velvet box.',
  },
];

export const PRESS_QUOTES: PressQuote[] = [
  {
    publication: 'VOGUE PARIS',
    quote:
      '“AR dissolves the boundary between haute joaillerie and silk—every facet moves with the quiet poetry of candlelight.”',
    issue: 'Autumn Couture Issue',
  },
  {
    publication: 'HARPER’S BAZAAR',
    quote:
      '“Its lavender-velvet digital boutique feels less like shopping and more like entering a hushed private salon on Place Vendôme.”',
    issue: 'High Jewellery Annual',
  },
  {
    publication: 'WALLPAPER*',
    quote:
      '“A masterclass in restrained motion: luminous editorial typography, whisper-soft parallax, and tactile precision on web and mobile.”',
    issue: 'Design Awards Shortlist',
  },
  {
    publication: 'ELLE JOAILLERIE',
    quote:
      '“The pear halo silhouette and champagne gold warmth define the modern heirloom—effortless by noon, unforgettable after midnight.”',
    issue: 'Paris Collector’s Edit',
  },
];

export const ATELIER_METRICS = [
  { value: '142h', label: 'Average Hand-Setting' },
  { value: 'VVS1', label: 'Minimum Clarity Standard' },
  { value: '100%', label: 'Recycled 18K Gold' },
  { value: '1928', label: 'Maison Heritage' },
];
