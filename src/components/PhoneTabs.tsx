"use client";

import { useEffect, useRef } from "react";

/**
 * Chip row shown on phones only: picks which one of several long blocks is on screen,
 * so the reader chooses instead of scrolling past all of them.
 */
export function PhoneTabs({
  label,
  items,
  active,
  onSelect,
  tone = "light",
  className = "",
}: {
  label: string;
  items: string[];
  active: number;
  onSelect: (index: number) => void;
  tone?: "light" | "dark";
  className?: string;
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  // keep the chosen chip in view without moving the page
  useEffect(() => {
    const row = rowRef.current;
    const chip = row?.children[active] as HTMLElement | undefined;
    if (!row || !chip) return;
    row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const idle = tone === "dark" ? "bg-white/10 text-white/85" : "bg-slate-200/70 text-slate-700";
  const on = tone === "dark" ? "bg-white text-ink" : "bg-brand-600 text-white";

  return (
    <div
      ref={rowRef}
      role="group"
      aria-label={label}
      className={`no-scrollbar relative -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:-mx-6 sm:px-6 md:hidden ${className}`}
    >
      {items.map((item, i) => (
        <button
          key={item}
          type="button"
          aria-pressed={i === active}
          onClick={() => onSelect(i)}
          className={`min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-[15px] font-semibold transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-400/50 ${i === active ? on : idle}`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
