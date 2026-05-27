"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const FADE_UP = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      delay,
    },
  }),
};

export function HeroBanner() {
  /* Subtle parallax on scroll */
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const y = window.scrollY * 0.3;
      ref.current.style.transform = `translateY(${y}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-background">
      {/* Background layers */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {/* Warm vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(232,0,29,0.07)_0%,transparent_70%)]" />
        {/* Top-right red glow */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
        {/* Bottom-left warm glow */}
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full bg-primary/4 blur-[100px]" />
      </div>

      {/* Huge decorative BG text */}
      <div
        ref={ref}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <span className="font-display text-[22vw] leading-none text-white/[0.025] tracking-widest whitespace-nowrap">
          BUTAI
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-4xl">

          {/* Season tag */}
          <motion.p
            variants={FADE_UP}
            initial="hidden"
            animate="visible"
            custom={0}
            className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground mb-8 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-primary inline-block" />
            SS 2026 COLLECTION
          </motion.p>

          {/* Main headline */}
          <div className="overflow-hidden">
            <motion.h1
              variants={FADE_UP}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="font-display leading-[0.88] tracking-wide"
            >
              <span className="block text-[min(18vw,160px)] text-foreground">
                WEAR
              </span>
              <span className="block text-[min(18vw,160px)] text-foreground">
                THE
              </span>
              {/* "STORY" with red fill */}
              <span className="block text-[min(18vw,160px)] text-primary relative">
                STORY
                {/* Underline accent */}
                <motion.span
                  className="absolute bottom-2 left-0 h-[3px] bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.9, duration: 0.6, ease: "easeOut" }}
                />
              </span>
            </motion.h1>
          </div>

          {/* Subtext */}
          <motion.p
            variants={FADE_UP}
            initial="hidden"
            animate="visible"
            custom={0.4}
            className="mt-8 text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed tracking-wide"
          >
            Bold fashion for the unapologetic. Each piece designed with
            intention — raw, expressive, made to be worn.
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={FADE_UP}
            initial="hidden"
            animate="visible"
            custom={0.55}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-xs font-black tracking-[0.2em] uppercase hover:bg-primary/90 transition-all hover:gap-4 glow-red"
            >
              SHOP ALL
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/products?sort=newest"
              className="inline-flex items-center gap-2 border border-foreground/30 text-foreground px-8 py-4 text-xs font-black tracking-[0.2em] uppercase hover:border-foreground hover:bg-white/5 transition-all"
            >
              NEW IN
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={FADE_UP}
            initial="hidden"
            animate="visible"
            custom={0.7}
            className="mt-12 flex items-center gap-6"
          >
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-surface-raised border-2 border-background"
                  style={{ background: `hsl(${i * 30 + 10}, 10%, ${20 + i * 5}%)` }}
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground tracking-wide">
              <span className="text-foreground font-bold">4,200+</span> happy customers
            </p>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <span className="text-[9px] tracking-[0.3em] text-muted-foreground uppercase">
          Scroll
        </span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-primary to-transparent"
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
}
