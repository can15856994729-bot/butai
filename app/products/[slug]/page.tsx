import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  getProductBySlug,
  getRelatedProducts,
  MOCK_PRODUCTS,
} from "@/lib/mock-data";
import { ProductImages } from "@/components/product/ProductImages";
import { ProductInfo } from "@/components/product/ProductInfo";
import { ProductReviews } from "@/components/product/ProductReviews";
import { ProductCard } from "@/components/product/ProductCard";

/* ── Static params for SSG ── */
export async function generateStaticParams() {
  return MOCK_PRODUCTS.map((p) => ({ slug: p.slug }));
}

/* ── Metadata ── */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} — Butai`,
      description: product.description,
      images: product.images[0]
        ? [{ url: product.images[0].url, alt: product.images[0].alt }]
        : [],
    },
  };
}

/* ── Page ── */
export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">

        {/* ── Breadcrumb ── */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] text-muted-foreground tracking-wide mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight size={11} />
          <Link href="/products" className="hover:text-foreground transition-colors">
            Shop All
          </Link>
          <ChevronRight size={11} />
          <Link
            href={`/products?category=${product.category}`}
            className="hover:text-foreground transition-colors capitalize"
          >
            {product.category}
          </Link>
          <ChevronRight size={11} />
          <span className="text-foreground font-medium">{product.name}</span>
        </nav>

        {/* ── Product layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Images */}
          <div className="lg:sticky lg:top-24 self-start">
            <ProductImages images={product.images} productName={product.name} />
          </div>

          {/* Info */}
          <ProductInfo product={product} />
        </div>
      </div>

      {/* ── Reviews ── */}
      <ProductReviews
        productId={product.id}
        rating={product.rating}
        reviewCount={product.reviewCount}
      />

      {/* ── Related products ── */}
      {related.length > 0 && (
        <section className="py-14 border-t border-border bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary mb-1">
                You may also like
              </p>
              <h2 className="font-display text-4xl tracking-wide">
                COMPLETE THE LOOK
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
