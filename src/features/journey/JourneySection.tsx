import { journey } from "./journey";
import JourneyItem from "./JourneyItem";
import { Compass } from "lucide-react";

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="relative mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14 lg:py-16 overflow-hidden w-full max-w-full"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-10 top-20 -z-10 h-72 w-72 rounded-full bg-rose-900/15 blur-[130px] dark:bg-rose-900/25" />

      {/* Section Header */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-200 backdrop-blur-md dark:border-amber-500/20 dark:bg-amber-500/5 dark:text-amber-200">
          <Compass className="h-3.5 w-3.5 text-amber-400" />
          <span className="font-mono text-[11px]">Engineering Roadmap</span>
        </div>

        <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 transition-colors duration-300 sm:text-5xl lg:text-6xl dark:text-white">
          From foundations to{" "}
          <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-rose-400 bg-clip-text text-transparent">
            intelligent systems.
          </span>
        </h2>

        <p className="mt-4 text-base leading-relaxed text-slate-600 transition-colors duration-300 sm:text-lg dark:text-gray-300">
          My progressive trajectory from computer science fundamentals to production-grade
          full-stack engineering, distributed systems, and real-world AI applications.
        </p>
      </div>

      {/* Timeline Section */}
      <div className="relative mt-16">
        {/* Timeline Line */}
        <div
          className="
            absolute left-[54px] top-0
            hidden h-full w-px
            bg-gradient-to-b
            from-amber-500/50
            via-amber-400/20
            to-transparent
            dark:from-amber-400/40
            dark:via-amber-500/10
            sm:block
          "
        />

        <div className="space-y-8">
          {journey.map((item) => (
            <JourneyItem
              key={item.number}
              {...item}
            />
          ))}
        </div>
      </div>

      {/* Bottom Statement */}
      <div className="mt-16 border-t border-amber-500/15 pt-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
            Always learning. Always building. Always improving.
          </p>

          <span className="text-sm font-semibold text-amber-600 dark:text-amber-400">
            AI × Full-Stack × Scalable Engineering
          </span>
        </div>
      </div>
    </section>
  );
}
