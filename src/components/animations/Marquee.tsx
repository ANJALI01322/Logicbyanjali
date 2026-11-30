"use client";

import React from "react";

interface MarqueeProps {
  items: { name: string; category?: string }[];
  direction?: "left" | "right";
  speed?: number;
}

export default function Marquee({
  items,
  direction = "left",
  speed = 30,
}: MarqueeProps) {
  return (
    <div className="relative w-full overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className={`flex w-max gap-4 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {/* Repeat 3 times for seamless infinite loop */}
        {[...items, ...items, ...items].map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs font-medium text-slate-300 backdrop-blur-md transition-all duration-300 hover:border-indigo-400/50 hover:bg-white/[0.08] hover:text-white dark:border-white/10 dark:bg-white/[0.03]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span>{item.name}</span>
            {item.category && (
              <span className="text-[10px] text-slate-500">[{item.category}]</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
