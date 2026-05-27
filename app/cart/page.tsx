"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "@/store/cart";
import {
  formatPrice,
  amountUntilFreeShipping,
  isFreeShipping,
} from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_METHODS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, getSubtotal } = useCartStore();
  const [coupon, setCoupon] = useState("");
  const [couponMsg, setCouponMsg] = useState<string | null>(null);

  const subtotal = getSubtotal();
  const shipping = isFreeShipping(subtotal, FREE_SHIPPING_THRESHOLD)
    ? 0
    : SHIPPING_METHODS[0].price;
  const total = subtotal + shipping;
  const remaining = amountUntilFreeShipping(subtotal, FREE_SHIPPING_THRESHOLD);
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  const handleCoupon = () => {
    if (!coupon.trim()) return;
    // Placeholder — real coupon logic wired in after Stripe
    setCouponMsg("Coupon codes will be available soon.");
    setTimeout(() => setCouponMsg(null), 3000);
  };

  /* Empty cart */
  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <ShoppingBag size={64} className="text-border mx-auto mb-6" />
        <h1 className="font-display text-5xl tracking-widest mb-3">
          YOUR BAG IS EMPTY
        </h1>
        <p className="text-muted-foreground mb-8">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-10 py-4 text-xs font-black tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors"
        >
          SHOP NOW <ArrowRight size={14} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      {/* Page title */}
      <h1 className="font-display text-5xl lg:text-6xl tracking-wide mb-10">
        YOUR BAG
        <span className="text-muted-foreground text-2xl font-sans normal-case tracking-normal ml-3">
          ({items.length} {items.length === 1 ? "item" : "items"})
        </span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-14">
        {/* ── Left: item list ── */}
        <div>
          {/* Free shipping bar */}
          <div className="mb-6 p-4 border border-border bg-surface">
            {isFreeShipping(subtotal, FREE_SHIPPING_THRESHOLD) ? (
              <p className="text-xs font-bold tracking-[0.15em] text-green-400">
                ✦ YOU&apos;VE UNLOCKED FREE SHIPPING!
              </p>
            ) : (
              <p className="text-xs text-muted-foreground tracking-wide">
                Add{" "}
                <span className="text-foreground font-bold">
                  {formatPrice(remaining)}
                </span>{" "}
                more for free shipping
              </p>
            )}
            <div className="mt-2.5 h-[2px] bg-border">
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Items */}
          <ul className="divide-y divide-border">
            {items.map((item) => (
              <li
                key={`${item.productId}-${item.variantId}`}
                className="flex gap-5 py-6"
              >
                {/* Image */}
                <Link
                  href={`/products/${item.slug}`}
                  className="relative w-24 h-32 sm:w-28 sm:h-36 bg-surface flex-shrink-0 overflow-hidden block"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="112px"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 flex flex-col gap-2 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-semibold text-sm leading-snug hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                    <button
                      onClick={() =>
                        removeItem(item.productId, item.variantId)
                      }
                      aria-label="Remove item"
                      className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {/* Variant tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.color && (
                      <span className="text-[10px] border border-border text-muted-foreground px-2 py-0.5 tracking-wide">
                        {item.color}
                      </span>
                    )}
                    {item.size && (
                      <span className="text-[10px] border border-border text-muted-foreground px-2 py-0.5 tracking-wide">
                        Size {item.size}
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <p className="text-sm font-bold">
                    {formatPrice(item.price)}
                  </p>

                  {/* Qty + line total */}
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center border border-border">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.variantId,
                            item.quantity - 1
                          )
                        }
                        className="w-8 h-8 flex items-center justify-center hover:bg-accent transition-colors"
                      >
                        <Minus size={11} />
                      </button>
                      <span className="w-9 text-center text-sm font-medium select-none">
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
                        className="w-8 h-8 flex items-center justify-center hover:bg-accent transition-colors"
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

          {/* Continue shopping */}
          <div className="mt-6">
            <Link
              href="/products"
              className="text-xs font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 group"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* ── Right: order summary ── */}
        <div className="lg:sticky lg:top-24 self-start">
          <div className="border border-border bg-surface p-6 space-y-5">
            <p className="font-display text-xl tracking-widest">ORDER SUMMARY</p>

            {/* Line items summary */}
            <ul className="space-y-2.5 text-sm">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.variantId}`}
                  className="flex justify-between gap-3 text-muted-foreground"
                >
                  <span className="truncate">
                    {item.name}{" "}
                    <span className="text-[11px]">× {item.quantity}</span>
                  </span>
                  <span className="flex-shrink-0 font-medium text-foreground">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="h-px bg-border" />

            {/* Coupon code */}
            <div>
              <p className="text-[10px] font-bold tracking-[0.15em] uppercase mb-2 flex items-center gap-1.5">
                <Tag size={11} /> Promo Code
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 bg-background border border-border px-3 py-2 text-xs focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50"
                />
                <button
                  onClick={handleCoupon}
                  className="px-4 py-2 border border-border text-xs font-bold tracking-wider hover:border-foreground hover:text-foreground transition-colors text-muted-foreground"
                >
                  Apply
                </button>
              </div>
              {couponMsg && (
                <p className="text-[10px] text-muted-foreground mt-1.5">
                  {couponMsg}
                </p>
              )}
            </div>

            <div className="h-px bg-border" />

            {/* Totals */}
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <span className="text-green-400 font-semibold">FREE</span>
                  ) : (
                    formatPrice(shipping)
                  )}
                </span>
              </div>
            </div>

            <div className="h-px bg-border" />

            <div className="flex justify-between font-bold">
              <span className="text-sm tracking-wide">TOTAL</span>
              <span className="text-lg">{formatPrice(total)}</span>
            </div>

            <p className="text-[10px] text-muted-foreground">
              Taxes calculated at checkout
            </p>

            {/* CTA */}
            <Link
              href="/checkout"
              className="block w-full bg-primary text-primary-foreground text-center py-4 text-sm font-black tracking-[0.18em] uppercase hover:bg-primary/90 transition-colors glow-red"
            >
              PROCEED TO CHECKOUT
            </Link>

            {/* Trust */}
            <div className="flex items-center justify-center gap-4 pt-1">
              {["VISA", "MC", "AMEX", "PayPal"].map((pm) => (
                <span
                  key={pm}
                  className="text-[9px] border border-border/50 px-1.5 py-0.5 text-muted-foreground tracking-wider"
                >
                  {pm}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
