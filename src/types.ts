export type CategoryKey =
  | 'all'
  | 'diamond-rings'
  | 'gold-rings'
  | 'platinum-rings'
  | 'engagement-rings'
  | 'wedding-rings'
  | 'diamond-necklaces'
  | 'gold-necklaces'
  | 'pendants'
  | 'choker-necklaces'
  | 'diamond-earrings'
  | 'gold-earrings'
  | 'stud-earrings'
  | 'hoop-earrings'
  | 'bracelets'
  | 'gold-bangles'
  | 'platinum-jewellery'
  | 'bridal-jewellery'
  | 'traditional-indian'
  | 'temple-jewellery'
  | 'antique-jewellery'
  | 'mens-jewellery'
  | 'luxury-watches'
  | 'custom-jewellery'
  | 'daily-wear';

export type CategoryGroup =
  | 'All'
  | 'Rings'
  | 'Necklaces'
  | 'Earrings'
  | 'Bracelets & Bangles'
  | 'Bridal & Heritage'
  | 'Watches & Men'
  | 'Curated';

export type MetalFinish = 'champagne' | 'rose' | 'platinum';

export type MaterialType =
  | 'Diamond'
  | '18K Gold'
  | '22K Gold'
  | 'Rose Gold'
  | 'White Gold'
  | 'Platinum 950'
  | 'Emerald'
  | 'Sapphire'
  | 'Ruby'
  | 'Pearl'
  | 'Amethyst'
  | 'Stainless Steel';

export type AvailabilityStatus =
  | 'In Stock'
  | 'Limited Edition'
  | 'Made to Order'
  | 'Only 2 Left'
  | 'Low Stock';

export type SortOption =
  | 'featured'
  | 'popularity'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'newest'
  | 'discount';

export type HighlightFilter = 'all' | 'new' | 'bestseller' | 'trending';

export type EditionType = 'fine' | 'imitation';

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

export type ViewMode = 'web' | 'app' | 'product';

export type AppScreen = 'discover' | 'collections' | 'product' | 'concierge' | 'bag';

export interface CategoryMeta {
  key: Exclude<CategoryKey, 'all'>;
  label: string;
  shortLabel: string;
  group: Exclude<CategoryGroup, 'All'>;
  eyebrow: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  collection: string;
  category: Exclude<CategoryKey, 'all'>;
  priceUSD: number;
  originalPriceUSD?: number;
  discountPercent?: number;
  image: string;
  gallery?: string[];
  objectPosition?: string;
  imageFilter?: Record<MetalFinish, string>;
  material: MaterialType[];
  carat: string;
  clarity: string;
  purity: string;
  origin: string;
  tag?: string;
  isFeatured?: boolean;
  isDarkSpotlight?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  popularity: number; // 0-100
  rating: number; // 1-5
  reviewCount: number;
  availability: AvailabilityStatus;
  createdAt: string;
  description: string;
  craftNote: string;
  sizes: string[];
  availableMetals: MetalFinish[];
  colors: string[];
  stockNote: string;
  edition?: EditionType; // Defaults to 'fine' when omitted
  inspiredById?: string; // Links an imitation piece to its fine-jewellery twin
  platingNote?: string;  // Honest plating / alloy finish details for imitation pieces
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

export interface ProductQuery {
  search?: string;
  category?: CategoryKey;
  group?: CategoryGroup;
  material?: MaterialType | 'All';
  minPriceUSD?: number;
  maxPriceUSD?: number;
  highlight?: HighlightFilter;
  edition?: 'all' | EditionType;
  sort?: SortOption;
}

export interface ProductPageResult {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
