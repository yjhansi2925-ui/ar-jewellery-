export type CategoryKey =
  | 'all'
  | 'rings'
  | 'necklaces'
  | 'earrings'
  | 'bracelets'
  | 'bridal'
  | 'high-jewellery';

export type MetalFinish = 'champagne' | 'rose' | 'platinum';

export type CurrencyCode =
  | 'USD'
  | 'INR'
  | 'EUR'
  | 'GBP'
  | 'AED'
  | 'SAR'
  | 'QAR'
  | 'KWD'
  | 'CHF'
  | 'JPY'
  | 'CNY'
  | 'SGD'
  | 'HKD'
  | 'AUD'
  | 'CAD'
  | 'NZD'
  | 'MYR'
  | 'KRW'
  | 'BRL'
  | 'ZAR';

export type ViewMode = 'web' | 'app';

export type AppScreen = 'discover' | 'collections' | 'product' | 'concierge' | 'bag';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  collection: string;
  category: Exclude<CategoryKey, 'all'>;
  priceUSD: number;
  image: string;
  objectPosition?: string;
  imageFilter?: Record<MetalFinish, string>;
  carat: string;
  clarity: string;
  purity: string;
  origin: string;
  tag?: string;
  isFeatured?: boolean;
  isDarkSpotlight?: boolean;
  description: string;
  craftNote: string;
  sizes: string[];
  availableMetals: MetalFinish[];
  stockNote: string;
  pinUrl?: string;
  source?: 'flagship' | 'pinterest';
}

export interface BagItem {
  productId: string;
  metal: MetalFinish;
  size: string;
  engraving?: string;
  quantity: number;
}

export interface CraftChapter {
  index: string;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
}

export interface PressQuote {
  publication: string;
  quote: string;
  issue: string;
}
