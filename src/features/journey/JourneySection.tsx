import { journey } from "./journey";
import JourneyItem from "./JourneyItem";

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="mx-auto max-w-7xl px-6 py-32"
    >

      {/* Section Header */}
      <div className="max-w-3xl">

        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-400">
          Engineering Journey
        </p>

        <h2 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          From foundations
          <br />
          to intelligent systems.
        </h2>

        <p className="mt-6 text-lg leading-8 text-gray-400">
          My journey from computer science fundamentals to full-stack
          engineering, AI-powered applications, and continuous problem
          solving.
        </p>

      </div>

      {/* Journey Timeline */}
      <div className="relative mt-20">

        {/* Vertical Timeline */}
        <div
          className="
            absolute left-[54px] top-0
            hidden h-full w-px
            bg-gradient-to-b
            from-blue-400/40
            via-white/10
            to-transparent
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
      <div className="mt-20 border-t border-white/10 pt-8">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm text-gray-500">
            Always learning. Always building. Always improving.
          </p>

          <span className="text-sm font-medium text-blue-400">
            AI × Full-Stack × Engineering
          </span>

        </div>

      </div>

    </section>
  );
}