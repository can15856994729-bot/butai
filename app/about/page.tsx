import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Butai — Our Story",
  description:
    "Butai is a bold fashion label built on contrast, confidence, and cultural edge. Discover the story behind the brand.",
};

const VALUES = [
  {
    num: "01",
    title: "INTENTIONAL DESIGN",
    body: "Every silhouette is considered. We cut without excess, construct without compromise, and finish every garment as if it were the only one.",
  },
  {
    num: "02",
    title: "RADICAL QUALITY",
    body: "We source premium fabrics from mills in Italy, Japan, and Portugal. Quality is not a feature — it is the baseline we refuse to fall below.",
  },
  {
    num: "03",
    title: "CULTURAL EDGE",
    body: "Butai draws from global subcultures — Tokyo streetwear, Parisian minimalism, New York attitude. The result is fashion that belongs nowhere and everywhere.",
  },
  {
    num: "04",
    title: "SLOW FASHION",
    body: "We produce in small, deliberate runs. No endless cycles, no landfill excess. When a piece sells out, it is gone — and the next chapter begins.",
  },
];

const TEAM = [
  {
    name: "Mia Reyes",
    role: "Creative Director",
    bio: "Trained at Central Saint Martins. Shaped by Tokyo, built for the world.",
  },
  {
    name: "Kai Lorenz",
    role: "Head of Product",
    bio: "Former fabric buyer for European luxury houses. Obsessive about material integrity.",
  },
  {
    name: "Sasha Vance",
    role: "Brand & Community",
    bio: "Cultural strategist who believes fashion is always political.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden bg-[#0A0000]">
        {/* Background large text */}
        <p
          aria-hidden
          className="absolute inset-0 flex items-center justify-center font-display text-[22vw] text-white/[0.03] tracking-widest select-none pointer-events-none leading-none"
        >
          BUTAI
        </p>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-32">
          <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary mb-4">
            Our Story
          </p>
          <h1 className="font-display text-6xl sm:text-7xl lg:text-9xl tracking-wide leading-none mb-8">
            DRESSED
            <br />
            FOR THE
            <br />
            <span className="text-primary">STAGE.</span>
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground leading-relaxed">
            Butai — Japanese for "stage" — was born from a single belief: your
            clothes should feel like a performance. Every look, an entrance.
            Every outfit, a statement.
          </p>
        </div>
      </section>

      {/* ── Origin ── */}
      <section className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary mb-4">
                Founded 2021
              </p>
              <h2 className="font-display text-5xl tracking-wide mb-6">
                WHY BUTAI
              </h2>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed max-w-lg">
                <p>
                  Butai was founded in 2021 in Berlin by a small team of
                  designers, fabric obsessives, and cultural misfits who were
                  tired of fashion that played it safe.
                </p>
                <p>
                  We saw a gap: between the throwaway world of fast fashion and
                  the untouchable price points of legacy luxury. We built Butai
                  to live in that gap — premium construction, purposeful
                  silhouettes, priced for people who actually wear clothes.
                </p>
                <p>
                  Today we ship globally and operate as a fully direct-to-consumer
                  brand. No middlemen. No department store markups. Just the
                  relationship between maker and wearer.
                </p>
              </div>
            </div>

            {/* Visual block */}
            <div className="relative aspect-[4/5] bg-surface border border-border overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-[8rem] text-primary/10 tracking-widest">
                  B
                </span>
              </div>
              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-20 border-t border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary mb-3">
              What We Stand For
            </p>
            <h2 className="font-display text-5xl tracking-wide">OUR VALUES</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {VALUES.map((v) => (
              <div key={v.num} className="bg-surface p-8 space-y-4">
                <p className="font-display text-4xl text-primary/30 tracking-widest">
                  {v.num}
                </p>
                <h3 className="font-display text-lg tracking-widest">
                  {v.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary mb-3">
              The People
            </p>
            <h2 className="font-display text-5xl tracking-wide">
              BEHIND THE BRAND
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {TEAM.map((member) => (
              <div key={member.name} className="group">
                {/* Avatar placeholder */}
                <div className="aspect-[3/4] bg-surface border border-border mb-5 overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-6xl text-border tracking-widest">
                      {member.name[0]}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <p className="font-semibold text-sm tracking-wide">
                  {member.name}
                </p>
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary mb-2">
                  {member.role}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 border-t border-border bg-primary/5">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-5xl tracking-wide mb-5">
            JOIN THE STORY
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-lg mx-auto">
            Browse our latest collection — deliberately designed, intentionally
            made, and waiting for you to wear it.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-10 py-4 text-xs font-black tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors glow-red"
          >
            SHOP THE COLLECTION <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
