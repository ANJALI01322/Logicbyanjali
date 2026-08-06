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

          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
            {year}
          </span>

          <div className="mt-3 hidden h-px w-8 bg-gradient-to-r from-blue-400 to-transparent sm:block" />

        </div>
      </div>

      {/* Main Card */}
      <div
        className="
          relative overflow-hidden
          rounded-3xl
          border border-white/10
          bg-white/[0.025]
          p-6 sm:p-8
          transition-all duration-500
          hover:-translate-y-1
          hover:border-blue-400/30
          hover:bg-white/[0.045]
          hover:shadow-[0_25px_70px_rgba(0,0,0,0.25)]
        "
      >

        {/* Background Glow */}
        <div
          className="
            pointer-events-none
            absolute -right-24 -top-24
            h-56 w-56
            rounded-full
            bg-blue-500/10
            blur-[90px]
            transition-all duration-500
            group-hover:bg-blue-500/20
          "
        />

        <div className="relative">

          {/* Top Row */}
          <div className="flex items-start justify-between gap-5">

            {/* Category */}
            <div className="flex items-center gap-3">

              <span
                className="
                  flex h-8 w-8
                  items-center justify-center
                  rounded-lg
                  border border-blue-400/20
                  bg-blue-500/10
                  text-xs font-semibold
                  text-blue-400
                "
              >
                {number}
              </span>

              <span className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">
                {category}
              </span>

            </div>

            {/* Timeline Dot */}
            <div
              className="
                hidden h-3 w-3
                shrink-0 rounded-full
                border border-blue-300/50
                bg-blue-400/20
                shadow-[0_0_18px_rgba(96,165,250,0.45)]
                sm:block
              "
            />

          </div>

          {/* Title */}
          <h3
            className="
              mt-6
              text-2xl font-semibold
              tracking-tight text-white
              transition-colors duration-300
              group-hover:text-blue-100
            "
          >
            {title}
          </h3>

          {/* Description */}
          <p
            className="
              mt-4
              max-w-3xl
              text-base leading-7
              text-gray-400
            "
          >
            {description}
          </p>

          {/* Technologies */}
          <div className="mt-7 flex flex-wrap gap-2">

            {technologies.map((technology) => (
              <span
                key={technology}
                className="
                  rounded-lg
                  border border-white/10
                  bg-[#050816]/70
                  px-3 py-1.5
                  text-xs font-medium
                  text-gray-400
                  transition-all duration-300
                  hover:border-blue-400/30
                  hover:bg-blue-500/10
                  hover:text-blue-300
                "
              >
                {technology}
              </span>
            ))}

          </div>

        </div>
      </div>
    </article>
  );
}