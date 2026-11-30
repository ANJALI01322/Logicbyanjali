import { ExternalLink, Code2 } from "lucide-react";

export default function AchievementCard() {
  return (
    <div
      className="
        group relative overflow-hidden rounded-3xl
        border border-slate-200/90 bg-white/80
        p-7 shadow-[0_10px_30px_rgba(15,23,42,0.05)]
        backdrop-blur-xl transition-all duration-300
        hover:-translate-y-1 hover:border-blue-400
        hover:shadow-[0_20px_50px_rgba(59,130,246,0.12)]
        dark:border-white/10 dark:bg-white/5
        dark:shadow-none dark:hover:border-blue-500/40
        dark:hover:bg-white/10
      "
    >
      {/* Ambient Radial Accent */}
      <div
        className="
          pointer-events-none absolute -right-16 -top-16
          h-44 w-44 rounded-full bg-blue-500/10 blur-3xl
          transition-all duration-500 group-hover:bg-blue-500/20
        "
      />

      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div
              className="
                flex h-12 w-12 items-center justify-center
                rounded-2xl border border-blue-400/30
                bg-blue-50 text-base font-bold
                text-blue-600 shadow-2xs dark:bg-blue-500/15
                dark:text-blue-400
              "
            >
              LC
            </div>

            <div>
              <h4 className="text-lg font-bold text-slate-900 transition-colors duration-300 dark:text-white">
                LeetCode
              </h4>
              <p className="text-xs font-medium text-slate-500 dark:text-gray-400">
                Data Structures & Algorithmic Problem Solving
              </p>
            </div>
          </div>

          <a
            href="https://leetcode.com/u/Anjali0313/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-2xs transition-all hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:border-blue-400/40 dark:hover:text-white"
            title="Open LeetCode Profile"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Stats Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3.5">
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-[#050816]/70">
            <p className="text-3xl font-extrabold text-slate-900 transition-colors duration-300 dark:text-white">
              150+
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400">
              Problems Solved
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-[#050816]/70">
            <p className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">
              100+
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400">
              Active Day Streak
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="mt-5 text-sm leading-relaxed text-slate-600 transition-colors duration-300 dark:text-gray-300">
          Regularly practicing dynamic programming, graphs, trees, arrays, and recursion to build deep computational thinking and algorithmic efficiency.
        </p>

        {/* Direct Link */}
        <a
          href="https://leetcode.com/u/Anjali0313/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors duration-200 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          <span>View Verified LeetCode Profile</span>
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </a>
      </div>
    </div>
  );
}
