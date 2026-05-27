"use client";

import { X } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

interface FilterChipProps {
  label: string;
  paramKey: string;
  /** If provided, removes only this value from a multi-value param */
  paramValue?: string;
}

export function FilterChip({ label, paramKey, paramValue }: FilterChipProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const remove = () => {
    const p = new URLSearchParams(searchParams.toString());
    if (paramValue) {
      // Remove only this specific value from a multi-value param
      const values = p.getAll(paramKey).filter((v) => v !== paramValue);
      p.delete(paramKey);
      values.forEach((v) => p.append(paramKey, v));
    } else {
      p.delete(paramKey);
    }
    router.push(`${pathname}?${p.toString()}`, { scroll: false });
  };

  return (
    <button
      onClick={remove}
      className="inline-flex items-center gap-1.5 border border-primary/40 bg-primary/10 text-primary px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase hover:bg-primary/20 transition-colors"
    >
      {label}
      <X size={9} />
    </button>
  );
}
