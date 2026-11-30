"use client";

import TiltCard from "@/components/ui/TiltCard";
import Monogram from "@/components/branding/Monogram";
import { Sparkles, Award, ShieldCheck, Terminal, Flame } from "lucide-react";

export default function HeroVisual() {
  return (
    <div className="relative flex justify-center lg:justify-end">

      {/* Ambient Radial Lights in Brand Tones (Wine & Amber Gold) */}
      <div className="pointer-events-none absolute -left-12 top-10 h-72 w-72 rounded-full bg-rose-900/20 blur-[100px] dark:bg-rose-900/30" />
      <div className="pointer-events-none absolute -right-12 bottom-10 h-72 w-72 rounded-full bg-amber-600/15 blur-[100px] dark:bg-amber-600/20" />

      {/* 3D Tilt Glass Card with Wine & Gold Accents */}
      <TiltCard
        tiltAmount={10}
        glowColor="rgba(217, 119, 6, 0.25)"
        className="
          w-full max-w-[400px]
          rounded-[32px] sm:rounded-[36px]
          border border-amber-500/20
          bg-white/90
          p-4 sm:p-6
          shadow-[0_25px_70px_rgba(24,17,20,0.08)]
          backdrop-blur-2xl
          dark:border-amber-500/20
          dark:bg-[#120B10]/85
          dark:shadow-[0_30px_90px_rgba(0,0,0,0.7)]
        "
      >
        {/* Top Header Row inside the card */}
        <div className="flex items-center justify-between border-b border-amber-500/10 pb-3 sm:pb-4 dark:border-amber-500/10">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-slate-600 dark:text-amber-200/70">
              Verified Profile
            </span>
          </div>
          <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-700 dark:text-amber-300">
            ENGINEER
          </span>
        </div>

        {/* Profile Image Area */}
        <div
          className="
            relative mt-3 sm:mt-4 flex h-[290px] sm:h-[380px]
            items-center justify-center
            overflow-hidden rounded-[24px] sm:rounded-[28px]
            border border-amber-500/20
            bg-gradient-to-b
            from-slate-100/90
            via-white
            to-slate-50
            dark:border-amber-500/15
            dark:from-[#1D111A]
            dark:via-[#130B12]
            dark:to-[#0A0609]
          "
        >
          {/* Subtle Ambient Behind Ring */}
          <div className="pointer-events-none absolute h-60 w-60 rounded-full bg-gradient-to-tr from-rose-900/30 to-amber-600/20 blur-2xl" />

          {/* Glowing Avatar Frame with Wine Burgundy & Champagne Gold */}
          <div
            className="
              relative rounded-full
              bg-gradient-to-tr
              from-[#781834]
              via-[#D4AF37]
              to-[#9E1B3E]
              p-[3px]
              shadow-[0_0_45px_rgba(212,175,55,0.35)]
              transition-transform duration-500
              hover:scale-105
            "
          >
            <div className="rounded-full bg-white p-1.5 sm:p-2 dark:bg-[#120B10]">
              <div className="overflow-hidden rounded-full border border-amber-500/20">
                <img
                  src="/profile.jpg"
                  alt="Anjali Kumari"
                  className="
                    h-48 w-48
                    object-cover object-center
                    transition-transform duration-700
                    hover:scale-110
                    sm:h-64 sm:w-64
                  "
                />
              </div>
            </div>
          </div>

          {/* Floating Achievement Chips */}
          <div
            className="
              absolute bottom-3 left-3 sm:bottom-4 sm:left-4
              inline-flex items-center gap-1.5
              rounded-xl border border-amber-500/20
              bg-white/95 px-2.5 py-1 sm:px-3 sm:py-1.5
              text-[11px] sm:text-xs font-semibold text-slate-800
              shadow-md backdrop-blur-md
              dark:border-amber-500/20 dark:bg-[#160E15]/90 dark:text-amber-100
            "
          >
            <Flame className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-500 fill-amber-500" />
            <span>150+ DSA</span>
          </div>

          <div
            className="
              absolute top-3 right-3 sm:top-4 sm:right-4
              inline-flex items-center gap-1.5
              rounded-xl border border-amber-500/20
              bg-white/95 px-2.5 py-1 sm:px-3 sm:py-1.5
              text-[11px] sm:text-xs font-semibold text-slate-800
              shadow-md backdrop-blur-md
              dark:border-amber-500/20 dark:bg-[#160E15]/90 dark:text-amber-100
            "
          >
            <ShieldCheck className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-500 dark:text-amber-400" />
            <span>Full-Stack</span>
          </div>
        </div>

        {/* Bottom Details */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-black tracking-tight text-slate-900 transition-colors duration-300 dark:text-white">
              Anjali Kumari
            </h3>
            <p className="font-mono text-xs text-amber-600/80 dark:text-amber-300/80">
              LogicByAnjali • SWE
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-300">
                Next.js 16 • AI • Distributed Systems
              </span>
            </div>
          </div>

          <div className="shrink-0 transition-transform duration-300 hover:rotate-6 hover:scale-105">
            <Monogram size={54} />
          </div>
        </div>
      </TiltCard>

    </div>
  );
}
