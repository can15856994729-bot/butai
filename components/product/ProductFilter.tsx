"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";
import { X, SlidersHorizontal } from "lucide-react";
import { CATEGORIES, SIZES, COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ProductFilterProps {
  /** Pass true when rendered inside the mobile drawer */
  compact?: boolean;
  onClose?: () => void;
}

export function ProductFilter({ compact, onClose }: ProductFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  /* Read current filters */
  const activeCategory = searchParams.get("category") ?? "";
  const activeSizes = searchParams.getAll("size");
  const activeSale = searchParams.get("sale") === "true";
  const activeInStock = searchParams.get("inStock") === "true";

  const hasFilters = activeCategory || activeSizes.length || activeSale || activeInStock;

  const set = useCallback(
    (updates: Record<string, string | string[] | null>) => {
      const p = new URLSearchParams(searchParams.toString());
      for (const [key, val] of Object.entries(updates)) {
        if (val === null || val === "") {
          p.delete(key);
        } else if (Array.isArray(val)) {
          p.delete(key);
          val.forEach((v) => p.append(key, v));
        } else {
          p.set(key, val);
        }
      }
      router.push(`${pathname}?${p.toString()}`, { scroll: false });
      onClose?.();
    },
    [searchParams, router, pathname, onClose]
  );

  const clearAll = () => {
    const p = new URLSearchParams();
    const sort = searchParams.get("sort");
    if (sort) p.set("sort", sort);
    router.push(`${pathname}?${p.toString()}`, { scroll: false });
    onClose?.();
  };

  const toggleSize = (size: string) => {
    const next = activeSizes.includes(size)
      ? activeSizes.filter((s) => s !== size)
      : [...activeSizes, size];
    set({ size: next.length ? next : null });
  };

  return (
    <aside className={cn("flex flex-col gap-6", compact && "p-5")}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={14} className="text-muted-foreground" />
          <span className="text-[11px] font-black tracking-[0.2em] uppercase">
            Filters
          </span>
          {hasFilters && (
            <span className="w-4 h-4 bg-primary text-primary-foreground text-[9px] font-black flex items-center justify-center rounded-full">
              !
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasFilters && (
            <button
              onClick={clearAll}
              className="text-[10px] text-muted-foreground hover:text-primary transition-colors tracking-wider underline underline-offset-2"
            >
              Clear all
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* ── Category ── */}
      <div>
        <p className="text-[10px] font-black tracking-[0.2em] uppercase text-muted-foreground mb-3">
          Category
        </p>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => set({ category: null })}
              className={cn(
                "w-full text-left text-xs py-1.5 tracking-wide transition-colors",
                !activeCategory
                  ? "text-foreground font-bold"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              All Products
            </button>
          </li>
          {CATEGORIES.map((cat) => (
            <li key={cat.id}>
              <button
                onClick={() =>
                  set({
                    category:
                      activeCategory === cat.slug ? null : cat.slug,
                  })
                }
                className={cn(
                  "w-full text-left text-xs py-1.5 tracking-wide transition-colors flex items-center justify-between",
                  activeCategory === cat.slug
                    ? "text-primary font-bold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {cat.name}
                {activeCategory === cat.slug && (
                  <X size={10} className="flex-shrink-0" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="h-px bg-border" />

      {/* ── Size ── */}
      <div>
        <p className="text-[10px] font-black tracking-[0.2em] uppercase text-muted-foreground mb-3">
          Size
        </p>
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map((size) => {
            const active = activeSizes.includes(size);
            return (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className={cn(
                  "min-w-[36px] h-8 px-2 text-[11px] font-bold tracking-wider border transition-all",
                  active
                    ? "bg-primary border-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-border" />

      {/* ── Availability ── */}
      <div>
        <p className="text-[10px] font-black tracking-[0.2em] uppercase text-muted-foreground mb-3">
          Availability
        </p>
        <div className="space-y-2">
          {[
            { label: "On Sale", key: "sale", active: activeSale },
            { label: "In Stock", key: "inStock", active: activeInStock },
          ].map(({ label, key, active }) => (
            <label
              key={key}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div
                onClick={() => set({ [key]: active ? null : "true" })}
                className={cn(
                  "w-4 h-4 border flex items-center justify-center flex-shrink-0 transition-colors",
                  active
                    ? "bg-primary border-primary"
                    : "border-border group-hover:border-foreground"
                )}
              >
                {active && (
                  <svg viewBox="0 0 10 8" className="w-2.5 fill-white">
                    <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <span
                onClick={() => set({ [key]: active ? null : "true" })}
                className={cn(
                  "text-xs tracking-wide transition-colors select-none",
                  active ? "text-foreground font-semibold" : "text-muted-foreground"
                )}
              >
                {label}
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
