import Link from "next/link";
import { CATEGORIES } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

/* Gradient placeholders until real photography is provided */
const CATEGORY_GRADIENTS: Record<string, string> = {
  tops:        "from-[#1a0000] via-[#2d0a0a] to-[#0a0000]",
  bottoms:     "from-[#0a0000] via-[#0d0d0d] to-[#1a0808]",
  dresses:     "from-[#120000] via-[#200000] to-[#0a0000]",
  accessories: "from-[#0a0505] via-[#1a0808] to-[#100000]",
};

const CATEGORY_ACCENT: Record<string, string> = {
  tops:        "E8001D",
  bottoms:     "888888",
  dresses:     "CC0019",
  accessories: "AA4422",
};

export function CategoryGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      {/* Section header */}
      <div className="flex items-end justify-between mb-8 lg:mb-12">
        <div>
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary mb-2">
            Browse
          </p>
          <h2 className="font-display text-4xl lg:text-5xl tracking-wide">
            SHOP BY CATEGORY
          </h2>
        </div>
        <Link
          href="/products"
          className="hidden sm:flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors group"
        >
          View All
          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Grid: 2 cols on mobile, 4 on desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {CATEGORIES.map((cat, i) => (
          <Link
            key={cat.id}
            href={`/products?category=${cat.slug}`}
            className="group relative overflow-hidden aspect-[3/4] block"
            aria-label={`Shop ${cat.name}`}
          >
            {/* Gradient background */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${CATEGORY_GRADIENTS[cat.slug] ?? "from-surface to-background"} transition-transform duration-700 group-hover:scale-105`}
            />

            {/* Decorative shape */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                background: `radial-gradient(circle at ${i % 2 === 0 ? "30% 70%" : "70% 30%"}, #${CATEGORY_ACCENT[cat.slug] ?? "E8001D"}33, transparent 60%)`,
              }}
            />

            {/* Large ghost letter */}
            <span
              className="absolute bottom-0 right-0 font-display text-[8rem] leading-none opacity-[0.06] tracking-tighter select-none pointer-events-none"
              aria-hidden="true"
            >
              {cat.name[0]}
            </span>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/8 transition-colors duration-300" />

            {/* Border on hover */}
            <div className="absolute inset-0 border border-transparent group-hover:border-primary/40 transition-colors duration-300" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-5">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground mb-1">
                {cat.description?.split(".")[0]}
              </p>
              <p className="font-display text-2xl lg:text-3xl tracking-wide text-foreground leading-tight">
                {cat.name.toUpperCase()}
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                Shop Now
                <ArrowRight size={10} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Mobile "view all" */}
      <div className="mt-6 text-center sm:hidden">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
        >
          View All Categories
          <ArrowRight size={13} />
        </Link>
      </div>
    </section>
  );
}
