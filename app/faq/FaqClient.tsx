"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_GROUPS = [
  {
    category: "Orders & Shipping",
    items: [
      {
        q: "How long does shipping take?",
        a: "Standard shipping takes 5–10 business days to the US and EU. Expedited (2–4 days) and Express (1–2 days) options are available at checkout. Free standard shipping on orders over $80.",
      },
      {
        q: "Do you ship internationally?",
        a: "Yes. We ship to 40+ countries across North America, Europe, Australia, and parts of Asia. Shipping rates and times vary by destination — you'll see exact options at checkout.",
      },
      {
        q: "Can I track my order?",
        a: "Absolutely. Once your order ships, you'll receive a tracking number via email. You can also view tracking from your account's Order History page.",
      },
      {
        q: "My order says delivered but I can't find it.",
        a: "Check with neighbors or your building's mail room first. If it's still missing after 48 hours, contact us at hello@butai.com with your order number and we'll open a carrier investigation.",
      },
      {
        q: "Can I change my shipping address after placing an order?",
        a: "Address changes are only possible within 1 hour of ordering, before the order enters fulfillment. Contact us immediately at hello@butai.com — we'll do our best.",
      },
    ],
  },
  {
    category: "Returns & Exchanges",
    items: [
      {
        q: "What is your return policy?",
        a: "We accept returns within 30 days of delivery for unworn, unwashed items with all tags attached. Sale items marked FINAL SALE are not eligible for return.",
      },
      {
        q: "How do I start a return?",
        a: "Email hello@butai.com with your order number and the item(s) you'd like to return. We'll send you a prepaid return label within 24 hours.",
      },
      {
        q: "How long does a refund take?",
        a: "Once we receive and inspect your return (1–3 business days), refunds are issued to your original payment method within 5–10 business days depending on your bank.",
      },
      {
        q: "Can I exchange a size?",
        a: "Yes. Exchanges are subject to availability. The fastest way is to return your item for a refund and place a new order for the correct size — this avoids any delay.",
      },
    ],
  },
  {
    category: "Products & Sizing",
    items: [
      {
        q: "How do I find my size?",
        a: "Each product page has a size guide specific to that item. We recommend measuring your chest, waist, and hip, then comparing to our size chart. When in doubt, size up.",
      },
      {
        q: "Are the colors accurate in photos?",
        a: "We photograph products under calibrated studio lighting to be as accurate as possible. Slight variations may occur based on your monitor's color settings.",
      },
      {
        q: "How should I care for my Butai garment?",
        a: "Care instructions are printed on every garment's inner label. As a general rule: cold wash, delicate cycle, hang dry. Avoid tumble drying structured pieces.",
      },
      {
        q: "Is Butai sustainable?",
        a: "We produce in small runs to minimize overstock. Our packaging is 100% recycled. We're actively working toward certified sustainable fabric sourcing by 2026.",
      },
    ],
  },
  {
    category: "Account & Payment",
    items: [
      {
        q: "What payment methods do you accept?",
        a: "We accept Visa, Mastercard, American Express, and PayPal. Apple Pay and Google Pay are coming soon.",
      },
      {
        q: "Is my payment information secure?",
        a: "Yes. All transactions are processed over SSL encryption. We never store your full card details — payments are handled by our certified payment processors.",
      },
      {
        q: "Do you offer discount codes?",
        a: "Yes. Sign up for our newsletter to receive exclusive codes. We also run seasonal promotions — follow us on social media to stay updated.",
      },
      {
        q: "How do I reset my password?",
        a: 'Go to the login page and click "Forgot password." Enter your email and we\'ll send a reset link within a few minutes. Check your spam folder if it doesn\'t arrive.',
      },
    ],
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span className="text-sm font-semibold leading-snug group-hover:text-primary transition-colors">
          {q}
        </span>
        <span className="flex-shrink-0 mt-0.5 text-muted-foreground group-hover:text-primary transition-colors">
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>
      {open && (
        <p className="pb-5 text-sm text-muted-foreground leading-relaxed -mt-1 pr-8">
          {a}
        </p>
      )}
    </div>
  );
}

export function FaqClient() {
  const [activeCategory, setActiveCategory] = useState(FAQ_GROUPS[0].category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      {/* Header */}
      <div className="mb-14">
        <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary mb-3">
          Help Center
        </p>
        <h1 className="font-display text-6xl lg:text-7xl tracking-wide mb-4">
          FAQ
        </h1>
        <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
          Find quick answers to the most common questions. If you still need
          help,{" "}
          <Link
            href="/contact"
            className="text-primary hover:underline underline-offset-2"
          >
            contact our team
          </Link>
          .
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12">
        {/* ── Category nav (desktop) ── */}
        <aside className="hidden lg:block self-start sticky top-24">
          <p className="text-[10px] font-black tracking-[0.2em] uppercase text-muted-foreground mb-4">
            Categories
          </p>
          <ul className="space-y-1">
            {FAQ_GROUPS.map((g) => (
              <li key={g.category}>
                <button
                  onClick={() => setActiveCategory(g.category)}
                  className={cn(
                    "w-full text-left text-xs leading-relaxed transition-colors py-1",
                    activeCategory === g.category
                      ? "text-primary font-bold"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {g.category}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* ── FAQ content ── */}
        <div className="space-y-14">
          {/* Mobile: tabs */}
          <div className="flex flex-wrap gap-2 lg:hidden">
            {FAQ_GROUPS.map((g) => (
              <button
                key={g.category}
                onClick={() => setActiveCategory(g.category)}
                className={cn(
                  "px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase border transition-colors",
                  activeCategory === g.category
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                )}
              >
                {g.category}
              </button>
            ))}
          </div>

          {FAQ_GROUPS.filter((g) => g.category === activeCategory).map(
            (group) => (
              <div key={group.category}>
                <h2 className="font-display text-2xl tracking-widest mb-2 flex items-center gap-3">
                  <span className="w-6 h-px bg-primary inline-block flex-shrink-0" />
                  {group.category.toUpperCase()}
                </h2>
                <div className="border border-border bg-surface px-6 mt-5">
                  {group.items.map((item) => (
                    <FaqItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            )
          )}

          {/* Still need help */}
          <div className="border border-border bg-surface p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-sm mb-1">
                Didn&apos;t find what you&apos;re looking for?
              </p>
              <p className="text-xs text-muted-foreground">
                Our support team is available Mon–Fri, 9am–6pm CET.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex-shrink-0 bg-primary text-primary-foreground px-6 py-3 text-xs font-black tracking-[0.18em] uppercase hover:bg-primary/90 transition-colors"
            >
              CONTACT US
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
