import type { Product, ProductFilters, Review } from "@/types";

/* ─────────────────────────────────────────────
   BUTAI · Mock Data (replace with DB later)
───────────────────────────────────────────── */

export const MOCK_PRODUCTS: Product[] = [
  /* ── TOPS ── */
  {
    id: "p1",
    name: "Obsidian Wrap Top",
    slug: "obsidian-wrap-top",
    description:
      "A sleek wrap-front top cut from lightweight matte jersey. The adjustable tie waist flatters every silhouette while the deep-V neckline adds a confident edge.",
    details: ["95% Viscose, 5% Elastane", "Hand wash cold", "True to size", "Model is 5'9\" wearing size S"],
    price: 68,
    compareAtPrice: undefined,
    images: [
      { url: "https://picsum.photos/seed/butai-top-1/600/800", alt: "Obsidian Wrap Top front" },
      { url: "https://picsum.photos/seed/butai-top-2/600/800", alt: "Obsidian Wrap Top back" },
      { url: "https://picsum.photos/seed/butai-top-3/600/800", alt: "Obsidian Wrap Top detail" },
    ],
    category: "tops",
    tags: ["wrap", "jersey", "evening", "bestseller"],
    variants: [
      { id: "p1-xs-blk", size: "XS", color: "Black", colorHex: "#0A0000", stock: 5 },
      { id: "p1-s-blk",  size: "S",  color: "Black", colorHex: "#0A0000", stock: 12 },
      { id: "p1-m-blk",  size: "M",  color: "Black", colorHex: "#0A0000", stock: 8 },
      { id: "p1-l-blk",  size: "L",  color: "Black", colorHex: "#0A0000", stock: 4 },
      { id: "p1-xl-blk", size: "XL", color: "Black", colorHex: "#0A0000", stock: 2 },
      { id: "p1-xs-cri", size: "XS", color: "Crimson", colorHex: "#E8001D", stock: 3 },
      { id: "p1-s-cri",  size: "S",  color: "Crimson", colorHex: "#E8001D", stock: 7 },
      { id: "p1-m-cri",  size: "M",  color: "Crimson", colorHex: "#E8001D", stock: 6 },
    ],
    rating: 4.8,
    reviewCount: 124,
    inStock: true,
    featured: true,
    isNew: false,
    isSale: false,
    createdAt: "2025-11-01T00:00:00Z",
  },
  {
    id: "p2",
    name: "Structured Blazer",
    slug: "structured-blazer",
    description:
      "Sharp shoulders, clean lapels, and a boxy silhouette that means business. Pair with matching trousers for a full power suit or throw over a slip dress.",
    details: ["62% Polyester, 35% Viscose, 3% Elastane", "Dry clean recommended", "Oversized fit — size down for a tailored look"],
    price: 148,
    compareAtPrice: 195,
    images: [
      { url: "https://picsum.photos/seed/butai-blazer-1/600/800", alt: "Structured Blazer front" },
      { url: "https://picsum.photos/seed/butai-blazer-2/600/800", alt: "Structured Blazer styled" },
    ],
    category: "tops",
    tags: ["blazer", "tailored", "workwear", "sale"],
    variants: [
      { id: "p2-xs-blk", size: "XS", color: "Black", colorHex: "#0A0000", stock: 3 },
      { id: "p2-s-blk",  size: "S",  color: "Black", colorHex: "#0A0000", stock: 6 },
      { id: "p2-m-blk",  size: "M",  color: "Black", colorHex: "#0A0000", stock: 5 },
      { id: "p2-l-blk",  size: "L",  color: "Black", colorHex: "#0A0000", stock: 2 },
      { id: "p2-xs-cam", size: "XS", color: "Camel", colorHex: "#C19A6B", stock: 4 },
      { id: "p2-s-cam",  size: "S",  color: "Camel", colorHex: "#C19A6B", stock: 8 },
      { id: "p2-m-cam",  size: "M",  color: "Camel", colorHex: "#C19A6B", stock: 5 },
    ],
    rating: 4.6,
    reviewCount: 87,
    inStock: true,
    featured: true,
    isNew: false,
    isSale: true,
    createdAt: "2025-09-15T00:00:00Z",
  },

  /* ── BOTTOMS ── */
  {
    id: "p3",
    name: "Fluid Wide-Leg Trousers",
    slug: "fluid-wide-leg-trousers",
    description:
      "Cut in a floaty crepe fabric with a high-rise waist and exaggerated wide leg. Effortlessly elevated — dress up or down.",
    details: ["100% Polyester Crepe", "Machine wash cold, gentle cycle", "High rise, wide leg", "Inseam: 32\""],
    price: 92,
    compareAtPrice: undefined,
    images: [
      { url: "https://picsum.photos/seed/butai-trousers-1/600/800", alt: "Fluid Wide-Leg Trousers front" },
      { url: "https://picsum.photos/seed/butai-trousers-2/600/800", alt: "Fluid Wide-Leg Trousers styled" },
    ],
    category: "bottoms",
    tags: ["trousers", "wide-leg", "elevated", "new"],
    variants: [
      { id: "p3-xs-blk", size: "XS", color: "Black", colorHex: "#0A0000", stock: 6 },
      { id: "p3-s-blk",  size: "S",  color: "Black", colorHex: "#0A0000", stock: 10 },
      { id: "p3-m-blk",  size: "M",  color: "Black", colorHex: "#0A0000", stock: 9 },
      { id: "p3-l-blk",  size: "L",  color: "Black", colorHex: "#0A0000", stock: 7 },
      { id: "p3-xl-blk", size: "XL", color: "Black", colorHex: "#0A0000", stock: 4 },
      { id: "p3-xs-oli", size: "XS", color: "Olive", colorHex: "#6B6B47", stock: 3 },
      { id: "p3-s-oli",  size: "S",  color: "Olive", colorHex: "#6B6B47", stock: 5 },
      { id: "p3-m-oli",  size: "M",  color: "Olive", colorHex: "#6B6B47", stock: 4 },
    ],
    rating: 4.9,
    reviewCount: 203,
    inStock: true,
    featured: true,
    isNew: true,
    isSale: false,
    createdAt: "2026-04-20T00:00:00Z",
  },
  {
    id: "p4",
    name: "Asymmetric Midi Skirt",
    slug: "asymmetric-midi-skirt",
    description:
      "A draped asymmetric hem adds movement to this bias-cut midi skirt. The elasticated waist means it's as comfortable as it is striking.",
    details: ["97% Polyester, 3% Elastane", "Hand wash cold", "Elasticated waist", "Front zip"],
    price: 76,
    compareAtPrice: undefined,
    images: [
      { url: "https://picsum.photos/seed/butai-skirt-1/600/800", alt: "Asymmetric Midi Skirt front" },
      { url: "https://picsum.photos/seed/butai-skirt-2/600/800", alt: "Asymmetric Midi Skirt detail" },
    ],
    category: "bottoms",
    tags: ["skirt", "midi", "asymmetric", "new"],
    variants: [
      { id: "p4-xs-blk", size: "XS", color: "Black", colorHex: "#0A0000", stock: 4 },
      { id: "p4-s-blk",  size: "S",  color: "Black", colorHex: "#0A0000", stock: 8 },
      { id: "p4-m-blk",  size: "M",  color: "Black", colorHex: "#0A0000", stock: 7 },
      { id: "p4-l-blk",  size: "L",  color: "Black", colorHex: "#0A0000", stock: 3 },
      { id: "p4-xs-cri", size: "XS", color: "Crimson", colorHex: "#E8001D", stock: 2 },
      { id: "p4-s-cri",  size: "S",  color: "Crimson", colorHex: "#E8001D", stock: 5 },
    ],
    rating: 4.7,
    reviewCount: 56,
    inStock: true,
    featured: false,
    isNew: true,
    isSale: false,
    createdAt: "2026-05-01T00:00:00Z",
  },

  /* ── DRESSES ── */
  {
    id: "p5",
    name: "Minimal Slip Dress",
    slug: "minimal-slip-dress",
    description:
      "Bias-cut satin slip dress with delicate adjustable straps and a cowl neckline. Layer under a blazer or wear alone for evening.",
    details: ["100% Recycled Polyester Satin", "Hand wash cold", "True to size", "Available in 3 lengths: mini, midi, maxi"],
    price: 118,
    compareAtPrice: undefined,
    images: [
      { url: "https://picsum.photos/seed/butai-slip-1/600/800", alt: "Minimal Slip Dress front" },
      { url: "https://picsum.photos/seed/butai-slip-2/600/800", alt: "Minimal Slip Dress styled" },
      { url: "https://picsum.photos/seed/butai-slip-3/600/800", alt: "Minimal Slip Dress back" },
    ],
    category: "dresses",
    tags: ["slip dress", "satin", "evening", "bestseller"],
    variants: [
      { id: "p5-xs-blk", size: "XS", color: "Black", colorHex: "#0A0000", stock: 8 },
      { id: "p5-s-blk",  size: "S",  color: "Black", colorHex: "#0A0000", stock: 15 },
      { id: "p5-m-blk",  size: "M",  color: "Black", colorHex: "#0A0000", stock: 12 },
      { id: "p5-l-blk",  size: "L",  color: "Black", colorHex: "#0A0000", stock: 6 },
      { id: "p5-xs-wht", size: "XS", color: "White", colorHex: "#FFFFFF", stock: 5 },
      { id: "p5-s-wht",  size: "S",  color: "White", colorHex: "#FFFFFF", stock: 9 },
      { id: "p5-m-wht",  size: "M",  color: "White", colorHex: "#FFFFFF", stock: 7 },
      { id: "p5-xs-bei", size: "XS", color: "Beige", colorHex: "#D4B896", stock: 3 },
      { id: "p5-s-bei",  size: "S",  color: "Beige", colorHex: "#D4B896", stock: 6 },
    ],
    rating: 4.9,
    reviewCount: 312,
    inStock: true,
    featured: true,
    isNew: false,
    isSale: false,
    createdAt: "2025-08-10T00:00:00Z",
  },
  {
    id: "p6",
    name: "Corseted Midi Dress",
    slug: "corseted-midi-dress",
    description:
      "Structured boning at the bodice, a fluid midi skirt — this dress does the work so you don't have to. Built-in corset gives a perfect waist, every time.",
    details: ["Shell: 85% Polyester, 15% Elastane", "Fully lined", "Back zip", "Built-in boning"],
    price: 165,
    compareAtPrice: 220,
    images: [
      { url: "https://picsum.photos/seed/butai-corset-1/600/800", alt: "Corseted Midi Dress front" },
      { url: "https://picsum.photos/seed/butai-corset-2/600/800", alt: "Corseted Midi Dress detail" },
    ],
    category: "dresses",
    tags: ["corset", "midi", "formal", "sale"],
    variants: [
      { id: "p6-xs-blk", size: "XS", color: "Black", colorHex: "#0A0000", stock: 3 },
      { id: "p6-s-blk",  size: "S",  color: "Black", colorHex: "#0A0000", stock: 5 },
      { id: "p6-m-blk",  size: "M",  color: "Black", colorHex: "#0A0000", stock: 4 },
      { id: "p6-l-blk",  size: "L",  color: "Black", colorHex: "#0A0000", stock: 2 },
      { id: "p6-xs-cri", size: "XS", color: "Crimson", colorHex: "#E8001D", stock: 2 },
      { id: "p6-s-cri",  size: "S",  color: "Crimson", colorHex: "#E8001D", stock: 4 },
    ],
    rating: 4.7,
    reviewCount: 78,
    inStock: true,
    featured: true,
    isNew: false,
    isSale: true,
    createdAt: "2025-10-20T00:00:00Z",
  },

  /* ── ACCESSORIES ── */
  {
    id: "p7",
    name: "Signature Leather Belt",
    slug: "signature-leather-belt",
    description:
      "Wide leather belt with a polished square buckle. Cinches any outfit and adds instant structure. One of our all-time bestsellers.",
    details: ["100% Genuine Leather", "Nickel-free hardware", "Available in 3 widths", "Adjustable: fits 24\"–36\" waist"],
    price: 58,
    compareAtPrice: undefined,
    images: [
      { url: "https://picsum.photos/seed/butai-belt-1/600/800", alt: "Signature Leather Belt" },
      { url: "https://picsum.photos/seed/butai-belt-2/600/800", alt: "Leather Belt buckle detail" },
    ],
    category: "accessories",
    tags: ["belt", "leather", "basics", "bestseller"],
    variants: [
      { id: "p7-os-blk", color: "Black", colorHex: "#0A0000", stock: 20 },
      { id: "p7-os-tan", color: "Camel", colorHex: "#C19A6B", stock: 15 },
      { id: "p7-os-wht", color: "White", colorHex: "#FFFFFF", stock: 8 },
    ],
    rating: 4.8,
    reviewCount: 445,
    inStock: true,
    featured: false,
    isNew: false,
    isSale: false,
    createdAt: "2025-06-01T00:00:00Z",
  },
  {
    id: "p8",
    name: "Mini Chain Bag",
    slug: "mini-chain-bag",
    description:
      "Compact rectangular bag with a detachable gold chain strap. Fits your phone, cards, and keys. Goes from brunch to club.",
    details: ["Vegan leather exterior", "Fabric lining", "Magnetic snap closure", "Detachable 50cm chain strap", "Dimensions: 18×12×5cm"],
    price: 88,
    compareAtPrice: undefined,
    images: [
      { url: "https://picsum.photos/seed/butai-bag-1/600/800", alt: "Mini Chain Bag front" },
      { url: "https://picsum.photos/seed/butai-bag-2/600/800", alt: "Mini Chain Bag open" },
      { url: "https://picsum.photos/seed/butai-bag-3/600/800", alt: "Mini Chain Bag styled" },
    ],
    category: "accessories",
    tags: ["bag", "chain", "evening", "new"],
    variants: [
      { id: "p8-os-blk", color: "Black", colorHex: "#0A0000", stock: 12 },
      { id: "p8-os-cri", color: "Crimson", colorHex: "#E8001D", stock: 7 },
      { id: "p8-os-bei", color: "Beige", colorHex: "#D4B896", stock: 5 },
    ],
    rating: 4.9,
    reviewCount: 167,
    inStock: true,
    featured: true,
    isNew: true,
    isSale: false,
    createdAt: "2026-05-10T00:00:00Z",
  },
];

