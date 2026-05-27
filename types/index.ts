/* ─────────────────────────────────────────────
   BUTAI · Global TypeScript Types
───────────────────────────────────────────── */

/* ── Product ── */
export interface ProductImage {
  url: string;
  alt: string;
}

export interface ProductVariant {
  id: string;
  size?: string;
  color?: string;
  colorHex?: string;
  stock: number;
  /** Override base price if this variant has a different price */
  price?: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  details?: string[];          // bullet points: "100% cotton", "Hand wash"...
  price: number;               // USD
  compareAtPrice?: number;     // original price if on sale
  images: ProductImage[];
  category: string;            // category slug
  tags: string[];
  variants: ProductVariant[];
  rating: number;              // 0–5
  reviewCount: number;
  inStock: boolean;
  featured: boolean;
  isNew: boolean;
  isSale: boolean;
  createdAt: string;           // ISO date string
}

/* ── Category ── */
export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description?: string;
  count?: number;
}

/* ── Cart ── */
export interface CartItem {
  productId: string;
  variantId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size?: string;
  color?: string;
  colorHex?: string;
  quantity: number;
}

/* ── Address ── */
export interface Address {
  firstName: string;
  lastName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string;
}

/* ── Order ── */
export type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";

export interface ShippingMethod {
  id: string;
  label: string;
  description?: string;
  price: number;
  days: string;
}

export interface Order {
  id: string;
  email: string;
  shippingAddress: Address;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  couponCode?: string;
  shippingMethod: ShippingMethod;
  status: OrderStatus;
  trackingNumber?: string;
  createdAt: string;
}

/* ── Checkout ── */
export interface CheckoutContact {
  email: string;
  subscribeToNewsletter: boolean;
}

export interface CheckoutForm extends CheckoutContact, Address {
  shippingMethodId: string;
  couponCode?: string;
}

/* ── Review ── */
export interface Review {
  id: string;
  productId: string;
  author: string;
  avatar?: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  verified: boolean;
}

/* ── Filter / Sort ── */
export type SortOption = "newest" | "price-asc" | "price-desc" | "popular" | "rating";

export interface ProductFilters {
  category?: string;
  sizes?: string[];
  colors?: string[];
  minPrice?: number;
  maxPrice?: number;
  onSale?: boolean;
  inStock?: boolean;
  sort?: SortOption;
  q?: string;               // search query
}

/* ── UI ── */
export interface NavLink {
  label: string;
  href: string;
  highlight?: boolean;      // show in brand red
}
