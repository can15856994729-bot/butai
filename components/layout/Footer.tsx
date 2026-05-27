import Link from "next/link";
import { BRAND, FOOTER_LINKS } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-border mt-auto">
      {/* ── Main grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-14">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 space-y-5">
            <Link
              href="/"
              className="inline-block font-display text-4xl tracking-widest text-foreground hover:text-primary transition-colors"
            >
              BUTAI
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-[220px]">
              {BRAND.description}
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors text-[11px] font-black tracking-tight"
              >
                IG
              </a>
              <a
                href={BRAND.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors text-[11px] font-black tracking-tight"
              >
                TK
              </a>
              <a
                href={BRAND.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="w-9 h-9 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors text-[11px] font-black tracking-tight"
              >
                PT
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <p className="text-[10px] font-black tracking-[0.2em] uppercase text-foreground mb-5">
              Shop
            </p>
            <ul className="space-y-3">
              {FOOTER_LINKS.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-muted-foreground hover:text-foreground tracking-wide transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <p className="text-[10px] font-black tracking-[0.2em] uppercase text-foreground mb-5">
              Help
            </p>
            <ul className="space-y-3">
              {FOOTER_LINKS.help.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-muted-foreground hover:text-foreground tracking-wide transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-[10px] font-black tracking-[0.2em] uppercase text-foreground mb-5">
              Company
            </p>
            <ul className="space-y-3">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-muted-foreground hover:text-foreground tracking-wide transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Contact */}
            <div className="mt-8">
              <p className="text-[10px] font-black tracking-[0.2em] uppercase text-foreground mb-3">
                Contact
              </p>
              <a
                href={`mailto:${BRAND.supportEmail}`}
                className="text-xs text-muted-foreground hover:text-foreground tracking-wide transition-colors"
              >
                {BRAND.supportEmail}
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-muted-foreground tracking-wider">
            © {year} Butai. All rights reserved.
          </p>

          {/* Payment method badges */}
          <div className="flex items-center gap-2">
            {["VISA", "MC", "AMEX", "PayPal", "APPLE PAY"].map((pm) => (
              <span
                key={pm}
                className="text-[9px] border border-border/60 px-2 py-1 text-muted-foreground tracking-wider font-medium"
              >
                {pm}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
