"use client";

import { useState } from "react";
import { Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const INFO = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@butai.com",
    sub: "We reply within 24 hours",
  },
  {
    icon: MapPin,
    label: "Studio",
    value: "Berlin, Germany",
    sub: "Not open to public visits",
  },
  {
    icon: Clock,
    label: "Support Hours",
    value: "Mon – Fri, 9am – 6pm CET",
    sub: "Excluding public holidays",
  },
];

const TOPICS = [
  "Order & Shipping",
  "Returns & Exchanges",
  "Product Question",
  "Wholesale Inquiry",
  "Press & Collaboration",
  "Other",
];

export function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      {/* Header */}
      <div className="mb-14">
        <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary mb-3">
          Get In Touch
        </p>
        <h1 className="font-display text-6xl lg:text-7xl tracking-wide mb-4">
          CONTACT US
        </h1>
        <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
          Have a question about your order, a product, or just want to say hello?
          We&apos;re here for it.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-14">
        {/* ── Form ── */}
        <div>
          {submitted ? (
            <div className="flex flex-col items-start gap-4 py-12">
              <CheckCircle size={48} className="text-primary" strokeWidth={1.5} />
              <h2 className="font-display text-3xl tracking-wide">
                MESSAGE SENT
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
                Thanks for reaching out. Our team will get back to you within 24
                business hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 text-xs font-bold tracking-widest uppercase text-primary hover:underline underline-offset-2"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Topic selector */}
              <div>
                <label className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-3">
                  Topic
                </label>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={cn(
                        "px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase border transition-colors",
                        topic === t
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
                  >
                    First Name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    className="w-full bg-surface border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40"
                    placeholder="Jane"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
                  >
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    className="w-full bg-surface border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40"
                    placeholder="Doe"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
                >
                  Email Address <span className="text-primary">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full bg-surface border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40"
                  placeholder="jane@example.com"
                />
              </div>

              {/* Order number (conditional) */}
              {(topic === "Order & Shipping" || topic === "Returns & Exchanges") && (
                <div>
                  <label
                    htmlFor="orderId"
                    className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
                  >
                    Order Number
                  </label>
                  <input
                    id="orderId"
                    name="orderId"
                    type="text"
                    className="w-full bg-surface border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40"
                    placeholder="BTI-XXXXXXXX"
                  />
                </div>
              )}

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
                >
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full bg-surface border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40 resize-none"
                  placeholder="Tell us what's on your mind..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={cn(
                  "flex items-center gap-2 bg-primary text-primary-foreground px-10 py-4",
                  "text-xs font-black tracking-[0.2em] uppercase",
                  "hover:bg-primary/90 transition-colors glow-red-sm",
                  "disabled:opacity-60 disabled:cursor-not-allowed"
                )}
              >
                {loading ? (
                  "SENDING..."
                ) : (
                  <>
                    SEND MESSAGE <Send size={13} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* ── Info sidebar ── */}
        <aside className="space-y-8">
          {INFO.map(({ icon: Icon, label, value, sub }) => (
            <div key={label} className="flex gap-4">
              <div className="w-10 h-10 border border-border flex items-center justify-center flex-shrink-0">
                <Icon size={16} className="text-primary" />
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground mb-0.5">
                  {label}
                </p>
                <p className="text-sm font-semibold">{value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
              </div>
            </div>
          ))}

          {/* Social */}
          <div className="pt-6 border-t border-border">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground mb-4">
              Follow Along
            </p>
            <div className="flex gap-3">
              {["@butai.official", "@butai"].map((handle) => (
                <a
                  key={handle}
                  href="#"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  {handle}
                </a>
              ))}
            </div>
          </div>

          {/* Quick tip card */}
          <div className="border border-primary/20 bg-primary/5 p-5">
            <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-primary mb-2">
              Quick Tip
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              For the fastest response, include your order number (starts with
              BTI-) and a brief description of your issue.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
