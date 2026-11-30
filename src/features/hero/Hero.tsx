"use client";

import Image from "next/image";
import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";
import Marquee from "@/components/animations/Marquee";
import { FadeIn } from "@/components/animations";

const techMarqueeFullstack = [
  { name: "Next.js 16", category: "App Router" },
  { name: "React 19", category: "Core UI" },
  { name: "TypeScript", category: "Strict" },
  { name: "FastAPI", category: "Async REST" },
  { name: "Go (Golang)", category: "Microservices" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Tailwind CSS v4", category: "Modern UI" },
  { name: "Docker", category: "Containers" },
  { name: "AWS Cloud", category: "Infra" },
  { name: "Leaflet GIS", category: "Telemetry" },
  { name: "LeetCode 150+", category: "Algorithms" },
  { name: "CI/CD Actions", category: "DevOps" },
];

const techMarqueeAI = [
  { name: "LangGraph", category: "Autonomous AI" },
  { name: "Google Gemini AI", category: "Multimodal LLM" },
  { name: "Groq AI", category: "Ultra-Fast LPU" },
  { name: "RAG Architectures", category: "Vector Retrieval" },
  { name: "Python 3.12", category: "AI Core" },
  { name: "PyTorch", category: "Deep Learning" },
  { name: "Computer Vision", category: "OpenCV" },
  { name: "Vector DB / Pinecone", category: "Semantic Search" },
  { name: "Multi-Agent Systems", category: "Orchestration" },
  { name: "Prompt Engineering", category: "Few-Shot & CoT" },
  { name: "Scikit-Learn", category: "Predictive ML" },
  { name: "Hugging Face", category: "Open Models" },
];

export default function Hero() {
  return (
    <section className="relative flex flex-col justify-center min-h-[calc(100vh-80px)] py-10 lg:py-24 overflow-hidden w-full max-w-full">

      {/* Background Ambient Atmosphere (Strictly clipped to avoid mobile horizontal scroll) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Ambient Glow Left */}
        <div className="absolute -left-16 top-10 h-72 w-72 sm:h-[500px] sm:w-[500px] rounded-full bg-gradient-to-br from-rose-900/15 via-amber-600/10 to-transparent blur-[120px]" />

        {/* Ambient Glow Right */}
        <div className="absolute -right-16 bottom-10 h-72 w-72 sm:h-[500px] sm:w-[500px] rounded-full bg-gradient-to-bl from-amber-600/15 via-rose-950/15 to-transparent blur-[120px]" />

        {/* Signature Brand Watermark ('A' Namaste Emblem behind Text) */}
        <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 select-none flex items-center justify-center">
          <div className="absolute h-[340px] w-[340px] sm:h-[550px] sm:w-[550px] rounded-full bg-gradient-to-tr from-rose-900/25 via-amber-600/18 to-transparent blur-[110px]" />

          <div className="relative h-[280px] w-[280px] sm:h-[460px] sm:w-[460px] lg:h-[560px] lg:w-[560px] max-w-[88vw] max-h-[88vw] transition-opacity duration-700 opacity-[0.18] sm:opacity-[0.22] dark:opacity-[0.24] dark:sm:opacity-[0.28]">
            <Image
              src="/brand/logo-icon.png"
              alt=""
              aria-hidden="true"
              fill
              className="object-contain filter drop-shadow-[0_0_60px_rgba(217,119,6,0.45)]"
              priority
            />
          </div>
        </div>
      </div>

      <div className="grid w-full items-center gap-10 lg:gap-12 lg:grid-cols-[1.2fr_0.8fr] relative z-10">
        <FadeIn>
          <HeroContent />
        </FadeIn>

        <FadeIn>
          <HeroVisual />
        </FadeIn>
      </div>

      {/* Dual Infinite Sliding Tech Radar (Full-Stack & Autonomous AI) */}
      <div className="mt-10 sm:mt-16 space-y-2 border-y border-amber-500/15 bg-white/60 dark:bg-black/40 py-2 sm:py-3 backdrop-blur-xl w-full max-w-full overflow-hidden">
        {/* Row 1: Full-Stack & Architecture (Sliding Left) */}
        <div className="mx-auto flex w-full min-w-0 items-center gap-2 sm:gap-4 overflow-hidden px-2 sm:px-0">
          <div className="hidden sm:flex shrink-0 items-center gap-2 border-r border-amber-500/20 pr-4 pl-2 font-mono text-[10px] uppercase tracking-widest text-amber-900/80 dark:text-amber-200/70">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            <span>Tech Radar</span>
          </div>
          <div className="min-w-0 flex-1 overflow-hidden w-full">
            <Marquee items={techMarqueeFullstack} direction="left" speed={30} />
          </div>
        </div>

        {/* Row 2: AI & Machine Learning Systems (Sliding Right) */}
        <div className="mx-auto flex w-full min-w-0 items-center gap-2 sm:gap-4 border-t border-amber-500/10 pt-1.5 sm:pt-2 overflow-hidden px-2 sm:px-0">
          <div className="hidden sm:flex shrink-0 items-center gap-2 border-r border-amber-500/20 pr-4 pl-2 font-mono text-[10px] uppercase tracking-widest text-rose-800 dark:text-rose-300/80">
            <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
            <span>AI Radar</span>
          </div>
          <div className="min-w-0 flex-1 overflow-hidden w-full">
            <Marquee items={techMarqueeAI} direction="right" speed={34} />
          </div>
        </div>
      </div>
    </section>
  );
}
