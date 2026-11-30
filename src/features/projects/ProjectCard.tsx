"use client";

import { ExternalLink, Lock, Terminal, Sparkles, ArrowUpRight } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  status: "Completed" | "In Progress";
  image: string;
  github?: string;
  live?: string;
  index?: number;
}

export default function ProjectCard({
  title,
  description,
  technologies,
  status,
  image,
  github,
  live,
  index = 0,
}: ProjectCardProps) {
  const isCompleted = status === "Completed";

  const getDisplayUrl = (url?: string) => {
    if (!url) return "internal://localhost:3000";
    try {
      return new URL(url).hostname;
    } catch {
      return url.replace(/^https?:\/\//, "");
    }
  };

  return (
    <TiltCard
      tiltAmount={9}
      glowColor={isCompleted ? "rgba(16, 185, 129, 0.15)" : "rgba(245, 158, 11, 0.18)"}
      className="
        group relative flex h-full flex-col justify-between
        rounded-[32px] border border-white/10
        bg-[#090D18]/90 p-6 shadow-2xl
        backdrop-blur-2xl transition-all duration-500
        hover:border-indigo-500/50 hover:shadow-[0_25px_80px_rgba(0,0,0,0.7)]
      "
    >
      <div>
        {/* Browser Mockup Chrome Header */}
        <div className="mb-4 flex items-center justify-between rounded-xl border border-white/5 bg-black/40 px-3.5 py-2">
          {/* Traffic Light Dots */}
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80 transition-transform group-hover:scale-110" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80 transition-transform group-hover:scale-110" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80 transition-transform group-hover:scale-110" />
          </div>

          {/* Clean URL Hostname Bar */}
          <div className="flex items-center gap-1.5 rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
            <Lock className="h-2.5 w-2.5 text-emerald-400" />
            <span className="truncate max-w-[130px] sm:max-w-[200px]">{getDisplayUrl(live || github)}</span>
          </div>

          {/* Status Beacon Badge */}
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
              isCompleted
                ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                : "bg-amber-500/15 text-amber-300 border border-amber-500/30"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isCompleted ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" : "bg-amber-400 animate-ping"
              }`}
            />
            {status}
          </span>
        </div>

        {/* Project Preview Image with 3D Parallax feel */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050811]">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-108 group-hover:brightness-105"
          />

          {/* Subtle vignette gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090D18] via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />

          {/* Index Counter */}
          <div className="absolute left-3 top-3 rounded-lg border border-white/10 bg-black/60 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-300 backdrop-blur-md">
            SYS_0{index + 1}
          </div>
        </div>

        {/* Project Title */}
        <h3 className="mt-5 text-2xl font-black tracking-tight text-white transition-colors duration-300 group-hover:text-indigo-400">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
          {description}
        </p>

        {/* Tech Stack Pills */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300 transition-colors duration-200 group-hover:border-indigo-400/40 group-hover:text-white"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
        <div className="flex flex-wrap items-center gap-2.5">
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 px-4 py-2 font-mono text-xs font-bold text-white shadow-lg shadow-indigo-500/20 transition-all duration-300 hover:from-indigo-500 hover:to-purple-500 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:scale-95"
            >
              <span>Launch Live</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-medium text-slate-300 transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:text-white hover:-translate-y-0.5 active:scale-95"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 .7a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 011.2-3.3c-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.3a11.7 11.7 0 016.2 0C18 5.9 19 6.2 19 6.2c.6 1.7.2 3 .1 3.3a4.7 4.7 0 011.2 3.3c0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0012 .7z" />
              </svg>
              <span>Source</span>
            </a>
          )}
        </div>

        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-indigo-600 group-hover:text-white">
          →
        </span>
      </div>
    </TiltCard>
  );
}