/* ── Mock Reviews ── */
export const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    productId: "p5",
    author: "Emily R.",
    rating: 5,
    title: "Absolutely stunning",
    body: "Wore this to a rooftop dinner and got compliments all night. The satin is so luxurious and the bias cut is super flattering. Ordering the beige next.",
    createdAt: "2026-03-15T00:00:00Z",
    verified: true,
  },
  {
    id: "r2",
    productId: "p5",
    author: "Jade M.",
    rating: 5,
    title: "Worth every penny",
    body: "I was nervous about sizing but it's true to size. The quality feels so much more expensive than the price point. Love Butai.",
    createdAt: "2026-02-28T00:00:00Z",
    verified: true,
  },
  {
    id: "r3",
    productId: "p1",
    author: "Sophia L.",
    rating: 5,
    title: "My new go-to top",
    body: "Bought in both black and crimson. The crimson is so bold and the fabric is comfortable enough to wear all day.",
    createdAt: "2026-04-01T00:00:00Z",
    verified: true,
  },
  {
    id: "r4",
    productId: "p3",
    author: "Naomi K.",
    rating: 5,
    title: "Perfect trousers",
    body: "These are the trousers I've been looking for. The olive color is rich and the wide leg is so chic.",
    createdAt: "2026-05-05T00:00:00Z",
    verified: true,
  },
];

