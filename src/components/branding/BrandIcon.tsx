"use client";

import React from "react";
import Image from "next/image";

interface BrandIconProps {
  size?: number;
  className?: string;
  showBezel?: boolean;
}

export default function BrandIcon({
  size = 46,
  className = "",
  showBezel = true,
}: BrandIconProps) {
  if (!showBezel) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`relative flex shrink-0 items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-95 ${className}`}
      >
        <Image
          src="/brand/logo-icon.png"
          alt="LogicByAnjali Brand Emblem"
          width={size * 2}
          height={size * 2}
          className="h-full w-full object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
          priority
        />
      </div>
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={`group relative flex shrink-0 items-center justify-center transition-all duration-500 hover:scale-105 active:scale-95 ${className}`}
    >
      {/* Warm Champagne & Wine-Red Ambient Radiant Aura */}
      <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-amber-500/25 via-rose-600/20 to-amber-300/25 opacity-40 blur-md transition-all duration-500 group-hover:opacity-100 group-hover:blur-lg" />

      {/* Luxury Obsidian Glass Chassis with Micro-Gold Chamfer */}
      <div className="relative flex h-full w-full items-center justify-center rounded-2xl border border-amber-400/30 bg-gradient-to-b from-[#1E1420] via-[#0E0B12] to-[#060408] shadow-[inset_0_1px_1px_rgba(251,191,36,0.35),0_10px_24px_rgba(0,0,0,0.65)] overflow-hidden">
        
        {/* Subtle Top-Left Glass Reflection */}
        <div className="pointer-events-none absolute -left-2 -top-2 h-10 w-10 rounded-full bg-amber-300/15 blur-sm transition-opacity duration-300 group-hover:opacity-100" />
        
        {/* Inner Gold Inset Accent Ring */}
        <div className="absolute inset-[1.5px] rounded-[14px] border border-amber-400/10 pointer-events-none" />

        {/* Master Logo Artwork (Wine Burgundy & Champagne Gold 'A' with Namaste Mudra) */}
        <div className="relative flex h-[78%] w-[78%] items-center justify-center transition-transform duration-500 group-hover:scale-110">
          <Image
            src="/brand/logo-icon-128.png"
            alt="LogicByAnjali Brand Emblem"
            width={96}
            height={96}
            className="h-full w-full object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
            priority
          />
        </div>
      </div>
    </div>
  );
}
