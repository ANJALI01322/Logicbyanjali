"use client";

import { ExternalLink, Trophy, Flame, CheckCircle } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";

export default function AchievementCard() {
  return (
    <TiltCard
      tiltAmount={8}
      glowColor="rgba(217, 119, 6, 0.2)"
      className="
        group relative overflow-hidden rounded-[30px]
        border border-amber-500/20 bg-white/85
        p-7 shadow-[0_12px_40px_rgba(24,17,20,0.05)]
        backdrop-blur-2xl transition-all duration-300
        hover:border-amber-400 hover:shadow-[0_20px_50px_rgba(217,119,6,0.15)]
        dark:border-amber-500/20 dark:bg-[#120B10]/85
        dark:shadow-none dark:hover:border-amber-400/40
        dark:hover:bg-[#180E15]
      "
    >
      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div
              className="
                flex h-12 w-12 items-center justify-center
                rounded-2xl border border-amber-400/40
                bg-amber-50 text-base font-black
                text-amber-600 shadow-2xs dark:bg-amber-500/15
                dark:text-amber-300
              "
            >
              LC
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-lg font-black tracking-tight text-slate-900 transition-colors duration-300 dark:text-white">
                  LeetCode Verified
                </h4>
                <Trophy className="h-4 w-4 text-amber-500" />
              </div>
              <p className="font-mono text-xs text-amber-200/60 dark:text-amber-200/60">
                Data Structures & Algorithms Mastery
              </p>
            </div>
          </div>

          <a
            href="https://leetcode.com/u/Anjali0313/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/20 bg-white text-slate-600 shadow-2xs transition-all hover:border-amber-400 hover:text-amber-600 dark:border-amber-500/20 dark:bg-white/5 dark:text-slate-300 dark:hover:border-amber-400/40 dark:hover:text-white"
            title="Open LeetCode Profile"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Stats Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3.5">
          <div className="rounded-2xl border border-amber-500/15 bg-slate-50/90 p-4 dark:border-amber-500/15 dark:bg-black/50">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-200/60 dark:text-amber-200/60">
                Solved
              </span>
              <CheckCircle className="h-3.5 w-3.5 text-amber-400" />
            </div>
            <p className="mt-1 text-3xl font-black text-slate-900 dark:text-white">
              150+
            </p>
            <span className="font-mono text-[10px] text-slate-400">Problems Completed</span>
          </div>

          <div className="rounded-2xl border border-amber-500/15 bg-slate-50/90 p-4 dark:border-amber-500/15 dark:bg-black/50">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-200/60 dark:text-amber-200/60">
                Consistency
              </span>
              <Flame className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
            </div>
            <p className="mt-1 text-3xl font-black text-amber-600 dark:text-amber-400">
              100+
            </p>
            <span className="font-mono text-[10px] text-slate-400">Day Active Streak</span>
          </div>
        </div>

        {/* Description */}
        <p className="mt-5 text-sm leading-relaxed text-slate-600 transition-colors duration-300 dark:text-slate-300">
          Actively practicing recursion, trees, graph theory, dynamic programming, and binary search to ensure robust computational thinking.
        </p>

        {/* Direct Link */}
        <a
          href="https://leetcode.com/u/Anjali0313/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-600 transition-colors duration-200 hover:text-amber-700 dark:text-amber-300 dark:hover:text-amber-200"
        >
          <span>View Verified LeetCode Profile (@Anjali0313)</span>
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </a>
      </div>
    </TiltCard>
  );
}
