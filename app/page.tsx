import type { Metadata } from "next";
import { HeroBanner } from "@/components/home/HeroBanner";
import { TrustBadges } from "@/components/home/TrustBadges";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { BrandStory } from "@/components/home/BrandStory";

export const metadata: Metadata = {
  title: "Butai — Wear the Story",
  description:
    "Bold fashion for the unapologetic. Shop tops, bottoms, dresses and accessories — SS 2026 collection now live.",
};

export default function HomePage() {
  return (
    <>
      {/* 1 · Hero */}
      <HeroBanner />

      {/* 2 · Trust badges */}
      <TrustBadges />

      {/* 3 · Category grid */}
      <CategoryGrid />

      {/* 4 · Featured products */}
      <FeaturedProducts />

      {/* 5 · Brand story */}
      <BrandStory />
    </>
  );
}
