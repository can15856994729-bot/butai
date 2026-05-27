import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      {/* Big 404 */}
      <p
        aria-hidden
        className="font-display text-[20vw] sm:text-[16vw] leading-none text-white/[0.04] select-none mb-0"
      >
        404
      </p>

      <div className="-mt-8 relative z-10">
        <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary mb-3">
          Page Not Found
        </p>
        <h1 className="font-display text-5xl sm:text-6xl tracking-wide mb-5">
          LOST THE PLOT?
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto mb-8">
          The page you&apos;re looking for doesn&apos;t exist — it may have
          moved, been removed, or the link might be wrong.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-xs font-black tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors glow-red-sm"
          >
            GO HOME <ArrowRight size={13} />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 border border-border text-muted-foreground px-8 py-4 text-xs font-bold tracking-[0.15em] uppercase hover:border-foreground hover:text-foreground transition-colors"
          >
            SHOP ALL
          </Link>
        </div>
      </div>
    </div>
  );
}
