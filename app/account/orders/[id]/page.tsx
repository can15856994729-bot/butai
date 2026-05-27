"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import {
  ArrowLeft,
  Package,
  MapPin,
  Truck,
  CheckCircle,
  Clock,
} from "lucide-react";
import { formatPrice, formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Order } from "@/types";

const STATUS_CONFIG: Record<
  string,
  { label: string; icon: React.ElementType; color: string; step: number }
> = {
  pending: {
    label: "Pending",
    icon: Clock,
    color: "text-muted-foreground",
    step: 0,
  },
  confirmed: {
    label: "Confirmed",
    icon: Clock,
    color: "text-yellow-400",
    step: 1,
  },
  processing: {
    label: "Processing",
    icon: Clock,
    color: "text-yellow-400",
    step: 1,
  },
  shipped: {
    label: "Shipped",
    icon: Truck,
    color: "text-blue-400",
    step: 2,
  },
  delivered: {
    label: "Delivered",
    icon: CheckCircle,
    color: "text-green-400",
    step: 3,
  },
  cancelled: {
    label: "Cancelled",
    icon: Clock,
    color: "text-destructive",
    step: 0,
  },
};

const TIMELINE_STEPS = [
  { key: "processing", label: "Order Placed" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
];

export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Auth check
    const sessionRaw = localStorage.getItem("butai-session");
    if (!sessionRaw) {
      router.push("/account/login");
      return;
    }

    // Load order
    const raw = localStorage.getItem(`butai-order-${params.id}`);
    if (raw) {
      try {
        setOrder(JSON.parse(raw) as Order);
      } catch {
        /* ignore */
      }
    }
  }, [params.id, router]);

  if (!mounted) return null;

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <Package size={48} className="text-border mx-auto mb-5" strokeWidth={1.5} />
        <h1 className="font-display text-3xl tracking-wide mb-3">
          ORDER NOT FOUND
        </h1>
        <p className="text-sm text-muted-foreground mb-6">
          We couldn&apos;t find this order.
        </p>
        <Link
          href="/account/orders"
          className="text-xs font-bold tracking-widest uppercase text-primary hover:underline underline-offset-2"
        >
          ← Back to My Orders
        </Link>
      </div>
    );
  }

  const status = order.status ?? "processing";
  const statusConfig = STATUS_CONFIG[status] ?? STATUS_CONFIG.processing;
  const StatusIcon = statusConfig.icon;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      {/* Back */}
      <Link
        href="/account/orders"
        className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft size={12} />
        My Orders
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-10">
        <div>
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-muted-foreground mb-1">
            Order Number
          </p>
          <h1 className="font-display text-3xl lg:text-4xl tracking-wide text-primary">
            {order.id}
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Placed on {formatDate(order.createdAt)}
          </p>
        </div>
        <div
          className={cn(
            "flex items-center gap-2 px-4 py-2 border self-start",
            status === "processing" && "border-yellow-400/30 bg-yellow-400/5",
            status === "shipped" && "border-blue-400/30 bg-blue-400/5",
            status === "delivered" && "border-green-400/30 bg-green-400/5"
          )}
        >
          <StatusIcon size={14} className={statusConfig.color} />
          <span
            className={cn(
              "text-[10px] font-black tracking-[0.2em] uppercase",
              statusConfig.color
            )}
          >
            {statusConfig.label}
          </span>
        </div>
      </div>

      {/* ── Timeline ── */}
      <div className="border border-border bg-surface p-6 mb-6">
        <p className="text-[10px] font-black tracking-[0.2em] uppercase mb-5">
          Order Status
        </p>
        <div className="flex items-start gap-0">
          {TIMELINE_STEPS.map((step, i) => {
            const stepNum = i + 1;
            const done = statusConfig.step >= stepNum;
            const active = statusConfig.step === stepNum;
            return (
              <div key={step.key} className="flex-1 flex flex-col items-center relative">
                {/* Connector line */}
                {i < TIMELINE_STEPS.length - 1 && (
                  <div
                    className={cn(
                      "absolute top-3 left-1/2 w-full h-px",
                      done ? "bg-primary" : "bg-border"
                    )}
                  />
                )}
                {/* Dot */}
                <div
                  className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center z-10 transition-colors",
                    done
                      ? "bg-primary border-primary"
                      : "bg-surface border-border"
                  )}
                >
                  {done && (
                    <CheckCircle size={12} className="text-primary-foreground" />
                  )}
                </div>
                <p
                  className={cn(
                    "text-[10px] font-bold tracking-wide mt-2 text-center",
                    active
                      ? "text-primary"
                      : done
                      ? "text-muted-foreground"
                      : "text-muted-foreground/50"
                  )}
                >
                  {step.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">
        {/* ── Left column ── */}
        <div className="space-y-6">
          {/* Order items */}
          <div className="border border-border bg-surface p-6">
            <p className="text-[10px] font-black tracking-[0.2em] uppercase mb-4">
              Items Ordered
            </p>
            <ul className="space-y-4">
              {order.items.map((item) => (
                <li
                  key={`${item.productId}-${item.variantId}`}
                  className="flex justify-between gap-4 pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold leading-snug truncate">
                      {item.name}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {item.color && (
                        <span className="text-[10px] border border-border text-muted-foreground px-1.5 py-0.5">
                          {item.color}
                        </span>
                      )}
                      {item.size && (
                        <span className="text-[10px] border border-border text-muted-foreground px-1.5 py-0.5">
                          Size {item.size}
                        </span>
                      )}
                      <span className="text-[10px] text-muted-foreground">
                        × {item.quantity}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm font-bold flex-shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Shipping address */}
          <div className="border border-border bg-surface p-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={14} className="text-primary" />
              <p className="text-[10px] font-black tracking-[0.2em] uppercase">
                Shipping Address
              </p>
            </div>
            <div className="text-sm text-muted-foreground space-y-0.5">
              <p className="text-foreground font-semibold">
                {order.shippingAddress.firstName} {order.shippingAddress.lastName}
              </p>
              <p>{order.shippingAddress.address1}</p>
              {order.shippingAddress.address2 && (
                <p>{order.shippingAddress.address2}</p>
              )}
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                {order.shippingAddress.zip}
              </p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>

          {/* Shipping method */}
          <div className="border border-border bg-surface p-6">
            <div className="flex items-center gap-2 mb-3">
              <Truck size={14} className="text-primary" />
              <p className="text-[10px] font-black tracking-[0.2em] uppercase">
                Shipping Method
              </p>
            </div>
            <p className="text-sm font-semibold">
              {order.shippingMethod.label}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {order.shippingMethod.description}
            </p>
          </div>
        </div>

        {/* ── Right: Order summary ── */}
        <div className="space-y-4">
          <div className="border border-border bg-surface p-6 space-y-4">
            <p className="text-[10px] font-black tracking-[0.2em] uppercase">
              Order Summary
            </p>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>
                  Subtotal (
                  {order.items.reduce((s, i) => s + i.quantity, 0)} items)
                </span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>
                  {order.shippingCost === 0 ? (
                    <span className="text-green-400">FREE</span>
                  ) : (
                    formatPrice(order.shippingCost)
                  )}
                </span>
              </div>
            </div>

            <div className="h-px bg-border" />

            <div className="flex justify-between font-bold">
              <span className="text-sm">TOTAL</span>
              <span className="text-lg">{formatPrice(order.total)}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <Link
              href="/products"
              className="block w-full text-center bg-primary text-primary-foreground py-3 text-xs font-black tracking-[0.18em] uppercase hover:bg-primary/90 transition-colors"
            >
              SHOP AGAIN
            </Link>
            <Link
              href="/contact"
              className="block w-full text-center border border-border text-muted-foreground py-3 text-xs font-bold tracking-[0.15em] uppercase hover:border-foreground hover:text-foreground transition-colors"
            >
              NEED HELP?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
