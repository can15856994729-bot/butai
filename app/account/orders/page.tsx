"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Package, ChevronRight, ShoppingBag, LogOut,
  ArrowLeft, MapPin, Truck, CheckCircle, Clock,
} from "lucide-react";
import { formatPrice, formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Order } from "@/types";

/* ── Types ── */
interface Session {
  email: string;
  name: string;
  loggedIn: boolean;
}

/* ── Helpers ── */
function getOrdersFromStorage(): Order[] {
  const orders: Order[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith("butai-order-")) {
      try {
        const raw = localStorage.getItem(key);
        if (raw) orders.push(JSON.parse(raw) as Order);
      } catch { /* skip */ }
    }
  }
  return orders.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

/* ── Style maps ── */
const STATUS_STYLES: Record<string, string> = {
  pending: "text-muted-foreground bg-muted/10 border-border",
  confirmed: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  processing: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  shipped: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  delivered: "text-green-400 bg-green-400/10 border-green-400/30",
  cancelled: "text-destructive bg-destructive/10 border-destructive/30",
};

const STATUS_CONFIG: Record<string, { label: string; icon: React.ElementType; color: string; step: number }> = {
  pending:    { label: "Pending",    icon: Clock,        color: "text-muted-foreground", step: 0 },
  confirmed:  { label: "Confirmed",  icon: Clock,        color: "text-yellow-400",       step: 1 },
  processing: { label: "Processing", icon: Clock,        color: "text-yellow-400",       step: 1 },
  shipped:    { label: "Shipped",    icon: Truck,        color: "text-blue-400",         step: 2 },
  delivered:  { label: "Delivered",  icon: CheckCircle,  color: "text-green-400",        step: 3 },
  cancelled:  { label: "Cancelled",  icon: Clock,        color: "text-destructive",      step: 0 },
};

const TIMELINE = [
  { key: "processing", label: "Order Placed" },
  { key: "shipped",    label: "Shipped" },
  { key: "delivered",  label: "Delivered" },
];

