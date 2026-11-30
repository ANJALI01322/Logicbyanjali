"use client";

import React from "react";

interface MarqueeProps {
  items: { name: string; category?: string; icon?: string }[];
  direction?: "left" | "right";
  speed?: number;
}

export default function Marquee({
  items,
  direction = "left",
  speed = 32,
}: MarqueeProps) {
  // 2 sets of items so moving from 0% to -50% is mathematically seamless
  const duplicatedItems = [...items, ...items];

  return (
    <div className="relative w-full max-w-full min-w-0 overflow-hidden py-1 sm:py-1.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`flex w-max gap-3 sm:gap-4 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
        style={{
          animationDuration: `${speed}s`,
          // @ts-expect-error CSS variable custom prop
          "--marquee-duration": `${speed}s`,
        }}
      >
        {duplicatedItems.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className="flex items-center gap-2 rounded-full border border-amber-500/15 bg-white/75 dark:bg-white/[0.04] px-3 sm:px-4 py-1.5 sm:py-2 font-mono text-[11px] sm:text-xs font-medium text-slate-700 dark:text-slate-300 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-amber-400/60 hover:bg-white hover:text-slate-900 dark:hover:text-white dark:hover:bg-white/10 shadow-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
            <span className="font-semibold">{item.name}</span>
            {item.category && (
              <span className="rounded-md bg-amber-500/10 px-1.5 py-0.5 text-[9.5px] font-bold text-amber-800 dark:text-amber-300/90">
                {item.category}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
