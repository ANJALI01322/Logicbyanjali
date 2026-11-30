import Monogram from "@/components/branding/Monogram";

export default function HeroVisual() {
  return (
    <div className="relative flex justify-center lg:justify-end">

      {/* Ambient Radial Lights */}
      <div className="pointer-events-none absolute -left-16 top-16 h-72 w-72 rounded-full bg-blue-500/15 blur-[100px] dark:bg-blue-600/25" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-indigo-500/15 blur-[100px] dark:bg-violet-600/20" />

      {/* Main Glass Card */}
      <div
        className="
          relative w-full max-w-[390px]
          overflow-hidden rounded-[32px]
          border border-slate-200/90
          bg-white/80
          p-6
          shadow-[0_20px_60px_rgba(15,23,42,0.08)]
          backdrop-blur-2xl
          transition-all duration-700
          hover:-translate-y-2
          hover:border-blue-400/50
          hover:shadow-[0_25px_80px_rgba(59,130,246,0.18)]
          dark:border-white/10
          dark:bg-[#080D1D]/80
          dark:shadow-[0_25px_80px_rgba(0,0,0,0.55)]
          dark:hover:border-blue-400/30
          dark:hover:shadow-[0_30px_100px_rgba(37,99,235,0.18)]
        "
      >

        {/* Top Glow Accent */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[80px]" />

        {/* Profile Container */}
        <div
          className="
            relative flex h-[410px]
            items-center justify-center
            overflow-hidden rounded-3xl
            border border-slate-200/80
            bg-gradient-to-b
            from-slate-100
            via-white
            to-slate-50
            dark:border-white/10
            dark:from-[#0B1530]
            dark:via-[#080D1D]
            dark:to-[#050816]
          "
        >

          {/* Color Gradients */}
          <div className="pointer-events-none absolute -left-16 top-10 h-48 w-48 rounded-full bg-blue-500/20 blur-[70px]" />
          <div className="pointer-events-none absolute -right-16 bottom-10 h-48 w-48 rounded-full bg-violet-500/20 blur-[70px]" />

          {/* Profile Photo Ring */}
          <div
            className="
              relative rounded-full
              bg-gradient-to-br
              from-blue-500
              via-indigo-500
              to-cyan-400
              p-[3px]
              shadow-[0_0_40px_rgba(59,130,246,0.3)]
              transition-transform duration-700
              hover:scale-105
            "
          >
            <div className="rounded-full bg-white p-2 dark:bg-[#080D1D]">
              <div className="overflow-hidden rounded-full border border-slate-200 dark:border-white/10">
                <img
                  src="/profile.jpg"
                  alt="Anjali Kumari"
                  className="
                    h-64 w-64
                    object-cover object-center
                    transition-transform
                    duration-700
                    hover:scale-105
                    sm:h-72 sm:w-72
                  "
                />
              </div>
            </div>
          </div>

          {/* Floating Pill Accents */}
          <div
            className="
              absolute bottom-5 left-5
              inline-flex items-center gap-2
              rounded-full border border-slate-200/90
              bg-white/90 px-3 py-1.5
              text-xs font-semibold text-slate-700
              shadow-md backdrop-blur-md
              dark:border-white/10 dark:bg-[#050816]/90 dark:text-gray-200
            "
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            LeetCode 150+ Solved
          </div>

        </div>

        {/* Divider */}
        <div className="my-5 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-white/10" />

        {/* Bottom Information */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900 transition-colors duration-300 dark:text-white">
              Anjali Kumari
            </h3>

            <p className="mt-0.5 text-sm text-slate-500 dark:text-gray-400">
              Full Stack Software Engineer
            </p>

            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              LogicByAnjali • Software with Purpose
            </p>
          </div>

          {/* Monogram */}
          <div className="shrink-0 transition-transform duration-500 hover:scale-110">
            <Monogram size={56} />
          </div>
        </div>

      </div>

    </div>
  );
}
