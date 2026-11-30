"use client";

import TiltCard from "@/components/ui/TiltCard";
import { ArrowUpRight, Lock, CheckCircle2, Sparkles, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  badge?: string;
  tagline?: string;
  description: string;
  highlights?: string[];
  technologies: string[];
  status: string;
  image: string;
  github?: string;
  live?: string;
  featured?: boolean;
  index: number;
}

export default function ProjectCard({
  title,
  badge,
  tagline,
  description,
  highlights,
  technologies,
  status,
  image,
  github,
  live,
  featured,
  index,
}: ProjectCardProps) {
  const isCompleted = status.toLowerCase().includes("completed") || status.toLowerCase().includes("live");

  const getDisplayUrl = (url?: string) => {
    if (!url) return "logicbyanjali.internal";
    try {
      const parsed = new URL(url);
      return parsed.hostname;
    } catch {
      return url.replace(/^https?:\/\//, "").split("/")[0];
    }
  };

  return (
    <TiltCard
      tiltAmount={5}
      glowColor="rgba(217, 119, 6, 0.22)"
      className={`
        group relative flex h-full flex-col justify-between
        rounded-[22px] sm:rounded-[26px] border
        ${featured ? "border-amber-500/40 shadow-md shadow-rose-950/15" : "border-amber-500/20 shadow-sm"}
        bg-white/95 p-4 sm:p-5
        backdrop-blur-2xl transition-all duration-300
        hover:border-amber-400/70 hover:shadow-[0_16px_40px_rgba(24,17,20,0.12)]
        dark:bg-[#120B10]/95 dark:border-amber-500/20
        dark:hover:border-amber-400/60 dark:hover:shadow-[0_20px_60px_rgba(24,17,20,0.75)]
      `}
    >
      <div>
        {/* Top Meta Bar: Compact Badge & Status */}
        <div className="mb-2.5 flex items-center justify-between gap-2">
          {badge ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-gradient-to-r from-rose-900/15 via-amber-600/10 to-amber-700/10 px-2.5 py-0.5 font-mono text-[9px] sm:text-[9.5px] font-bold tracking-wider text-amber-800 dark:text-amber-300">
              <Sparkles className="h-2.5 w-2.5 text-amber-500" />
              {badge}
            </span>
          ) : (
            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500 dark:text-amber-200/50">
              SYS_0{index + 1}
            </span>
          )}

          {/* Status Indicator */}
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold ${
              isCompleted
                ? "bg-emerald-500/10 text-emerald-800 border border-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-300"
                : "bg-amber-500/10 text-amber-800 border border-amber-500/25 dark:bg-amber-500/15 dark:text-amber-300"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isCompleted ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            {status}
          </span>
        </div>

        {/* Compact Browser Chrome Header */}
        <div className="mb-3 flex items-center justify-between rounded-lg border border-amber-500/15 bg-slate-100/90 dark:bg-black/60 px-2.5 py-1.5">
          {/* Traffic Light Dots */}
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-rose-500/80" />
            <span className="h-2 w-2 rounded-full bg-amber-500/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
          </div>

          {/* Clean URL Bar */}
          {live ? (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Live Website"
              className="group/link flex items-center gap-1 rounded bg-white dark:bg-white/5 border border-amber-500/15 px-2 py-0.5 font-mono text-[9.5px] text-slate-700 dark:text-amber-200/80 hover:text-amber-600 dark:hover:text-amber-300 transition-colors"
            >
              <Lock className="h-2 w-2 text-amber-500 dark:text-amber-400" />
              <span className="truncate max-w-[120px] sm:max-w-[150px]">{getDisplayUrl(live)}</span>
              <ExternalLink className="h-2 w-2 opacity-60 group-hover/link:opacity-100" />
            </a>
          ) : (
            <div className="flex items-center gap-1 rounded bg-white dark:bg-white/5 border border-amber-500/10 px-2 py-0.5 font-mono text-[9.5px] text-slate-600 dark:text-amber-200/60">
              <Lock className="h-2 w-2 text-amber-500/70" />
              <span className="truncate max-w-[120px] sm:max-w-[150px]">{getDisplayUrl(github)}</span>
            </div>
          )}

          {/* Live Signal Beacon */}
          {live ? (
            <span className="inline-flex items-center gap-1 font-mono text-[8.5px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
              <span className="h-1 w-1 rounded-full bg-emerald-500 animate-ping" />
              Live
            </span>
          ) : (
            <span className="font-mono text-[8.5px] text-slate-500 dark:text-slate-400">
              Repo
            </span>
          )}
        </div>

        {/* Compact Preview Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-amber-500/15 bg-slate-100 dark:bg-[#060407]">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-104 group-hover:brightness-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-30" />

          {/* Quick Overlay Action on Image */}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/35 backdrop-blur-[1px]"
            >
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#781834] via-[#9E1B3E] to-[#92400E] px-3 py-1.5 font-mono text-[11px] font-bold text-white shadow-lg border border-amber-400/40">
                <span>Launch Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          )}

          {/* Corner Index */}
          <div className="absolute left-2.5 top-2.5 rounded border border-amber-500/20 bg-black/75 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-200 backdrop-blur-md">
            0{index + 1}
          </div>
        </div>

        {/* Project Title */}
        <h3 className="mt-3 text-base sm:text-[17px] font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-200 group-hover:text-[#781834] dark:group-hover:text-amber-200 leading-snug">
          {title}
        </h3>

        {/* Tagline */}
        {tagline && (
          <p className="mt-0.5 font-mono text-[10.5px] font-medium text-amber-700 dark:text-amber-300/80 truncate">
            {tagline}
          </p>
        )}

        {/* Description (Concise & crisp) */}
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2">
          {description}
        </p>

        {/* Architecture Highlights Bullets */}
        {highlights && highlights.length > 0 && (
          <div className="mt-2.5 space-y-1 rounded-lg border border-amber-500/10 bg-slate-50/70 dark:bg-white/[0.02] p-2 text-[11px]">
            {highlights.map((highlight, hIdx) => (
              <div key={hIdx} className="flex items-start gap-1.5 text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="h-3 w-3 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                <span className="leading-tight text-[10.5px] line-clamp-1">{highlight}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Pills (Compact) */}
        <div className="mt-2.5 flex flex-wrap gap-1">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-amber-500/15 bg-slate-100/90 px-2 py-0.5 font-mono text-[9.5px] font-medium text-slate-700 transition-colors duration-200 dark:bg-white/[0.04] dark:text-amber-100/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Footer (Compact) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-amber-500/15 pt-3">
        <div className="flex items-center gap-1.5">
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-[#781834] via-[#9E1B3E] to-[#92400E] px-3 py-1.5 font-mono text-[11px] font-bold text-white shadow-sm transition-all duration-200 hover:from-[#8C1D3D] hover:to-[#A14710] hover:-translate-y-0.5 active:scale-95 border border-amber-400/30"
            >
              <span>Launch Live</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-amber-500/20 bg-white dark:bg-white/5 px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300 transition-all duration-200 hover:border-amber-400/40 hover:bg-slate-50 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white hover:-translate-y-0.5 active:scale-95"
            >
              <svg className="h-3 w-3 fill-current" viewBox="0 0 24 24">
                <path d="M12 .7a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 011.2-3.3c-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.3a11.7 11.7 0 016.2 0C18 5.9 19 6.2 19 6.2c.6 1.7.2 3 .1 3.3a4.7 4.7 0 011.2 3.3c0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0012 .7z" />
              </svg>
              <span>Source</span>
            </a>
          )}
        </div>

        {live && (
          <span className="font-mono text-[9px] text-amber-700 dark:text-amber-300/80 flex items-center gap-1 font-semibold">
            <span>Production</span>
            <span className="text-amber-500">→</span>
          </span>
        )}
      </div>
    </TiltCard>
  );
}
