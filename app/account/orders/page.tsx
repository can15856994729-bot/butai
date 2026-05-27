"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Package, ChevronRight, ShoppingBag, LogOut } from "lucide-react";
import { formatPrice, formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Order } from "@/types";

interface Session {
  email: string;
  name: string;
  loggedIn: boolean;
  createdAt?: string;
}

function getOrdersFromStorage(): Order[] {
  const orders: Order[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith("butai-order-")) {
      try {
        const raw = localStorage.getItem(key);
        if (raw) orders.push(JSON.parse(raw) as Order);
      } catch {
        /* skip */
      }
    }
  }
  return orders.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

const STATUS_STYLES: Record<string, string> = {
  pending: "text-muted-foreground bg-muted/10 border-border",
  confirmed: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  processing: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  shipped: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  delivered: "text-green-400 bg-green-400/10 border-green-400/30",
  cancelled: "text-destructive bg-destructive/10 border-destructive/30",
};

export default function OrdersPage() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const raw = localStorage.getItem("butai-session");
    if (!raw) {
      router.push("/account/login");
      return;
    }
    try {
      const sess = JSON.parse(raw) as Session;
      if (!sess.loggedIn) {
        router.push("/account/login");
        return;
      }
      setSession(sess);
    } catch {
      router.push("/account/login");
    }
    setOrders(getOrdersFromStorage());
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("butai-session");
    router.push("/");
  };

  if (!mounted || !session) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-14">

        {/* ── Sidebar ── */}
        <aside className="self-start lg:sticky lg:top-24 space-y-1">
          {/* User info */}
          <div className="border border-border bg-surface p-5 mb-6">
            <div className="w-10 h-10 bg-primary/10 border border-primary/30 flex items-center justify-center mb-3">
              <span className="font-display text-lg text-primary">
                {session.name[0].toUpperCase()}
              </span>
            </div>
            <p className="font-semibold text-sm truncate">{session.name}</p>
            <p className="text-[10px] text-muted-foreground truncate mt-0.5">
              {session.email}
            </p>
          </div>

          {/* Nav */}
          {[
            { label: "My Orders", href: "/account/orders", active: true },
            { label: "Wishlist", href: "#", active: false },
            { label: "Profile Settings", href: "#", active: false },
            { label: "Address Book", href: "#", active: false },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center justify-between px-4 py-2.5 text-xs font-bold tracking-wider transition-colors",
                item.active
                  ? "text-primary bg-primary/5 border-l-2 border-primary pl-3.5"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
              {item.active && <ChevronRight size={12} />}
            </Link>
          ))}

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-bold tracking-wider text-muted-foreground hover:text-destructive transition-colors mt-2"
          >
            <LogOut size={12} />
            Sign Out
          </button>
        </aside>

        {/* ── Main ── */}
        <main>
          <div className="mb-8">
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary mb-2">
              Account
            </p>
            <h1 className="font-display text-4xl lg:text-5xl tracking-wide">
              MY ORDERS
            </h1>
          </div>

          {orders.length === 0 ? (
            <div className="border border-border bg-surface p-12 text-center">
              <ShoppingBag size={48} className="text-border mx-auto mb-5" strokeWidth={1.5} />
              <h2 className="font-display text-2xl tracking-wide mb-2">
                NO ORDERS YET
              </h2>
              <p className="text-sm text-muted-foreground mb-6 max-w-xs mx-auto">
                When you place your first order, it will appear here.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 text-xs font-black tracking-[0.18em] uppercase hover:bg-primary/90 transition-colors"
              >
                SHOP NOW
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <Link
                  key={order.id}
                  href={`/account/orders/${order.id}`}
                  className="block border border-border bg-surface hover:border-foreground/30 transition-colors group"
                >
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* Left */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 border border-border flex items-center justify-center flex-shrink-0 group-hover:border-primary group-hover:text-primary transition-colors">
                        <Package size={16} />
                      </div>
                      <div>
                        <p className="font-display text-base tracking-wider text-primary">
                          {order.id}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {formatDate(order.createdAt)} ·{" "}
                          {order.items.length}{" "}
                          {order.items.length === 1 ? "item" : "items"}
                        </p>
                        {/* Items preview */}
                        <p className="text-xs text-muted-foreground mt-1 truncate max-w-xs">
                          {order.items.map((i) => i.name).join(", ")}
                        </p>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 pl-14 sm:pl-0">
                      <div className="text-right">
                        <p className="font-bold text-sm">
                          {formatPrice(order.total)}
                        </p>
                        <span
                          className={cn(
                            "inline-block mt-1 text-[9px] font-bold tracking-[0.15em] uppercase border px-2 py-0.5",
                            STATUS_STYLES[order.status] ??
                              STATUS_STYLES.processing
                          )}
                        >
                          {order.status ?? "Processing"}
                        </span>
                      </div>
                      <ChevronRight
                        size={14}
                        className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
