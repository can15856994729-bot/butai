import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface PolicySection {
  id: string;
  heading: string;
  content: string[];
}

interface PolicyLayoutProps {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: PolicySection[];
  relatedLinks?: { label: string; href: string }[];
}

export function PolicyLayout({
  title,
  lastUpdated,
  intro,
  sections,
  relatedLinks,
}: PolicyLayoutProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12 lg:gap-16">

        {/* ── Sidebar ── */}
        <aside className="hidden lg:block self-start sticky top-24">
          <p className="text-[10px] font-black tracking-[0.2em] uppercase text-muted-foreground mb-4">
            On This Page
          </p>
          <ul className="space-y-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-xs text-muted-foreground hover:text-primary transition-colors leading-relaxed"
                >
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>

          {relatedLinks && relatedLinks.length > 0 && (
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-[10px] font-black tracking-[0.2em] uppercase text-muted-foreground mb-4">
                Related
              </p>
              <ul className="space-y-2">
                {relatedLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group"
                    >
                      <ChevronRight
                        size={10}
                        className="group-hover:translate-x-0.5 transition-transform"
                      />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* ── Content ── */}
        <article className="min-w-0">
          {/* Header */}
          <header className="mb-10 pb-8 border-b border-border">
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary mb-3">
              Legal
            </p>
            <h1 className="font-display text-5xl lg:text-6xl tracking-wide mb-4">
              {title.toUpperCase()}
            </h1>
            <p className="text-xs text-muted-foreground tracking-wide">
              Last updated: {lastUpdated}
            </p>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-2xl">
              {intro}
            </p>
          </header>

          {/* Sections */}
          <div className="space-y-12">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="font-display text-2xl lg:text-3xl tracking-wide mb-4 flex items-center gap-3">
                  <span className="w-6 h-px bg-primary inline-block flex-shrink-0" />
                  {section.heading.toUpperCase()}
                </h2>
                <div className="space-y-3 pl-9">
                  {section.content.map((para, i) => (
                    <p key={i} className="text-sm text-muted-foreground leading-[1.9]">
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Footer note */}
          <div className="mt-14 pt-8 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Questions about this policy?{" "}
              <Link href="/contact" className="text-primary hover:underline underline-offset-2">
                Contact our team
              </Link>{" "}
              and we&apos;ll be happy to help.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
