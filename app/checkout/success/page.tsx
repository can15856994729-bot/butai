"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle, Package, Mail, ArrowRight } from "lucide-react";
import { formatPrice, formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Order } from "@/types";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id");
  const totalParam = searchParams.get("total");
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!orderId) return;
    try {
      const raw = localStorage.getItem(`butai-order-${orderId}`);
      if (raw) setOrder(JSON.parse(raw) as Order);
    } catch {
      /* ignore */
    }
  }, [orderId]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 lg:py-24">
      {/* Success icon */}
      <div className="flex justify-center mb-8">
        <div className="relative">
          <CheckCircle size={72} className="text-primary" strokeWidth={1.5} />
          <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl" />
        </div>
      </div>

      {/* Headline */}
      <div className="text-center mb-10">
        <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary mb-3">
          Order Confirmed
        </p>
        <h1 className="font-display text-5xl lg:text-6xl tracking-wide mb-4">
          THANK YOU!
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed max-w-md mx-auto">
          Your order has been placed and is being processed. You&apos;ll receive
          a confirmation email shortly.
        </p>
      </div>

      {/* Order ID card */}
      <div className="border border-primary/30 bg-primary/5 p-5 mb-8 text-center">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground mb-1">
          Order Number
        </p>
        <p className="font-display text-2xl tracking-widest text-primary">
          {orderId ?? "—"}
        </p>
        {totalParam && (
          <p className="text-sm text-muted-foreground mt-1">
            Total: <span className="text-foreground font-bold">{formatPrice(parseFloat(totalParam))}</span>
          </p>
        )}
      </div>

      {/* Order details if available */}
      {order && (
        <div className="border border-border bg-surface p-5 mb-8 space-y-4">
          <p className="text-[11px] font-black tracking-[0.2em] uppercase">Order Details</p>

          {/* Items */}
          <ul className="space-y-2.5 text-sm">
            {order.items.map((item) => (
              <li
                key={`${item.productId}-${item.variantId}`}
                className="flex justify-between gap-3 text-muted-foreground"
              >
                <span className="truncate">
                  {item.name}
                  {item.size && ` / ${item.size}`}
                  {item.color && ` / ${item.color}`}
                  <span className="ml-1 text-[11px]">× {item.quantity}</span>
                </span>
                <span className="flex-shrink-0 text-foreground font-medium">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="h-px bg-border" />

          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping ({order.shippingMethod.label})</span>
              <span>
                {order.shippingCost === 0
                  ? <span className="text-green-400">FREE</span>
                  : formatPrice(order.shippingCost)}
              </span>
            </div>
          </div>

          <div className="h-px bg-border" />

          <div className="flex justify-between font-bold">
            <span className="text-sm">TOTAL</span>
            <span>{formatPrice(order.total)}</span>
          </div>

          <div className="h-px bg-border" />

          {/* Ship to */}
          <div className="text-xs text-muted-foreground space-y-0.5">
            <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-foreground mb-1">
              Ships To
            </p>
            <p>{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
            <p>{order.shippingAddress.address1}</p>
            {order.shippingAddress.address2 && <p>{order.shippingAddress.address2}</p>}
            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
            <p>{order.shippingAddress.country}</p>
          </div>

          <p className="text-[10px] text-muted-foreground">
            Placed on {formatDate(order.createdAt)}
          </p>
        </div>
      )}

      {/* What's next */}
      <div className="border border-border bg-surface p-5 mb-10">
        <p className="text-[11px] font-black tracking-[0.2em] uppercase mb-4">
          What Happens Next
        </p>
        <ul className="space-y-3">
          {[
            { icon: Mail, text: "You'll receive an order confirmation email with your receipt." },
            { icon: Package, text: `Your order will ship via ${order?.shippingMethod?.label ?? "Standard Shipping"} in 1–2 business days.` },
            { icon: CheckCircle, text: "We'll send a tracking number once your order is on its way." },
          ].map(({ icon: Icon, text }, i) => (
            <li key={i} className="flex items-start gap-3 text-xs text-muted-foreground">
              <Icon size={14} className="text-primary flex-shrink-0 mt-0.5" />
              {text}
            </li>
          ))}
        </ul>
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/products"
          className={cn(
            "flex-1 flex items-center justify-center gap-2",
            "bg-primary text-primary-foreground",
            "py-4 text-xs font-black tracking-[0.18em] uppercase",
            "hover:bg-primary/90 transition-colors glow-red-sm"
          )}
        >
          CONTINUE SHOPPING <ArrowRight size={13} />
        </Link>
        <Link
          href="/account/orders"
          className={cn(
            "flex-1 flex items-center justify-center gap-2",
            "border border-border text-muted-foreground",
            "py-4 text-xs font-bold tracking-[0.15em] uppercase",
            "hover:border-foreground hover:text-foreground transition-colors"
          )}
        >
          VIEW MY ORDERS
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="max-w-2xl mx-auto px-4 py-24 text-center animate-pulse">
        <div className="w-20 h-20 bg-white/5 rounded-full mx-auto mb-8" />
        <div className="h-10 w-48 bg-white/5 rounded mx-auto" />
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  );
}