/* ── Helpers ── */
export function getProductBySlug(slug: string): Product | undefined {
  return MOCK_PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return MOCK_PRODUCTS.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return MOCK_PRODUCTS.filter((p) => p.featured);
}

export function getNewProducts(): Product[] {
  return MOCK_PRODUCTS.filter((p) => p.isNew);
}

export function getReviewsByProduct(productId: string): Review[] {
  return MOCK_REVIEWS.filter((r) => r.productId === productId);
}

export function filterProducts(filters: ProductFilters): Product[] {
  let list = [...MOCK_PRODUCTS];

  if (filters.category) {
    list = list.filter((p) => p.category === filters.category);
  }
  if (filters.q) {
    const q = filters.q.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }
  if (filters.sizes?.length) {
    list = list.filter((p) =>
      p.variants.some((v) => v.size && filters.sizes!.includes(v.size))
    );
  }
  if (filters.colors?.length) {
    list = list.filter((p) =>
      p.variants.some((v) => v.color && filters.colors!.includes(v.color))
    );
  }
  if (filters.minPrice !== undefined) {
    list = list.filter((p) => p.price >= filters.minPrice!);
  }
  if (filters.maxPrice !== undefined) {
    list = list.filter((p) => p.price <= filters.maxPrice!);
  }
  if (filters.onSale) {
    list = list.filter((p) => p.isSale);
  }
  if (filters.inStock) {
    list = list.filter((p) => p.inStock);
  }

  switch (filters.sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      list.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
    case "popular":
      list.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
  }

  return list;
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return MOCK_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, limit);
}
