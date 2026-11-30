"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import FocusCard from "./FocusCard";
import AchievementCard from "./AchievementCard";
import { UserCheck, Globe, Clock, Terminal, Sparkles, ShieldCheck } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";

const focusAreas = [
  "Full Stack Architecture (Next.js 16 / Node)",
  "Data Structures & Algorithmic Problem Solving",
  "AI & Autonomous Agent Workflows (LangGraph)",
  "Cloud Deployment & Infrastructure (AWS / Vercel)",
];

export default function About() {
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLocalTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour12: true,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      className="relative mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14 lg:py-16 overflow-hidden w-full max-w-full"
    >
      {/* Background Soft Glow */}
      <div className="pointer-events-none absolute left-10 top-24 -z-10 h-80 w-80 rounded-full bg-gradient-to-tr from-rose-900/15 to-amber-600/10 blur-[150px]" />

      <div className="grid items-start gap-12 lg:gap-16 lg:grid-cols-2">

        {/* Left Side: Bio & Vision */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-200 shadow-2xs backdrop-blur-md">
            <UserCheck className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
            <span className="font-mono text-[11px]">[01] // ENGINEERING NARRATIVE</span>
          </div>

          <h2 className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white">
            Engineering with{" "}
            <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-rose-700 dark:from-amber-200 dark:via-amber-300 dark:to-rose-400 bg-clip-text text-transparent">
              curiosity.
            </span>
            <br />
            Executing with intent.
          </h2>

          <div className="mt-6 sm:mt-7 space-y-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              I&apos;m <strong className="font-bold text-slate-900 dark:text-white">Anjali Kumari</strong>, a Software Engineer dedicated to designing scalable, reliable, and human-centric software. I specialize in turning complex product specifications into intuitive, high-throughput digital platforms through clean architecture and modern developer tooling.
            </p>

            <p>
              I place high value on foundational computer science principles. Whether optimizing database latency, building autonomous AI graph flows with LangGraph, or crafting seamless interactive user experiences, my approach is rooted in maintainability, performance benchmarks, and end-user empathy.
            </p>
          </div>

          {/* Timezone & Location Bento Pill (1 col mobile, 2 cols tablet/desktop) */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-amber-500/20 bg-white/80 dark:bg-[#120B10]/90 p-4 backdrop-blur-xl shadow-xs">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-200/60">
                <Globe className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
                <span>Base Location</span>
              </div>
              <p className="mt-1 font-bold text-slate-900 dark:text-white">Jharkhand, India</p>
              <span className="font-mono text-[10px] text-amber-600 dark:text-amber-400">● Available Globally (Remote)</span>
            </div>

            <div className="rounded-2xl border border-amber-500/20 bg-white/80 dark:bg-[#120B10]/90 p-4 backdrop-blur-xl shadow-xs">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-200/60">
                <Clock className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
                <span>Local Time (IST)</span>
              </div>
              <p className="mt-1 font-mono font-bold text-slate-900 dark:text-white">{localTime || "15:40:00 PM"}</p>
              <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">GMT +05:30</span>
            </div>
          </div>
        </div>

        {/* Right Side: Focus Areas & LeetCode Card */}
        <div className="space-y-8">
          <div>
            <h3 className="mb-4 text-xl font-black tracking-tight text-slate-900 dark:text-white">
              Primary Competencies
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              {focusAreas.map((item) => (
                <FocusCard
                  key={item}
                  title={item}
                />
              ))}
            </div>
          </div>

          {/* Achievement Card */}
          <div>
            <h3 className="mb-4 text-xl font-black tracking-tight text-slate-900 dark:text-white">
              Proven Problem Solving
            </h3>

            <AchievementCard />
          </div>
        </div>

      </div>
    </section>
  );
}