/* ═══════════════════════════════════════════
   ORDER DETAIL VIEW
═══════════════════════════════════════════ */
function OrderDetail({ order, onBack }: { order: Order; onBack: () => void }) {
  const status = order.status ?? "confirmed";
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.confirmed;
  const StatusIcon = cfg.icon;

  return (
    <div>
      {/* Back */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft size={12} /> My Orders
      </button>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
        <div>
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-muted-foreground mb-1">
            Order Number
          </p>
          <h2 className="font-display text-3xl lg:text-4xl tracking-wide text-primary">
            {order.id}
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            Placed on {formatDate(order.createdAt)}
          </p>
        </div>
        <div className={cn(
          "flex items-center gap-2 px-4 py-2 border self-start",
          status === "shipped"    && "border-blue-400/30 bg-blue-400/5",
          status === "delivered"  && "border-green-400/30 bg-green-400/5",
          (status === "confirmed" || status === "processing") && "border-yellow-400/30 bg-yellow-400/5",
        )}>
          <StatusIcon size={14} className={cfg.color} />
          <span className={cn("text-[10px] font-black tracking-[0.2em] uppercase", cfg.color)}>
            {cfg.label}
          </span>
        </div>
      </div>

      {/* Timeline */}
      <div className="border border-border bg-surface p-6 mb-5">
        <p className="text-[10px] font-black tracking-[0.2em] uppercase mb-5">Order Status</p>
        <div className="flex items-start">
          {TIMELINE.map((step, i) => {
            const done = cfg.step >= i + 1;
            const active = cfg.step === i + 1;
            return (
              <div key={step.key} className="flex-1 flex flex-col items-center relative">
                {i < TIMELINE.length - 1 && (
                  <div className={cn("absolute top-3 left-1/2 w-full h-px", done ? "bg-primary" : "bg-border")} />
                )}
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center z-10",
                  done ? "bg-primary border-primary" : "bg-surface border-border"
                )}>
                  {done && <CheckCircle size={12} className="text-primary-foreground" />}
                </div>
                <p className={cn(
                  "text-[10px] font-bold tracking-wide mt-2 text-center",
                  active ? "text-primary" : done ? "text-muted-foreground" : "text-muted-foreground/40"
                )}>
                  {step.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5">
        {/* Left */}
        <div className="space-y-5">
          {/* Items */}
          <div className="border border-border bg-surface p-6">
            <p className="text-[10px] font-black tracking-[0.2em] uppercase mb-4">Items Ordered</p>
            <ul className="space-y-4">
              {order.items.map((item) => (
                <li key={`${item.productId}-${item.variantId}`}
                  className="flex justify-between gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{item.name}</p>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {item.color && <span className="text-[10px] border border-border text-muted-foreground px-1.5 py-0.5">{item.color}</span>}
                      {item.size  && <span className="text-[10px] border border-border text-muted-foreground px-1.5 py-0.5">Size {item.size}</span>}
                      <span className="text-[10px] text-muted-foreground">× {item.quantity}</span>
                    </div>
                  </div>
                  <p className="text-sm font-bold flex-shrink-0">{formatPrice(item.price * item.quantity)}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Shipping address */}
          <div className="border border-border bg-surface p-6">
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={14} className="text-primary" />
              <p className="text-[10px] font-black tracking-[0.2em] uppercase">Shipping Address</p>
            </div>
            <div className="text-sm text-muted-foreground space-y-0.5">
              <p className="text-foreground font-semibold">{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
              <p>{order.shippingAddress.address1}</p>
              {order.shippingAddress.address2 && <p>{order.shippingAddress.address2}</p>}
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>

          {/* Shipping method */}
          <div className="border border-border bg-surface p-6">
            <div className="flex items-center gap-2 mb-2">
              <Truck size={14} className="text-primary" />
              <p className="text-[10px] font-black tracking-[0.2em] uppercase">Shipping Method</p>
            </div>
            <p className="text-sm font-semibold">{order.shippingMethod.label}</p>
            {order.shippingMethod.description && (
              <p className="text-xs text-muted-foreground mt-0.5">{order.shippingMethod.description}</p>
            )}
          </div>
        </div>

        {/* Right */}
        <div className="space-y-4">
          <div className="border border-border bg-surface p-6 space-y-4">
            <p className="text-[10px] font-black tracking-[0.2em] uppercase">Order Summary</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal ({order.items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>{order.shippingCost === 0 ? <span className="text-green-400">FREE</span> : formatPrice(order.shippingCost)}</span>
              </div>
            </div>
            <div className="h-px bg-border" />
            <div className="flex justify-between font-bold">
              <span className="text-sm">TOTAL</span>
              <span className="text-lg">{formatPrice(order.total)}</span>
            </div>
          </div>
          <Link href="/products"
            className="block w-full text-center bg-primary text-primary-foreground py-3 text-xs font-black tracking-[0.18em] uppercase hover:bg-primary/90 transition-colors">
            SHOP AGAIN
          </Link>
          <Link href="/contact"
            className="block w-full text-center border border-border text-muted-foreground py-3 text-xs font-bold tracking-[0.15em] uppercase hover:border-foreground hover:text-foreground transition-colors">
            NEED HELP?
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ORDERS LIST + DETAIL (combined page)
   Route: /account/orders          → list
   Route: /account/orders?id=xxx   → detail
═══════════════════════════════════════════ */
function OrdersContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const detailId = searchParams.get("id");

  const [session, setSession] = useState<Session | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const raw = localStorage.getItem("butai-session");
    if (!raw) { router.push("/account/login"); return; }
    try {
      const sess = JSON.parse(raw) as Session;
      if (!sess.loggedIn) { router.push("/account/login"); return; }
      setSession(sess);
    } catch { router.push("/account/login"); }
    setOrders(getOrdersFromStorage());
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("butai-session");
    router.push("/");
  };

  if (!mounted || !session) return null;

  const detailOrder = detailId
    ? orders.find((o) => o.id === detailId) ?? null
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-14">

        {/* ── Sidebar ── */}
        <aside className="self-start lg:sticky lg:top-24 space-y-1">
          <div className="border border-border bg-surface p-5 mb-6">
            <div className="w-10 h-10 bg-primary/10 border border-primary/30 flex items-center justify-center mb-3">
              <span className="font-display text-lg text-primary">
                {session.name[0].toUpperCase()}
              </span>
            </div>
            <p className="font-semibold text-sm truncate">{session.name}</p>
            <p className="text-[10px] text-muted-foreground truncate mt-0.5">{session.email}</p>
          </div>

          {[
            { label: "My Orders", href: "/account/orders", active: true },
            { label: "Wishlist", href: "#", active: false },
            { label: "Profile Settings", href: "#", active: false },
            { label: "Address Book", href: "#", active: false },
          ].map((item) => (
            <Link key={item.label} href={item.href}
              className={cn(
                "flex items-center justify-between px-4 py-2.5 text-xs font-bold tracking-wider transition-colors",
                item.active ? "text-primary bg-primary/5 border-l-2 border-primary pl-3.5" : "text-muted-foreground hover:text-foreground"
              )}>
              {item.label}
              {item.active && <ChevronRight size={12} />}
            </Link>
          ))}

          <button onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-bold tracking-wider text-muted-foreground hover:text-destructive transition-colors mt-2">
            <LogOut size={12} /> Sign Out
          </button>
        </aside>

        {/* ── Main ── */}
        <main>
          {detailOrder ? (
            /* ── Order detail ── */
            <OrderDetail
              order={detailOrder}
              onBack={() => router.push("/account/orders")}
            />
          ) : (
            /* ── Orders list ── */
            <>
              <div className="mb-8">
                <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary mb-2">Account</p>
                <h1 className="font-display text-4xl lg:text-5xl tracking-wide">MY ORDERS</h1>
              </div>

              {orders.length === 0 ? (
                <div className="border border-border bg-surface p-12 text-center">
                  <ShoppingBag size={48} className="text-border mx-auto mb-5" strokeWidth={1.5} />
                  <h2 className="font-display text-2xl tracking-wide mb-2">NO ORDERS YET</h2>
                  <p className="text-sm text-muted-foreground mb-6 max-w-xs mx-auto">
                    When you place your first order, it will appear here.
                  </p>
                  <Link href="/products"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 text-xs font-black tracking-[0.18em] uppercase hover:bg-primary/90 transition-colors">
                    SHOP NOW
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    /* Link to ?id= instead of dynamic route */
                    <Link key={order.id} href={`/account/orders?id=${order.id}`}
                      className="block border border-border bg-surface hover:border-foreground/30 transition-colors group">
                      <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 border border-border flex items-center justify-center flex-shrink-0 group-hover:border-primary group-hover:text-primary transition-colors">
                            <Package size={16} />
                          </div>
                          <div>
                            <p className="font-display text-base tracking-wider text-primary">{order.id}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {formatDate(order.createdAt)} · {order.items.length} {order.items.length === 1 ? "item" : "items"}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1 truncate max-w-xs">
                              {order.items.map((i) => i.name).join(", ")}
                            </p>
                          </div>
                        </div>
                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 pl-14 sm:pl-0">
                          <div className="text-right">
                            <p className="font-bold text-sm">{formatPrice(order.total)}</p>
                            <span className={cn(
                              "inline-block mt-1 text-[9px] font-bold tracking-[0.15em] uppercase border px-2 py-0.5",
                              STATUS_STYLES[order.status] ?? STATUS_STYLES.confirmed
                            )}>
                              {order.status ?? "Confirmed"}
                            </span>
                          </div>
                          <ChevronRight size={14} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-16 animate-pulse">
        <div className="h-10 w-48 bg-white/5 rounded mb-8" />
        <div className="space-y-4">
          {[1,2,3].map(i => <div key={i} className="h-24 bg-white/5 rounded" />)}
        </div>
      </div>
    }>
      <OrdersContent />
    </Suspense>
  );
}
