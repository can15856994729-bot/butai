"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";
import { SORT_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ProductSortProps {
  total: number;
}

export function ProductSort({ total }: ProductSortProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const current = searchParams.get("sort") ?? "newest";

  const handleSort = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === "newest") params.delete("sort");
      else params.set("sort", value);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, router, pathname]
  );

  return (
    <div className="flex items-center justify-between gap-4">
      <p className="text-xs text-muted-foreground tracking-wide">
        <span className="text-foreground font-semibold">{total}</span>{" "}
        {total === 1 ? "product" : "products"}
      </p>

      <div className="flex items-center gap-2">
        <label
          htmlFor="sort-select"
          className="text-xs text-muted-foreground tracking-wider hidden sm:block"
        >
          Sort:
        </label>
        <select
          id="sort-select"
          value={current}
          onChange={(e) => handleSort(e.target.value)}
          className={cn(
            "bg-surface border border-border text-foreground",
            "text-xs font-medium tracking-wide py-2 pl-3 pr-8",
            "focus:outline-none focus:border-primary",
            "cursor-pointer appearance-none",
            "bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")] bg-no-repeat bg-[right_0.5rem_center]"
          )}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
