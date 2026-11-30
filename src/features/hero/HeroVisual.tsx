"use client";

import TiltCard from "@/components/ui/TiltCard";
import Monogram from "@/components/branding/Monogram";
import { Sparkles, Award, ShieldCheck, Terminal, Flame } from "lucide-react";

export default function HeroVisual() {
  return (
    <div className="relative flex justify-center lg:justify-end">

      {/* Ambient Radial Lights */}
      <div className="pointer-events-none absolute -left-12 top-10 h-72 w-72 rounded-full bg-indigo-500/15 blur-[100px] dark:bg-indigo-600/25" />
      <div className="pointer-events-none absolute -right-12 bottom-10 h-72 w-72 rounded-full bg-purple-500/15 blur-[100px] dark:bg-purple-600/20" />

      {/* 3D Tilt Glass Card */}
      <TiltCard
        tiltAmount={10}
        glowColor="rgba(129, 140, 248, 0.2)"
        className="
          w-full max-w-[400px]
          rounded-[36px]
          border border-slate-200/90
          bg-white/85
          p-6
          shadow-[0_25px_70px_rgba(15,23,42,0.08)]
          backdrop-blur-2xl
          dark:border-white/10
          dark:bg-[#0A0E1A]/85
          dark:shadow-[0_30px_90px_rgba(0,0,0,0.6)]
        "
      >
        {/* Top Header Row inside the card */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-white/5">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Verified Profile
            </span>
          </div>
          <span className="rounded-full border border-indigo-400/30 bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
            ENGINEER
          </span>
        </div>

        {/* Profile Image Area */}
        <div
          className="
            relative mt-4 flex h-[380px]
            items-center justify-center
            overflow-hidden rounded-[28px]
            border border-slate-200/80
            bg-gradient-to-b
            from-slate-100/90
            via-white
            to-slate-50
            dark:border-white/10
            dark:from-[#0F162B]
            dark:via-[#0A0E1A]
            dark:to-[#060810]
          "
        >
          {/* Subtle Ambient Behind Ring */}
          <div className="pointer-events-none absolute h-60 w-60 rounded-full bg-gradient-to-tr from-indigo-500/25 to-purple-500/20 blur-2xl" />

          {/* Glowing Avatar Frame */}
          <div
            className="
              relative rounded-full
              bg-gradient-to-tr
              from-indigo-500
              via-purple-500
              to-cyan-400
              p-[3px]
              shadow-[0_0_45px_rgba(99,102,241,0.35)]
              transition-transform duration-500
              hover:scale-105
            "
          >
            <div className="rounded-full bg-white p-2 dark:bg-[#0A0E1A]">
              <div className="overflow-hidden rounded-full border border-slate-200/60 dark:border-white/10">
                <img
                  src="/profile.jpg"
                  alt="Anjali Kumari"
                  className="
                    h-60 w-60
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
              absolute bottom-4 left-4
              inline-flex items-center gap-1.5
              rounded-xl border border-slate-200/90
              bg-white/95 px-3 py-1.5
              text-xs font-semibold text-slate-800
              shadow-md backdrop-blur-md
              dark:border-white/15 dark:bg-[#090D18]/90 dark:text-white
            "
          >
            <Flame className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
            <span>150+ DSA</span>
          </div>

          <div
            className="
              absolute top-4 right-4
              inline-flex items-center gap-1.5
              rounded-xl border border-slate-200/90
              bg-white/95 px-3 py-1.5
              text-xs font-semibold text-slate-800
              shadow-md backdrop-blur-md
              dark:border-white/15 dark:bg-[#090D18]/90 dark:text-white
            "
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span>Full-Stack</span>
          </div>
        </div>

        {/* Bottom Details */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-black tracking-tight text-slate-900 transition-colors duration-300 dark:text-white">
              Anjali Kumari
            </h3>
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
              LogicByAnjali • SWE
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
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
