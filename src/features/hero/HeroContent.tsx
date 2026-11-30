export default function HeroContent() {
  return (
    <div className="max-w-2xl">

      {/* Modern Status Badge */}
      <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-500/30 bg-blue-50/80 px-4 py-1.5 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-blue-500/50 hover:shadow-md dark:border-blue-500/20 dark:bg-blue-500/10 dark:shadow-none">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </span>

        <span className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">
          Full Stack & AI Engineer
        </span>
      </div>

      {/* High-Impact Heading */}
      <h1 className="mt-7 text-5xl font-extrabold tracking-tight text-slate-900 transition-colors duration-300 sm:text-6xl lg:text-7xl lg:leading-[1.15] dark:text-white">
        Engineering{" "}
        <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-300 dark:to-cyan-300">
          software
        </span>
        <br />
        with purpose.
      </h1>

      {/* Description */}
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 transition-colors duration-300 dark:text-gray-300">
        I design and build high-performance web applications, cloud-native distributed architectures,
        and intelligent AI-driven platforms engineered for scalability and real-world impact.
      </p>

      {/* Quick Stack Highlights */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {["Next.js", "React", "TypeScript", "Python", "FastAPI", "AI / LLMs", "AWS"].map((tag) => (
          <span
            key={tag}
            className="rounded-lg border border-slate-200/80 bg-white/60 px-3 py-1 text-xs font-medium text-slate-700 shadow-2xs backdrop-blur-xs transition-all hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:border-blue-400/40 dark:hover:text-blue-300"
          >
            {tag}
          </span>
        ))}
      </div>

    </div>
  );
}
