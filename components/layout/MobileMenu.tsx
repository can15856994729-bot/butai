"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, BRAND, FOOTER_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  /* Lock body scroll while open */
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/75 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          {/* Slide-in drawer */}
          <motion.aside
            className="fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-card z-50 flex flex-col lg:hidden"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <Link
                href="/"
                onClick={onClose}
                className="font-display text-2xl tracking-widest"
              >
                BUTAI
              </Link>
              <button
                onClick={onClose}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            {/* Main nav */}
            <nav className="flex-1 overflow-y-auto px-5 pt-4 pb-6">
              <ul>
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center py-4 text-sm font-bold tracking-[0.14em] uppercase",
                        "border-b border-border/50 transition-colors",
                        link.highlight
                          ? "text-primary"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {link.label}
                      {link.highlight && (
                        <span className="ml-2 text-[10px] bg-primary text-primary-foreground px-1.5 py-0.5 tracking-widest">
                          HOT
                        </span>
                      )}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              {/* Secondary links */}
              <div className="mt-8">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground mb-4">
                  Account
                </p>
                <ul className="space-y-3">
                  {[
                    { label: "My Orders", href: "/account/orders" },
                    { label: "Log In", href: "/account/login" },
                    { label: "Create Account", href: "/account/register" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className="text-xs text-muted-foreground hover:text-foreground tracking-wider transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground mb-4">
                  Help
                </p>
                <ul className="space-y-3">
                  {FOOTER_LINKS.help.slice(0, 4).map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className="text-xs text-muted-foreground hover:text-foreground tracking-wider transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            {/* Bottom */}
            <div className="px-5 py-4 border-t border-border">
              <p className="text-[11px] text-muted-foreground tracking-widest uppercase">
                {BRAND.tagline}
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
