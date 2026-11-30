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
      glowColor="rgba(217, 119, 6, 0.2)"
      className="
        group relative flex h-full flex-col justify-between
        rounded-[24px] sm:rounded-[28px] border border-amber-500/20
        bg-white/90 p-5 sm:p-6 shadow-sm
        backdrop-blur-xl transition-all duration-500
        hover:border-amber-400 hover:shadow-[0_15px_40px_rgba(217,119,6,0.12)]
        dark:border-amber-500/15 dark:bg-[#120B10]/80
        dark:shadow-none dark:hover:border-amber-400/40
        dark:hover:bg-[#180E15] dark:hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)]
      "
    >
      <div>
        {/* Header */}
        <div className="flex items-center gap-3.5">
          <div
            className="
              flex h-11 w-11 sm:h-12 sm:w-12 shrink-0
              items-center justify-center rounded-2xl
              border border-amber-400/30 bg-amber-500/10
              text-amber-700 transition-all duration-300
              group-hover:bg-gradient-to-tr group-hover:from-[#781834] group-hover:via-[#9E1B3E] group-hover:to-[#92400E] group-hover:text-amber-100
              dark:bg-amber-500/15 dark:text-amber-300
            "
          >
            <Icon size={20} strokeWidth={2} />
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-black tracking-tight text-slate-900 transition-colors duration-300 dark:text-white">
              {title}
            </h3>

            <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[9px] sm:text-[10px] text-amber-700 dark:text-amber-200/60">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
              <span>PRODUCTION TESTED</span>
            </div>
          </div>
        </div>

        {/* Skill Pills */}
        <div className="mt-4 sm:mt-5 flex flex-wrap gap-1.5 sm:gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="
                rounded-xl border border-amber-500/15
                bg-slate-100/80 px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono text-xs font-semibold
                text-slate-800 transition-all duration-200
                hover:border-amber-400 hover:bg-amber-50 hover:text-amber-800
                dark:border-amber-500/15 dark:bg-white/[0.04] dark:text-slate-300
                dark:hover:border-amber-400/40 dark:hover:bg-amber-500/10 dark:hover:text-amber-200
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
