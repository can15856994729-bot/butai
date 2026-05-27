"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Heart, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cart";
import { formatPrice, discountPercent } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Product, ProductVariant } from "@/types";

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>("details");

  const { addItem, openCart } = useCartStore();

  /* Unique colors */
  const uniqueColors = Array.from(
    new Map(
      product.variants
        .filter((v) => v.color && v.colorHex)
        .map((v) => [v.color, v])
    ).values()
  );

  /* Sizes available for selected color */
  const availableSizes = Array.from(
    new Set(
      product.variants
        .filter(
          (v) =>
            v.size &&
            (!selectedColor || v.color === selectedColor) &&
            v.stock > 0
        )
        .map((v) => v.size!)
    )
  );

  /* Resolve selected variant */
  const selectedVariant: ProductVariant | undefined =
    selectedColor || selectedSize
      ? product.variants.find(
          (v) =>
            (!selectedColor || v.color === selectedColor) &&
            (!selectedSize || v.size === selectedSize) &&
            v.stock > 0
        )
      : product.variants.find((v) => v.stock > 0);

  const price = selectedVariant?.price ?? product.price;
  const salePercent = product.compareAtPrice
    ? discountPercent(price, product.compareAtPrice)
    : 0;

  const handleAddToCart = () => {
    setError(null);
    const needsColor = uniqueColors.length > 0 && !selectedColor;
    const needsSize = availableSizes.length > 0 && !selectedSize;

    if (needsColor) { setError("Please select a color"); return; }
    if (needsSize) { setError("Please select a size"); return; }
    if (!selectedVariant) { setError("This variant is out of stock"); return; }

    setAdding(true);
    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0]?.url ?? "/images/placeholder.jpg",
      price,
      size: selectedSize ?? undefined,
      color: selectedColor ?? undefined,
      colorHex: selectedVariant.colorHex ?? undefined,
      quantity,
    });

    setTimeout(() => {
      setAdding(false);
      setAdded(true);
      openCart();
      setTimeout(() => setAdded(false), 3000);
    }, 500);
  };

  const accordionItems = [
    {
      id: "details",
      title: "Details",
      content: product.details ?? [],
    },
    {
      id: "shipping",
      title: "Shipping",
      content: [
        "Standard shipping: 7–14 business days ($8.99)",
        "Express shipping: 3–5 business days ($19.99)",
        "Free standard shipping on orders over $80",
      ],
    },
    {
      id: "returns",
      title: "Returns & Exchanges",
      content: [
        "30-day returns on unworn, unwashed items",
        "Free exchanges on size",
        "Start a return at support@butai.com",
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Category */}
      <Link
        href={`/products?category=${product.category}`}
        className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary hover:opacity-70 transition-opacity"
      >
        {product.category}
      </Link>

      {/* Name */}
      <h1 className="font-display text-4xl lg:text-5xl tracking-wide leading-tight">
        {product.name.toUpperCase()}
      </h1>

      {/* Rating */}
      {product.reviewCount > 0 && (
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={cn(
                  "w-3 h-3",
                  i < Math.round(product.rating)
                    ? "text-primary fill-primary"
                    : "text-border fill-border"
                )}
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            {product.rating} ({product.reviewCount} reviews)
          </span>
        </div>
      )}

      {/* Price */}
      <div className="flex items-center gap-3">
        <span className={cn("text-2xl font-bold", product.isSale && "text-primary")}>
          {formatPrice(price)}
        </span>
        {product.compareAtPrice && (
          <>
            <span className="text-lg text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
            <span className="badge-sale">-{salePercent}%</span>
          </>
        )}
      </div>

      <div className="h-px bg-border" />

      {/* Color selector */}
      {uniqueColors.length > 0 && (
        <div>
          <p className="text-xs font-bold tracking-widest uppercase mb-3">
            Color:{" "}
            <span className="text-muted-foreground font-normal normal-case tracking-normal">
              {selectedColor ?? "Select"}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            {uniqueColors.map((v) => (
              <button
                key={v.color}
                onClick={() => {
                  setSelectedColor(v.color ?? null);
                  setSelectedSize(null);
                  setError(null);
                }}
                title={v.color}
                className={cn(
                  "w-8 h-8 rounded-full border-2 transition-all hover:scale-110",
                  selectedColor === v.color
                    ? "border-foreground scale-110 ring-2 ring-foreground ring-offset-2 ring-offset-background"
                    : "border-border/40"
                )}
                style={{ background: v.colorHex }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Size selector */}
      {availableSizes.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-bold tracking-widest uppercase">
              Size:{" "}
              <span className="text-muted-foreground font-normal normal-case tracking-normal">
                {selectedSize ?? "Select"}
              </span>
            </p>
            <button className="text-[10px] text-muted-foreground hover:text-foreground tracking-wider underline underline-offset-2 transition-colors">
              Size Guide
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {["XS", "S", "M", "L", "XL", "XXL"].map((size) => {
              const available = availableSizes.includes(size);
              return (
                <button
                  key={size}
                  disabled={!available}
                  onClick={() => { setSelectedSize(size); setError(null); }}
                  className={cn(
                    "min-w-[44px] h-10 px-2 text-xs font-bold tracking-wider border transition-all",
                    !available && "opacity-25 cursor-not-allowed line-through",
                    available && selectedSize === size
                      ? "bg-foreground border-foreground text-background"
                      : available
                      ? "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                      : ""
                  )}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.p
            className="text-xs text-destructive font-semibold"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            ✕ {error}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Quantity + Add to cart */}
      <div className="flex gap-3">
        {/* Qty stepper */}
        <div className="flex items-center border border-border">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-10 h-12 flex items-center justify-center hover:bg-accent transition-colors text-sm"
          >
            −
          </button>
          <span className="w-10 text-center text-sm font-bold select-none">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="w-10 h-12 flex items-center justify-center hover:bg-accent transition-colors text-sm"
          >
            +
          </button>
        </div>

        {/* Add to bag */}
        <button
          onClick={handleAddToCart}
          disabled={adding || !product.inStock}
          className={cn(
            "flex-1 flex items-center justify-center gap-2",
            "py-3.5 text-sm font-black tracking-[0.18em] uppercase",
            "transition-all duration-200",
            added
              ? "bg-green-600 text-white"
              : product.inStock
              ? "bg-primary text-primary-foreground hover:bg-primary/90 glow-red-sm"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          )}
        >
          {added ? (
            <><Check size={15} /> ADDED TO BAG</>
          ) : adding ? (
            "ADDING…"
          ) : product.inStock ? (
            <><ShoppingBag size={15} /> ADD TO BAG</>
          ) : (
            "SOLD OUT"
          )}
        </button>

        {/* Wishlist */}
        <button
          aria-label="Add to wishlist"
          className="w-12 h-12 flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-colors"
        >
          <Heart size={16} />
        </button>
      </div>

      {/* Trust row */}
      <div className="space-y-2 pt-1">
        {[
          { icon: "🚚", text: "Free shipping on orders over $80" },
          { icon: "↩️", text: "Easy 30-day returns" },
          { icon: "🔒", text: "Secure checkout" },
        ].map((t) => (
          <p key={t.text} className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{t.icon}</span> {t.text}
          </p>
        ))}
      </div>

      <div className="h-px bg-border" />

      {/* Accordion */}
      <div className="divide-y divide-border">
        {accordionItems.map((item) => (
          <div key={item.id}>
            <button
              onClick={() =>
                setOpenAccordion(openAccordion === item.id ? null : item.id)
              }
              className="w-full flex items-center justify-between py-4 text-left group"
            >
              <span className="text-xs font-black tracking-[0.15em] uppercase">
                {item.title}
              </span>
              <ChevronDown
                size={14}
                className={cn(
                  "text-muted-foreground transition-transform",
                  openAccordion === item.id && "rotate-180"
                )}
              />
            </button>
            <AnimatePresence>
              {openAccordion === item.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <ul className="pb-4 space-y-1.5">
                    {item.content.map((line, i) => (
                      <li key={i} className="flex gap-2 text-xs text-muted-foreground leading-relaxed">
                        <span className="text-primary mt-0.5 flex-shrink-0">–</span>
                        {line}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
