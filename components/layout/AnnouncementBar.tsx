"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { ANNOUNCEMENTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  /* Rotate messages every 4 s */
  useEffect(() => {
    const timer = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setIndex((i) => (i + 1) % ANNOUNCEMENTS.length);
        setFading(false);
      }, 300);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="relative bg-primary text-primary-foreground py-2.5 px-12 text-center overflow-hidden">
      <p
        className={cn(
          "text-[11px] font-bold tracking-[0.18em] transition-opacity duration-300",
          fading ? "opacity-0" : "opacity-100"
        )}
      >
        {ANNOUNCEMENTS[index]}
      </p>
      <button
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 transition-opacity"
      >
        <X size={13} />
      </button>
    </div>
  );
}
