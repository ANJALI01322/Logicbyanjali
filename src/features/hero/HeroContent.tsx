import SystemHUD from "./SystemHUD";
import HeroButtons from "./HeroButtons";

export default function HeroContent() {
  return (
    <div className="max-w-2xl">

      {/* International Editorial Badge */}
      <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-300/80 bg-white/80 px-4 py-1.5 shadow-xs backdrop-blur-md transition-all duration-300 hover:border-indigo-400 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-white/20">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>

        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-700 dark:text-slate-300">
          Available for Engineering Opportunities
        </span>
      </div>

      {/* High-Impact Editorial Heading */}
      <h1 className="mt-7 text-5xl font-black tracking-tight text-slate-900 transition-colors duration-300 sm:text-6xl lg:text-7xl lg:leading-[1.1] dark:text-white">
        Architecting{" "}
        <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-300 dark:to-cyan-300">
          intelligent
        </span>
        <br />
        software systems.
      </h1>

      {/* Description */}
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 transition-colors duration-300 dark:text-slate-300 font-normal">
        Hi, I&apos;m <span className="font-semibold text-slate-900 dark:text-white">Anjali Kumari</span>. I build resilient full-stack platforms, cloud-native architectures, and AI-powered intelligence pipelines with precision, speed, and clean code.
      </p>

      {/* Buttons */}
      <HeroButtons />

      {/* Interactive System HUD / Terminal */}
      <SystemHUD />

    </div>
  );
}
