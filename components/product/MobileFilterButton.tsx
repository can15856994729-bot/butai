"use client";

import { useState, Suspense } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ProductFilter } from "./ProductFilter";

export function MobileFilterButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 border border-border px-4 py-2 text-[11px] font-bold tracking-widest uppercase hover:border-foreground transition-colors"
      >
        <SlidersHorizontal size={13} />
        Filters
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/70 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed inset-x-0 bottom-0 z-50 bg-card rounded-t-lg max-h-[85vh] overflow-y-auto"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 bg-border rounded-full" />
              </div>
              <Suspense fallback={null}>
                <ProductFilter compact onClose={() => setOpen(false)} />
              </Suspense>
              <div className="p-5 pt-0">
                <button
                  onClick={() => setOpen(false)}
                  className="w-full bg-primary text-primary-foreground py-4 text-sm font-black tracking-widest uppercase"
                >
                  APPLY FILTERS
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
