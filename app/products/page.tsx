import { Suspense } from "react";
import type { Metadata } from "next";
import { filterProducts } from "@/lib/mock-data";
import { CATEGORIES } from "@/lib/constants";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductFilter } from "@/components/product/ProductFilter";
import { ProductSort } from "@/components/product/ProductSort";
import type { ProductFilters, SortOption } from "@/types";

/* ── Metadata ── */
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const cat = CATEGORIES.find((c) => c.slug === sp.category);
  const title = cat ? `${cat.name} — Butai` : "Shop All — Butai";
  return {
    title,
    description: cat
      ? cat.description
      : "Shop the full Butai collection — tops, bottoms, dresses & accessories.",
  };
}

/* ── Page ── */
export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[]>>;
}) {
  const sp = await searchParams;

  /* Build filters from URL params */
  const filters: ProductFilters = {
    category: typeof sp.category === "string" ? sp.category : undefined,
    q: typeof sp.q === "string" ? sp.q : undefined,
    sort: (typeof sp.sort === "string" ? sp.sort : "newest") as SortOption,
    sizes: Array.isArray(sp.size)
      ? sp.size
      : sp.size
      ? [sp.size as string]
      : undefined,
    onSale: sp.sale === "true",
    inStock: sp.inStock === "true",
  };

  const products = filterProducts(filters);
  const activeCategory = CATEGORIES.find((c) => c.slug === filters.category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">

      {/* ── Page title ── */}
      <div className="mb-8">
        <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary mb-1">
          {activeCategory ? "Category" : "Collection"}
        </p>
        <h1 className="font-display text-5xl lg:text-6xl tracking-wide">
          {activeCategory ? activeCategory.name.toUpperCase() : "SHOP ALL"}
        </h1>
        {activeCategory?.description && (
          <p className="mt-2 text-sm text-muted-foreground max-w-lg">
            {activeCategory.description}
          </p>
        )}
      </div>

      <div className="flex gap-10 lg:gap-14">

        {/* ── Desktop filter sidebar ── */}
        <div className="hidden lg:block w-52 flex-shrink-0 sticky top-24 self-start">
          <Suspense fallback={<FilterSkeleton />}>
            <ProductFilter />
          </Suspense>
        </div>

        {/* ── Main content ── */}
        <div className="flex-1 min-w-0">

          {/* Mobile filters + sort bar */}
          <div className="flex items-center gap-3 mb-6 lg:hidden">
            <MobileFilterButton />
            <div className="flex-1">
              <Suspense fallback={null}>
                <ProductSort total={products.length} />
              </Suspense>
            </div>
          </div>

          {/* Desktop sort bar */}
          <div className="hidden lg:block mb-6">
            <Suspense fallback={null}>
              <ProductSort total={products.length} />
            </Suspense>
          </div>

          {/* Active filter chips */}
          {(filters.category || filters.sizes?.length || filters.onSale) && (
            <div className="flex flex-wrap gap-2 mb-6">
              {filters.category && (
                <FilterChip label={activeCategory?.name ?? filters.category} paramKey="category" />
              )}
              {filters.sizes?.map((s) => (
                <FilterChip key={s} label={`Size: ${s}`} paramKey="size" paramValue={s} />
              ))}
              {filters.onSale && (
                <FilterChip label="On Sale" paramKey="sale" />
              )}
            </div>
          )}

          {/* Product grid */}
          {products.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} priority={i < 4} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Sub-components ── */

function FilterSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="h-4 bg-surface-raised rounded w-3/4" />
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="py-24 text-center">
      <p className="font-display text-4xl tracking-widest text-muted-foreground/30 mb-4">
        NO RESULTS
      </p>
      <p className="text-sm text-muted-foreground">
        Try adjusting your filters or{" "}
        <a href="/products" className="text-primary hover:underline underline-offset-2">
          browse all products
        </a>
        .
      </p>
    </div>
  );
}

/* ── FilterChip (client) ── */
import { FilterChip } from "@/components/product/FilterChip";
import { MobileFilterButton } from "@/components/product/MobileFilterButton";
