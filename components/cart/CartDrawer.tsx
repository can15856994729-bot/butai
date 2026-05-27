"use client";

import Link from "next/link";
import Image from "next/image";
import { X, ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCartStore } from "@/store/cart";
import { formatPrice, amountUntilFreeShipping, isFreeShipping } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    getSubtotal,
  } = useCartStore();

  const subtotal = getSubtotal();
  const remaining = amountUntilFreeShipping(subtotal, FREE_SHIPPING_THRESHOLD);
  const freeShip = isFreeShipping(subtotal, FREE_SHIPPING_THRESHOLD);
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/70 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
          />

          {/* Drawer panel */}
          <motion.aside
            className="fixed top-0 right-0 bottom-0 w-full max-w-[420px] bg-card z-50 flex flex-col shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.32 }}
          >
            {/* ── Header ── */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <p className="font-display text-xl tracking-widest">
                YOUR BAG
                <span className="font-sans normal-case tracking-normal text-muted-foreground text-sm ml-2">
                  ({items.length})
                </span>
              </p>
              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={22} />
              </button>
            </div>

            {/* ── Free shipping bar ── */}
            <div className="px-5 py-3 border-b border-border bg-surface">
              {freeShip ? (
                <p className="text-[11px] font-bold tracking-[0.15em] text-green-400">
                  ✦ YOU&apos;VE UNLOCKED FREE SHIPPING!
                </p>
              ) : (
                <p className="text-[11px] tracking-[0.08em] text-muted-foreground">
                  Add{" "}
                  <span className="text-foreground font-bold">
                    {formatPrice(remaining)}
                  </span>{" "}
                  more for free shipping
                </p>
              )}
              <div className="mt-2 h-[2px] bg-border rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* ── Items ── */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                /* Empty state */
                <div className="flex flex-col items-center justify-center h-full gap-5 p-8 text-center">
                  <ShoppingBag size={52} className="text-border" />
                  <div>
                    <p className="font-display text-2xl tracking-widest mb-1">
                      YOUR BAG IS EMPTY
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Add something bold to get started.
                    </p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="text-xs font-bold tracking-widest uppercase text-primary hover:underline underline-offset-4"
                  >
                    Continue Shopping →
                  </button>
                </div>
              ) : (
                /* Item list */
                <ul className="divide-y divide-border">
                  {items.map((item) => (
                    <li
                      key={`${item.productId}-${item.variantId}`}
                      className="flex gap-4 p-5"
                    >
                      {/* Product image */}
                      <div className="relative w-[72px] h-[90px] bg-surface flex-shrink-0 overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="72px"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src =
                              "/images/placeholder.jpg";
                          }}
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 flex flex-col gap-1.5 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={closeCart}
                            className="text-sm font-semibold leading-snug hover:text-primary transition-colors line-clamp-2"
                          >
                            {item.name}
                          </Link>
                          <button
                            onClick={() =>
                              removeItem(item.productId, item.variantId)
                            }
                            aria-label="Remove item"
                            className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0 mt-0.5"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>

                        {/* Variant pills */}
                        <div className="flex items-center gap-1.5">
                          {item.color && (
                            <span className="text-[10px] text-muted-foreground tracking-wider border border-border px-1.5 py-0.5">
                              {item.color}
                            </span>
                          )}
                          {item.size && (
                            <span className="text-[10px] text-muted-foreground tracking-wider border border-border px-1.5 py-0.5">
                              {item.size}
                            </span>
                          )}
                        </div>

                        {/* Qty + Price */}
                        <div className="flex items-center justify-between mt-auto pt-1">
                          {/* Quantity stepper */}
                          <div className="flex items-center border border-border">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.variantId,
                                  item.quantity - 1
                                )
                              }
                              aria-label="Decrease quantity"
                              className="w-7 h-7 flex items-center justify-center hover:bg-accent transition-colors"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="w-8 text-center text-sm font-medium select-none">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.variantId,
                                  item.quantity + 1
                                )
                              }
                              aria-label="Increase quantity"
                              className="w-7 h-7 flex items-center justify-center hover:bg-accent transition-colors"
                            >
                              <Plus size={11} />
                            </button>
                          </div>

                          <span className="text-sm font-bold">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* ── Footer: summary + CTA ── */}
            {items.length > 0 && (
              <div className="border-t border-border p-5 space-y-4">
                {/* Subtotal */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-muted-foreground">
                    Subtotal
                  </span>
                  <span className="font-bold">{formatPrice(subtotal)}</span>
                </div>

                <p className="text-[11px] text-muted-foreground">
                  Shipping &amp; taxes calculated at checkout
                </p>

                {/* Checkout CTA */}
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className={cn(
                    "block w-full bg-primary text-primary-foreground",
                    "text-center py-4 text-sm font-black tracking-[0.18em] uppercase",
                    "hover:bg-primary/90 transition-colors glow-red"
                  )}
                >
                  CHECKOUT — {formatPrice(subtotal)}
                </Link>

                {/* View cart */}
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className={cn(
                    "block w-full text-center py-3",
                    "text-[11px] font-bold tracking-[0.15em] uppercase",
                    "text-muted-foreground hover:text-foreground transition-colors",
                    "border border-border hover:border-foreground/40"
                  )}
                >
                  View Full Cart
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
