import SystemHUD from "./SystemHUD";
import HeroButtons from "./HeroButtons";

export default function HeroContent() {
  return (
    <div className="max-w-2xl">

      {/* International Editorial Badge */}
      <div className="inline-flex items-center gap-2.5 rounded-full border border-amber-500/30 bg-amber-500/5 px-4 py-1.5 shadow-xs backdrop-blur-md transition-all duration-300 hover:border-amber-400 hover:shadow-md dark:border-amber-400/20 dark:bg-amber-400/[0.04]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
        </span>

        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-700 dark:text-amber-200/90">
          Available for Engineering Opportunities
        </span>
      </div>

      {/* High-Impact Editorial Heading */}
      <h1 className="mt-5 sm:mt-7 text-3xl sm:text-5xl lg:text-7xl font-black tracking-tight text-slate-900 transition-colors duration-300 lg:leading-[1.1] dark:text-white">
        Architecting{" "}
        <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-rose-700 dark:from-amber-200 dark:via-amber-300 dark:to-rose-400 bg-clip-text text-transparent">
          intelligent
        </span>
        <br />
        software systems.
      </h1>

      {/* Description */}
      <p className="mt-4 sm:mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 transition-colors duration-300 dark:text-slate-300 font-normal">
        Hi, I&apos;m <span className="font-semibold text-slate-900 dark:text-white">Anjali Kumari</span>. I build resilient full-stack platforms, cloud-native architectures, and AI-powered intelligence pipelines with precision, speed, and clean code.
      </p>

      {/* Buttons */}
      <HeroButtons />

      {/* Interactive System HUD / Terminal */}
      <SystemHUD />

    </div>
  );
}
