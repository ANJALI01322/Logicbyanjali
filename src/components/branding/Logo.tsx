"use client";

import BrandIcon from "./BrandIcon";

interface LogoProps {
  showTagline?: boolean;
  size?: number;
  className?: string;
}

export default function Logo({
  showTagline = true,
  size = 44,
  className = "",
}: LogoProps) {
  return (
    <div className={`group flex items-center gap-2.5 sm:gap-3.5 select-none ${className}`}>
      {/* Authentic Luxury Brand Emblem */}
      <BrandIcon size={size} />

      {/* World-Class Typographic Identity */}
      <div className="flex flex-col justify-center">
        {/* Primary Logotype */}
        <div className="flex items-baseline tracking-tight leading-none">
          {/* LOGIC */}
          <span className="font-sans text-[17px] sm:text-[20px] font-black tracking-[-0.02em] text-slate-900 dark:text-white transition-colors duration-300 group-hover:text-amber-800 dark:group-hover:text-amber-100">
            Logic
          </span>

          {/* by (Champagne Gold Accent Bridge) */}
          <span className="mx-0.5 font-serif text-[14px] sm:text-[15.5px] italic font-semibold text-amber-600 dark:text-amber-400 transition-colors duration-300 group-hover:text-amber-700 dark:group-hover:text-amber-300">
            by
          </span>

          {/* ANJALI */}
          <span className="font-sans text-[17px] sm:text-[20px] font-black tracking-[-0.02em] text-slate-900 dark:text-white transition-colors duration-300 group-hover:text-amber-800 dark:group-hover:text-amber-200">
            Anjali
          </span>

          {/* Gold Pulse Signal */}
          <span className="ml-1.5 sm:ml-2 relative flex h-2 w-2 items-center justify-center">
            <span className="absolute inline-flex h-full w-full rounded-full bg-amber-400/50 opacity-75 animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
          </span>
        </div>

        {/* Global Engineering Creed: "Software with Purpose" */}
        {showTagline && (
          <div className="mt-1 flex items-center gap-1.5">
            <span className="font-mono text-[8px] sm:text-[9.5px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-slate-500 dark:text-amber-100/60 transition-colors duration-300 group-hover:text-amber-800 dark:group-hover:text-amber-200">
              Software with Purpose
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
