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
    title: 'Solitaire Rings',
    eyebrow: 'Bridal & Heirloom',
    count: '18 Creations',
    image: './images/hero-ring.jpg',
    description: 'Floating cathedral prongs designed to draw daylight through every facet.',
  },
  {
    key: 'necklaces' as const,
    title: 'Necklaces & Collars',
    eyebrow: 'Silk-Draped Gold',
    count: '14 Creations',
    image: './images/hero-necklace.jpg',
    description: 'Fluid bezel-set chains and luminous pear-cut drops sculpted for movement.',
  },
  {
    key: 'earrings' as const,
    title: 'Drop Earrings',
    eyebrow: 'Radiant Symmetry',
    count: '12 Creations',
    image: './images/earrings-drop.jpg',
    description: 'Featherweight pear halos calibrated to dance effortlessly with every turn.',
  },
  {
    key: 'high-jewellery' as const,
    title: 'Pearl & Couture',
    eyebrow: 'High Jewellery',
    count: '08 Creations',
    image: './images/pearl-collar.jpg',
    description: 'South Sea pearls braided with marquise diamonds for evening gala poise.',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'celeste-solitaire',
    name: 'Céleste Solitaire Ring',
    subtitle: 'Round Brilliant · Pavé Gallery',
    collection: 'Lumière Bridal',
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
    tag: 'Maison Icon',
    isFeatured: true,
    isDarkSpotlight: true,
    description:
      'Set atop a whisper-thin cathedral gallery lined with 28 micro-pavé diamonds, the Céleste captures light from every horizon inside our signature dusty-lavender velvet coffret.',
    craftNote: 'Individually hand-set under 40× magnification over 36 atelier hours.',
    sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8'],
    availableMetals: ['champagne', 'rose', 'platinum'],
    stockNote: 'Made to order · Ships in 5 days',
  },
  {
    id: 'aurora-pear-necklace',
    name: 'Aurora Pear Halo Pendant',
    subtitle: 'Bezel-Set Diamond Chain',
    collection: 'Soie Éternelle',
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
    id: 'lilas-drop-earrings',
    name: 'Lilas Pear Drop Earrings',
    subtitle: 'Matched Halo Pair',
    collection: 'Jardin d’Iris',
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
    id: 'operanacre-collar',
    name: 'Nacre & Marquise Collar',
    subtitle: 'South Sea Pearl High Jewellery',
    collection: 'Haute Nocturne',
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
    id: 'seraphine-eternity-duo',
    name: 'Séraphine Eternity Duo',
    subtitle: 'Emerald-Cut & Pavé Stack',
    collection: 'Lumière Bridal',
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
  {
    id: 'atelier-bespoke-ring',
    name: 'L’Atelier Commission',
    subtitle: 'Bespoke Solitaire Creation',
    collection: 'Maison Heritage',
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
  {
    id: 'vendome-pave-band',
    name: 'Vendôme Silk Pavé Band',
    subtitle: 'French-Cut Diamond Ring',
    collection: 'Soie Éternelle',
    category: 'bridal',
    priceUSD: 3250,
    image: './images/ring-eternity.jpg',
    objectPosition: 'right 65%',
    imageFilter: {
      champagne: 'saturate(1.08) brightness(1.02)',
      rose: 'sepia(0.2) hue-rotate(-15deg) saturate(1.12)',
      platinum: 'saturate(0.32) brightness(1.05)',
    },
    carat: '1.15 ctw',
    clarity: 'VVS2 · Color E',
    purity: '18K Rose Gold',
    origin: 'Place Vendôme, Paris',
    description:
      'A continuous ribbon of French-cut diamonds scalloped closely together so metal virtually vanishes, leaving a soft luminous band of starlight across the hand.',
    craftNote: 'Shared-claw hand-finished gallery prevents snagging on cashmere or silk.',
    sizes: ['4.5', '5', '5.5', '6', '6.5', '7', '7.5', '8'],
    availableMetals: ['champagne', 'rose', 'platinum'],
    stockNote: 'Ready to ship today',
  },
  {
    id: 'opale-drop-pendant',
    name: 'Étoile Floating Drop',
    subtitle: 'Minimalist Halo Necklace',
    collection: 'Jardin d’Iris',
    category: 'necklaces',
    priceUSD: 3980,
    image: './images/hero-necklace.jpg',
    objectPosition: 'center 68%',
    imageFilter: {
      champagne: 'saturate(1.0) brightness(1.03)',
      rose: 'sepia(0.18) hue-rotate(-18deg) saturate(1.1)',
      platinum: 'saturate(0.3) brightness(1.06)',
    },
    carat: '1.08 ct',
    clarity: 'VVS1 · Color D',
    purity: '18K Champagne Gold',
    origin: 'Geneva Workshop',
    tag: 'Gift Pick',
    description:
      'Our most intimate daily heirloom—a delicate pear diamond suspended like morning dew inside a glowing micro-halo on a featherlight diamond-cut cable chain.',
    craftNote: 'Adjustable triple-loop clasp transitions effortlessly from collar to layered length.',
    sizes: ['16 in', '18 in'],
    availableMetals: ['champagne', 'rose', 'platinum'],
    stockNote: 'Complimentary silk gift wrap',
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
      '“Calysse dissolves the boundary between haute joaillerie and silk—every facet moves with the quiet poetry of candlelight.”',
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
