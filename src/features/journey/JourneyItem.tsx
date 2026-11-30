"use client";

import type { JourneyItem as JourneyItemType } from "./journey";
import TiltCard from "@/components/ui/TiltCard";

interface JourneyItemProps extends JourneyItemType {}

export default function JourneyItem({
  year,
  number,
  title,
  description,
  category,
  technologies,
}: JourneyItemProps) {
  return (
    <article className="group relative grid gap-6 sm:grid-cols-[120px_1fr]">

      {/* Timeline Year Marker */}
      <div className="relative">
        <div className="sticky top-28">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-amber-500 dark:text-amber-400">
            {year}
          </span>
          <div className="mt-2.5 hidden h-px w-10 bg-gradient-to-r from-amber-500 to-transparent sm:block" />
        </div>
      </div>

      {/* Tilt Card */}
      <TiltCard
        tiltAmount={6}
        glowColor="rgba(217, 119, 6, 0.15)"
        className="
          relative overflow-hidden rounded-[24px] sm:rounded-[28px]
          border border-amber-500/20 bg-white/90
          p-5 sm:p-8 shadow-sm
          backdrop-blur-xl transition-all duration-500
          hover:border-amber-400 hover:shadow-[0_15px_40px_rgba(217,119,6,0.12)]
          dark:border-amber-500/15 dark:bg-[#120B10]/80
          dark:shadow-none dark:hover:border-amber-400/40
          dark:hover:bg-[#180E15] dark:hover:shadow-[0_25px_70px_rgba(0,0,0,0.6)]
        "
      >
        <div className="relative">
          {/* Top Row */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                className="
                  flex h-8 w-8 items-center justify-center
                  rounded-xl border border-amber-400/30
                  bg-amber-500/10 font-mono text-xs font-bold
                  text-amber-700 dark:text-amber-300
                "
              >
                {number}
              </span>

              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-amber-200/60">
                {category}
              </span>
            </div>

            {/* Glowing Node Dot */}
            <div
              className="
                hidden h-3 w-3 shrink-0 rounded-full
                border border-amber-400/50 bg-amber-400
                shadow-[0_0_12px_rgba(251,191,36,0.8)]
                sm:block
              "
            />
          </div>

          {/* Title */}
          <h3 className="mt-4 sm:mt-5 text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white transition-colors duration-300 group-hover:text-[#781834] dark:group-hover:text-amber-200">
            {title}
          </h3>

          {/* Description */}
          <p className="mt-2.5 sm:mt-3 text-sm leading-relaxed text-slate-600 transition-colors duration-300 sm:text-base dark:text-slate-300">
            {description}
          </p>

          {/* Technologies */}
          <div className="mt-5 sm:mt-6 flex flex-wrap gap-1.5 sm:gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="
                  rounded-lg border border-amber-500/15
                  bg-slate-100/80 px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono text-xs font-semibold
                  text-slate-700 transition-all duration-300
                  hover:border-amber-400 hover:text-amber-800
                  dark:border-amber-500/15 dark:bg-white/[0.04] dark:text-slate-300
                  dark:hover:border-amber-400/40 dark:hover:text-amber-200
                "
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </TiltCard>
    </article>
  );
}
