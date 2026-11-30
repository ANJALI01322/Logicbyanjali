import type { JourneyItem as JourneyItemType } from "./journey";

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
    <article className="group relative grid gap-6 sm:grid-cols-[110px_1fr]">

      {/* Timeline Year */}
      <div className="relative">
        <div className="sticky top-28">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600 dark:text-blue-400">
            {year}
          </span>
          <div className="mt-2.5 hidden h-px w-8 bg-gradient-to-r from-blue-500 to-transparent sm:block" />
        </div>
      </div>

      {/* Card */}
      <div
        className="
          relative overflow-hidden rounded-[26px]
          border border-slate-200/90 bg-white/80
          p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)]
          backdrop-blur-xl transition-all duration-500
          hover:-translate-y-1 hover:border-blue-400
          hover:shadow-[0_20px_50px_rgba(59,130,246,0.12)]
          dark:border-white/10 dark:bg-white/[0.03]
          dark:shadow-none dark:hover:border-blue-400/40
          dark:hover:bg-white/[0.06] dark:hover:shadow-[0_25px_70px_rgba(0,0,0,0.3)]
          sm:p-8
        "
      >
        {/* Glow */}
        <div
          className="
            pointer-events-none absolute -right-20 -top-20
            h-48 w-48 rounded-full bg-blue-500/10 blur-3xl
            transition-all duration-500 group-hover:bg-blue-500/20
          "
        />

        <div className="relative">
          {/* Top Row */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                className="
                  flex h-8 w-8 items-center justify-center
                  rounded-xl border border-blue-400/30
                  bg-blue-50 text-xs font-bold
                  text-blue-600 dark:bg-blue-500/15
                  dark:text-blue-400
                "
              >
                {number}
              </span>

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-gray-400">
                {category}
              </span>
            </div>

            {/* Timeline Dot */}
            <div
              className="
                hidden h-3 w-3 shrink-0 rounded-full
                border border-blue-400/50 bg-blue-500
                shadow-[0_0_12px_rgba(59,130,246,0.6)]
                sm:block
              "
            />
          </div>

          {/* Title */}
          <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
            {title}
          </h3>

          {/* Description */}
          <p className="mt-3 text-sm leading-relaxed text-slate-600 transition-colors duration-300 sm:text-base dark:text-gray-300">
            {description}
          </p>

          {/* Technologies */}
          <div className="mt-6 flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="
                  rounded-lg border border-slate-200/80
                  bg-slate-50 px-3 py-1.5 text-xs font-semibold
                  text-slate-700 transition-all duration-300
                  hover:border-blue-400 hover:text-blue-600
                  dark:border-white/10 dark:bg-[#050816]/70 dark:text-gray-300
                  dark:hover:border-blue-400/40 dark:hover:text-blue-300
                "
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
