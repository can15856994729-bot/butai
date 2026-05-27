import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/lib/constants";

export function BrandStory() {
  return (
    <section className="py-16 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Left: image block ── */}
          <div className="relative order-2 lg:order-1">
            {/* Main image placeholder */}
            <div className="relative aspect-[4/5] bg-surface overflow-hidden">
              {/* Gradient art — replace with real photography */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a0000] via-[#0f0000] to-background" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <p className="font-display text-[6rem] leading-none tracking-widest text-primary/10">
                    B
                  </p>
                  <div className="w-px h-16 bg-gradient-to-b from-primary/30 to-transparent mx-auto" />
                </div>
              </div>

              {/* "Add photography here" overlay hint */}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-background/60 to-transparent">
                <p className="text-[10px] text-muted-foreground tracking-wider text-center">
                  [ Campaign Photography — Coming Soon ]
                </p>
              </div>

              {/* Red accent corner */}
              <div className="absolute top-0 left-0 w-12 h-1 bg-primary" />
              <div className="absolute top-0 left-0 w-1 h-12 bg-primary" />
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-5 -right-4 lg:right-auto lg:-left-8 bg-primary text-primary-foreground p-5 w-40">
              <p className="font-display text-5xl leading-none tracking-wide">
                SS
              </p>
              <p className="font-display text-5xl leading-none tracking-wide">
                26
              </p>
              <p className="text-[10px] tracking-widest uppercase mt-2 text-primary-foreground/80">
                New Collection
              </p>
            </div>
          </div>

          {/* ── Right: text ── */}
          <div className="order-1 lg:order-2 space-y-6">
            <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary flex items-center gap-3">
              <span className="w-8 h-px bg-primary inline-block" />
              Our Story
            </p>

            <h2 className="font-display text-5xl lg:text-6xl xl:text-7xl tracking-wide leading-[0.9]">
              FASHION
              <br />
              WITH
              <br />
              <span className="text-primary">PURPOSE</span>
            </h2>

            <p className="text-sm text-muted-foreground leading-[1.9] max-w-md">
              {BRAND.description}
            </p>

            <p className="text-sm text-muted-foreground leading-[1.9] max-w-md">
              Every Butai piece starts with a question:{" "}
              <em className="text-foreground not-italic font-medium">
                what does it feel like to wear your story?
              </em>{" "}
              The answer is in the cut, the fabric, the silence before someone
              notices you across the room.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 py-4 border-t border-border">
              {[
                { value: "2021", label: "Founded" },
                { value: "40+", label: "Countries" },
                { value: "4.8★", label: "Avg Rating" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl lg:text-3xl tracking-wide text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-[10px] text-muted-foreground tracking-widest uppercase mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-foreground hover:text-primary transition-colors group"
            >
              About Butai
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
