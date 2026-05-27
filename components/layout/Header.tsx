"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Search, User, Menu } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { useCartStore } from "@/store/cart";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { getItemCount, openCart } = useCartStore();
  const itemCount = getItemCount();

  /* Add shadow/border once user scrolls */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-200",
          "bg-background",
          scrolled && "border-b border-border shadow-[0_1px_0_rgba(255,255,255,0.04)]"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* ── Left: mobile hamburger ── */}
            <div className="flex items-center gap-3 lg:hidden w-10">
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Menu size={22} />
              </button>
            </div>

            {/* ── Left: desktop nav ── */}
            <nav className="hidden lg:flex items-center gap-7 flex-1">
              {NAV_LINKS.slice(0, 4).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-[11px] font-bold tracking-[0.15em] uppercase transition-colors",
                    link.highlight
                      ? "text-primary hover:text-primary/80"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* ── Center: Logo ── */}
            <Link
              href="/"
              className="font-display text-[1.9rem] tracking-[0.12em] text-foreground hover:text-primary transition-colors leading-none absolute left-1/2 -translate-x-1/2"
            >
              BUTAI
            </Link>

            {/* ── Right: desktop extra nav + icons ── */}
            <div className="flex items-center justify-end gap-6 flex-1">
              {/* Desktop extra nav links */}
              <nav className="hidden lg:flex items-center gap-7">
                {NAV_LINKS.slice(4).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-[11px] font-bold tracking-[0.15em] uppercase transition-colors",
                      link.highlight
                        ? "text-primary hover:text-primary/80"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Icons */}
              <div className="flex items-center gap-4">
                <button
                  aria-label="Search"
                  className="hidden sm:block text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Search size={19} />
                </button>

                <Link
                  href="/account/login"
                  aria-label="Account"
                  className="hidden sm:block text-muted-foreground hover:text-foreground transition-colors"
                >
                  <User size={19} />
                </Link>

                <button
                  onClick={openCart}
                  aria-label={`Cart, ${itemCount} items`}
                  className="relative text-foreground hover:text-primary transition-colors"
                >
                  <ShoppingBag size={19} />
                  {itemCount > 0 && (
                    <span
                      className={cn(
                        "absolute -top-1.5 -right-1.5",
                        "bg-primary text-primary-foreground",
                        "text-[9px] font-black w-4 h-4",
                        "flex items-center justify-center",
                        "rounded-full leading-none"
                      )}
                    >
                      {itemCount > 9 ? "9+" : itemCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile menu drawer */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
