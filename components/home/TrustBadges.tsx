import { TRUST_BADGES } from "@/lib/constants";

export function TrustBadges() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-border">
          {TRUST_BADGES.map((badge) => (
            <li
              key={badge.title}
              className="flex items-center gap-3 px-6 py-5 lg:py-6"
            >
              <span className="text-2xl flex-shrink-0" aria-hidden="true">
                {badge.icon}
              </span>
              <div>
                <p className="text-[11px] font-black tracking-[0.12em] uppercase text-foreground">
                  {badge.title}
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5 tracking-wide">
                  {badge.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
