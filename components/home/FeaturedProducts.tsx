import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/lib/mock-data";
import { ProductCard } from "@/components/product/ProductCard";

export function FeaturedProducts() {
  const products = getFeaturedProducts();

  return (
    <section className="bg-surface py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-end justify-between mb-10 lg:mb-14">
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary mb-2">
              Handpicked
            </p>
            <h2 className="font-display text-4xl lg:text-5xl tracking-wide">
              FEATURED PIECES
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden sm:flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors group"
          >
            Shop All
            <ArrowRight
              size={13}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
          {products.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={i < 2}
            />
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 border border-foreground/30 px-8 py-3.5 text-xs font-black tracking-[0.2em] uppercase hover:border-foreground transition-colors"
          >
            SHOP ALL
            <ArrowRight size={13} />
          </Link>
        </div>

      </div>
    </section>
  );
}
