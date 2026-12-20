export type Language = 'ru' | 'en';

export interface LocalizedText {
  en: string;
  ru: string;
}

export type ProductLine = 'OBJECT // 00' | '00 // RAW';

export type ProductCategory =
  | 'leather'
  | 'outerwear'
  | 'jersey'
  | 'knitwear'
  | 'bottoms'
  | 'footwear';

export interface MeasurementRow {
  size: string;
  chest?: string;
  shoulder?: string;
  sleeve?: string;
  waist?: string;
  inseam?: string;
  length: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  line: ProductLine;
  category: ProductCategory;
  name: LocalizedText;
  subtitle: LocalizedText;
  colorName: LocalizedText;
  priceEur: number;
  compareAtEur?: number;
  hsCode: string;
  origin: LocalizedText;
  weightSpec: LocalizedText;
  material: LocalizedText;
  description: LocalizedText;
  construction: {
    en: string[];
    ru: string[];
  };
  care: LocalizedText;
  sizes: string[];
  outOfStockSizes?: string[];
  images: string[];
  badge?: LocalizedText;
  editionSize: number;
  measurements: MeasurementRow[];
  featuredCarousel?: boolean;
  featuredSplit?: boolean;
}

export type CustomsRegime = 'EU_INCLUDED' | 'DDP' | 'DDU';

export interface ShippingOption {
  id: string;
  carrier: string;
  name: LocalizedText;
  transitDays: LocalizedText;
  priceEur: number;
  freeOverEur?: number;
  insured: boolean;
}

export interface CountryConfig {
  code: string;
  name: LocalizedText;
  currency: string;
  symbol: string;
  rateFromEur: number;
  phonePrefix: string;
  postalLabel: LocalizedText;
  postalPlaceholder: string;
  regionLabel: LocalizedText;
  customsRegime: CustomsRegime;
  vatRate: number;
  dutyRate: number;
  deMinimisEur: number;
  customsNote: LocalizedText;
  paymentMethods: string[];
  shippingOptions: ShippingOption[];
}

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

export interface QuoteBreakdown {
  countryCode: string;
  currency: string;
  symbol: string;
  subtotalEur: number;
  discountEur: number;
  shippingEur: number;
  dutiesEur: number;
  vatEur: number;
  totalEur: number;
  subtotalLocal: number;
  discountLocal: number;
  shippingLocal: number;
  dutiesLocal: number;
  vatLocal: number;
  totalLocal: number;
  customsRegime: CustomsRegime;
  freeShippingRemainingEur: number;
  promoApplied?: string;
}

export interface OrderCustomer {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  countryCode: string;
  city: string;
  region: string;
  postalCode: string;
  addressLine1: string;
  addressLine2: string;
  taxId?: string;
  notes?: string;
}

export interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  status: 'CONFIRMED' | 'ATELIER_INSPECTION' | 'DISPATCHED';
  language: Language;
  customer: OrderCustomer;
  shippingOptionId: string;
  shippingCarrier: string;
  shippingMethodName: LocalizedText;
  transitEstimate: LocalizedText;
  paymentMethod: string;
  items: {
    sku: string;
    name: LocalizedText;
    size: string;
    quantity: number;
    unitPriceEur: number;
    hsCode: string;
    image: string;
  }[];
  quote: QuoteBreakdown;
}

export interface LookbookEntry {
  id: string;
  code: string;
  title: LocalizedText;
  caption: LocalizedText;
  location: LocalizedText;
  image: string;
  productIds: string[];
}

export type RouteState =
  | { page: 'home' }
  | { page: 'catalog'; filter?: string }
  | { page: 'product'; slug: string }
  | { page: 'lookbook' }
  | { page: 'lab' }
  | { page: 'checkout' };
