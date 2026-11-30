"use client";

import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  Layers3,
  Server,
  Settings2,
} from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";

interface TechStackCardProps {
  title: string;
  skills: string[];
}

const iconMap: Record<string, React.ElementType> = {
  Frontend: Globe,
  Backend: Server,
  "Data & Databases": Database,
  "AI & Cloud": BrainCircuit,
  "Engineering Tools": Settings2,
  "Core Computer Science": Code2,
};

export default function TechStackCard({
  title,
  skills,
}: TechStackCardProps) {
  const Icon = iconMap[title] ?? Layers3;

  return (
    <TiltCard
      tiltAmount={6}
      glowColor="rgba(129, 140, 248, 0.15)"
      className="
        group relative flex h-full flex-col justify-between
        rounded-[28px] border border-slate-200/90
        bg-white/85 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)]
        backdrop-blur-xl transition-all duration-500
        hover:border-indigo-400 hover:shadow-[0_20px_50px_rgba(99,102,241,0.12)]
        dark:border-white/10 dark:bg-[#0A0E1A]/80
        dark:shadow-none dark:hover:border-indigo-400/40
        dark:hover:bg-[#0E1424] dark:hover:shadow-[0_20px_60px_rgba(0,0,0,0.45)]
      "
    >
      <div>
        {/* Header */}
        <div className="flex items-center gap-3.5">
          <div
            className="
              flex h-12 w-12 shrink-0
              items-center justify-center rounded-2xl
              border border-indigo-400/30 bg-indigo-50/80
              text-indigo-600 transition-all duration-300
              group-hover:bg-gradient-to-tr group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:text-white
              dark:bg-indigo-500/15 dark:text-indigo-400
            "
          >
            <Icon size={22} strokeWidth={2} />
          </div>

          <div>
            <h3 className="text-lg font-black tracking-tight text-slate-900 transition-colors duration-300 dark:text-white">
              {title}
            </h3>

            <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>PRODUCTION TESTED</span>
            </div>
          </div>
        </div>

        {/* Skill Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="
                rounded-xl border border-slate-200/80
                bg-slate-100/70 px-3 py-1.5 font-mono text-xs font-semibold
                text-slate-700 transition-all duration-200
                hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-600
                dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300
                dark:hover:border-indigo-400/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300
              "
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </TiltCard>
  );
}
