import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";
import Marquee from "@/components/animations/Marquee";
import { FadeIn } from "@/components/animations";

const techMarquee = [
  { name: "Next.js 16", category: "App Router" },
  { name: "React 19", category: "Core" },
  { name: "TypeScript", category: "Strict" },
  { name: "Python 3.12", category: "AI & APIs" },
  { name: "FastAPI", category: "Async" },
  { name: "LangGraph", category: "Autonomous AI" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Tailwind CSS v4", category: "Engine" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS Cloud", category: "Infrastructure" },
  { name: "Leaflet GIS", category: "Telemetry" },
  { name: "LeetCode 150+", category: "Algorithms" },
];

export default function Hero() {
  return (
    <section className="relative flex flex-col justify-center min-h-[calc(100vh-80px)] py-16 lg:py-24">
      {/* Background Subtle Gradient Mesh */}
      <div className="pointer-events-none absolute -left-20 top-20 -z-10 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent blur-[140px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 -z-10 h-[500px] w-[500px] rounded-full bg-gradient-to-bl from-cyan-500/10 via-emerald-500/5 to-transparent blur-[140px]" />

      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <FadeIn>
          <HeroContent />
        </FadeIn>

        <FadeIn>
          <HeroVisual />
        </FadeIn>
      </div>

      {/* Infinite Horizontal Sliding Tech Ticker */}
      <div className="mt-16 border-y border-white/10 bg-black/30 py-2 backdrop-blur-xl">
        <div className="mx-auto flex items-center gap-4">
          <div className="hidden sm:flex shrink-0 items-center gap-2 border-r border-white/10 pr-6 pl-2 font-mono text-[10px] uppercase tracking-widest text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Tech Radar</span>
          </div>
          <Marquee items={techMarquee} speed={35} />
        </div>
      </div>
    </section>
  );
}
