import type { Category, NavLink, ShippingMethod } from "@/types";

/* ─────────────────────────────────────────────
   BUTAI · Site-wide Constants
───────────────────────────────────────────── */

/* ── Brand ── */
export const BRAND = {
  name: "Butai",
  tagline: "Wear the Story",
  description:
    "Butai is a bold fashion brand for those who dare to wear their story. Each piece is designed with intention — raw, expressive, unapologetic.",
  email: "hello@butai.com",
  supportEmail: "support@butai.com",
  instagram: "https://instagram.com/butai",
  tiktok: "https://tiktok.com/@butai",
  pinterest: "https://pinterest.com/butai",
  url: "https://butai.com",
} as const;

/* ── Navigation ── */
export const NAV_LINKS: NavLink[] = [
  { label: "New In",       href: "/products?sort=newest" },
  { label: "Shop All",     href: "/products" },
  { label: "Tops",         href: "/products?category=tops" },
  { label: "Bottoms",      href: "/products?category=bottoms" },
  { label: "Dresses",      href: "/products?category=dresses" },
  { label: "Accessories",  href: "/products?category=accessories" },
  { label: "Sale",         href: "/products?sale=true", highlight: true },
];

/* ── Categories ── */
export const CATEGORIES: Category[] = [
  {
    id: "tops",
    name: "Tops",
    slug: "tops",
    image: "/images/categories/tops.jpg",
    description: "From structured blazers to fluid blouses — tops that command attention.",
  },
  {
    id: "bottoms",
    name: "Bottoms",
    slug: "bottoms",
    image: "/images/categories/bottoms.jpg",
    description: "Wide-leg trousers, tailored shorts, and everything in between.",
  },
  {
    id: "dresses",
    name: "Dresses",
    slug: "dresses",
    image: "/images/categories/dresses.jpg",
    description: "One-and-done dressing. From minimal cuts to statement silhouettes.",
  },
  {
    id: "accessories",
    name: "Accessories",
    slug: "accessories",
    image: "/images/categories/accessories.jpg",
    description: "Bags, belts, jewelry — the details that finish the look.",
  },
];

/* ── Sizes ── */
export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;
export type Size = (typeof SIZES)[number];

/* ── Colors palette (selectable swatches) ── */
export const COLORS = [
  { name: "Black",     hex: "#0A0000" },
  { name: "White",     hex: "#FFFFFF" },
  { name: "Crimson",   hex: "#E8001D" },
  { name: "Beige",     hex: "#D4B896" },
  { name: "Olive",     hex: "#6B6B47" },
  { name: "Navy",      hex: "#1A1A3E" },
  { name: "Camel",     hex: "#C19A6B" },
  { name: "Slate",     hex: "#708090" },
] as const;

/* ── Sort Options ── */
export const SORT_OPTIONS = [
  { label: "Newest",             value: "newest"     },
  { label: "Price: Low to High", value: "price-asc"  },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Best Selling",       value: "popular"    },
  { label: "Top Rated",          value: "rating"     },
] as const;

/* ── Shipping ── */
export const FREE_SHIPPING_THRESHOLD = 80; // USD

export const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: "standard",
    label: "Standard Shipping",
    price: 8.99,
    days: "7–14 business days",
  },
  {
    id: "express",
    label: "Express Shipping",
    price: 19.99,
    days: "3–5 business days",
  },
];

/* ── Pagination ── */
export const PRODUCTS_PER_PAGE = 12;

/* ── Footer Links ── */
export const FOOTER_LINKS = {
  shop: [
    { label: "New Arrivals",  href: "/products?sort=newest" },
    { label: "Shop All",      href: "/products" },
    { label: "Tops",          href: "/products?category=tops" },
    { label: "Bottoms",       href: "/products?category=bottoms" },
    { label: "Dresses",       href: "/products?category=dresses" },
    { label: "Accessories",   href: "/products?category=accessories" },
    { label: "Sale",          href: "/products?sale=true" },
  ],
  help: [
    { label: "FAQ",              href: "/faq" },
    { label: "Shipping Info",    href: "/policies/shipping" },
    { label: "Returns & Exchanges", href: "/policies/returns" },
    { label: "Contact Us",       href: "/contact" },
    { label: "Track Your Order", href: "/account/orders" },
  ],
  company: [
    { label: "About Butai",   href: "/about" },
    { label: "Privacy Policy",href: "/policies/privacy" },
    { label: "Terms of Service", href: "/policies/terms" },
  ],
};

/* ── Trust Badges ── */
export const TRUST_BADGES = [
  { icon: "🚚", title: "Free Shipping",    description: "On orders over $80" },
  { icon: "↩️", title: "Easy Returns",     description: "30-day return policy" },
  { icon: "🔒", title: "Secure Checkout",  description: "SSL encrypted payments" },
  { icon: "✦",  title: "Premium Quality",  description: "Curated & tested pieces" },
];

/* ── Announcement Bar Messages (rotates) ── */
export const ANNOUNCEMENTS = [
  "✦ FREE SHIPPING ON ORDERS OVER $80 ✦",
  "✦ NEW COLLECTION JUST DROPPED — SHOP NOW ✦",
  "✦ EASY 30-DAY RETURNS ✦ NO QUESTIONS ASKED ✦",
];
