"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ShoppingBag, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cart";
import { formatPrice, discountPercent } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const [adding, setAdding] = useState(false);
  const { addItem, openCart } = useCartStore();

  const hasImages = product.images.length > 0;
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1];

  const salePercent =
    product.compareAtPrice
      ? discountPercent(product.price, product.compareAtPrice)
      : 0;

  /* Unique colors for swatches */
  const uniqueColors = Array.from(
    new Map(
      product.variants
        .filter((v) => v.colorHex)
        .map((v) => [v.colorHex, v])
    ).values()
  ).slice(0, 5);

  /* Quick-add first available variant */
  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const variant = product.variants.find((v) => v.stock > 0);
    if (!variant) return;

    setAdding(true);
    addItem({
      productId: product.id,
      variantId: variant.id,
      slug: product.slug,
      name: product.name,
      image: primaryImage?.url ?? "/images/placeholder.jpg",
      price: variant.price ?? product.price,
      size: variant.size,
      color: variant.color,
      colorHex: variant.colorHex,
      quantity: 1,
    });

    setTimeout(() => {
      setAdding(false);
      openCart();
    }, 600);
  };

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setActiveImg(0); }}
    >
      {/* ── Image container ── */}
      <Link href={`/products/${product.slug}`} className="block relative">
        <div className="relative aspect-[3/4] overflow-hidden bg-surface">
          {/* Primary image */}
          {hasImages ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={cn(
                "object-cover transition-all duration-700",
                hovered && secondaryImage ? "opacity-0 scale-[1.04]" : "opacity-100 scale-100"
              )}
              priority={priority}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-surface-raised to-surface" />
          )}

          {/* Secondary image on hover */}
          {secondaryImage && (
            <Image
              src={secondaryImage.url}
              alt={secondaryImage.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={cn(
                "object-cover absolute inset-0 transition-all duration-700",
                hovered ? "opacity-100 scale-100" : "opacity-0 scale-[1.04]"
              )}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          )}

          {/* Placeholder gradient when no image loaded */}
          {!hasImages && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-5xl text-border/40 tracking-widest">
                {product.name[0]}
              </span>
            </div>
          )}

          {/* ── Badges ── */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="badge-sale bg-foreground text-background">
                NEW
              </span>
            )}
            {product.isSale && salePercent > 0 && (
              <span className="badge-sale">
                -{salePercent}%
              </span>
            )}
          </div>

          {/* ── Hover actions ── */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                className="absolute inset-x-0 bottom-0 p-3 flex gap-2"
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 8, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {/* Quick Add */}
                <button
                  onClick={handleQuickAdd}
                  disabled={adding || !product.inStock}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2",
                    "bg-background/90 backdrop-blur-sm text-foreground",
                    "py-2.5 text-[10px] font-black tracking-[0.15em] uppercase",
                    "hover:bg-primary hover:text-primary-foreground transition-all duration-200",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    adding && "bg-primary text-primary-foreground"
                  )}
                >
                  <ShoppingBag size={12} />
                  {adding ? "ADDED!" : product.inStock ? "QUICK ADD" : "SOLD OUT"}
                </button>

                {/* View product */}
                <Link
                  href={`/products/${product.slug}`}
                  className="w-10 flex items-center justify-center bg-background/90 backdrop-blur-sm text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="View product"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Eye size={14} />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Link>

      {/* ── Product info ── */}
      <div className="mt-3 flex flex-col gap-1.5 flex-1">
        {/* Color swatches */}
        {uniqueColors.length > 0 && (
          <div className="flex items-center gap-1.5">
            {uniqueColors.map((v) => (
              <span
                key={v.colorHex}
                title={v.color}
                className="w-3 h-3 rounded-full border border-border/60 flex-shrink-0 cursor-pointer hover:scale-125 transition-transform"
                style={{ background: v.colorHex }}
              />
            ))}
            {product.variants.length > uniqueColors.length && (
              <span className="text-[10px] text-muted-foreground">
                +{product.variants.length - uniqueColors.length}
              </span>
            )}
          </div>
        )}

        {/* Name */}
        <Link
          href={`/products/${product.slug}`}
          className="text-sm font-semibold leading-snug hover:text-primary transition-colors line-clamp-2"
        >
          {product.name}
        </Link>

        {/* Price */}
        <div className="flex items-center gap-2 mt-auto">
          <span className={cn("text-sm font-bold", product.isSale && "text-primary")}>
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* Rating */}
        {product.reviewCount > 0 && (
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={cn(
                    "w-2.5 h-2.5",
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
            <span className="text-[10px] text-muted-foreground">
              ({product.reviewCount})
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
