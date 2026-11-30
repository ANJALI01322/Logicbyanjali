"use client";

import { useState } from "react";
import { Terminal, Activity, Layers, Code, CheckCircle2, Copy, Check } from "lucide-react";

export default function SystemHUD() {
  const [activeTab, setActiveTab] = useState<"terminal" | "metrics" | "stack">("terminal");
  const [copied, setCopied] = useState(false);

  const command = "npx logicbyanjali --skills --projects";

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative mt-8 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-900/95 text-slate-100 shadow-2xl backdrop-blur-2xl transition-all duration-300 dark:border-white/15 dark:bg-[#090D18]/95">
      {/* Window Title Bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-500/80 transition hover:opacity-100" />
          <span className="h-3 w-3 rounded-full bg-amber-500/80 transition hover:opacity-100" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80 transition hover:opacity-100" />
          <span className="ml-2 font-mono text-[11px] font-semibold tracking-wider text-slate-400">
            anjali@logicbyanjali: ~
          </span>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center gap-1 rounded-lg bg-black/30 p-1 border border-white/5">
          <button
            type="button"
            onClick={() => setActiveTab("terminal")}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
              activeTab === "terminal"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Terminal className="h-3 w-3" />
            <span>CLI</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("metrics")}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
              activeTab === "metrics"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Activity className="h-3 w-3" />
            <span>Telemetry</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("stack")}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
              activeTab === "stack"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Layers className="h-3 w-3" />
            <span>Stack</span>
          </button>
        </div>
      </div>

      {/* Window Body */}
      <div className="p-4 font-mono text-xs">
        {activeTab === "terminal" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-emerald-400">➜ ~ current_focus</span>
              <span className="text-[10px] text-slate-500">Node v20.18.0 • Next.js 16</span>
            </div>

            <div className="rounded-xl border border-white/5 bg-black/40 p-3 text-slate-300">
              <p className="text-indigo-300 font-semibold">// Executive Engineering Profile</p>
              <p className="mt-1 text-slate-400">
                &gt; Role: <span className="text-amber-300 font-medium">Full Stack Software Engineer & AI Specialist</span>
              </p>
              <p className="text-slate-400">
                &gt; Focus: <span className="text-cyan-300">Distributed Web Apps • Agentic AI • Real-Time Telemetry</span>
              </p>
              <p className="text-slate-400">
                &gt; Status: <span className="text-emerald-400 font-medium">Open to Full-Time Engineering Roles</span>
              </p>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-indigo-400">$</span>
                <span className="text-slate-200">{command}</span>
                <span className="inline-block h-3.5 w-1.5 animate-pulse bg-indigo-400" />
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1 rounded-md bg-white/5 px-2 py-1 text-[10px] text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "metrics" && (
          <div className="grid grid-cols-3 gap-2.5 py-1">
            <div className="rounded-xl border border-white/5 bg-black/40 p-3 text-center">
              <span className="text-[10px] uppercase tracking-wider text-slate-500">DSA Solved</span>
              <p className="mt-1 text-xl font-bold text-emerald-400">150+</p>
              <span className="text-[10px] text-slate-400">100+ Day Streak</span>
            </div>

            <div className="rounded-xl border border-white/5 bg-black/40 p-3 text-center">
              <span className="text-[10px] uppercase tracking-wider text-slate-500">Live Apps</span>
              <p className="mt-1 text-xl font-bold text-indigo-400">6+</p>
              <span className="text-[10px] text-slate-400">Production Ready</span>
            </div>

            <div className="rounded-xl border border-white/5 bg-black/40 p-3 text-center">
              <span className="text-[10px] uppercase tracking-wider text-slate-500">Target Uptime</span>
              <p className="mt-1 text-xl font-bold text-cyan-400">99.9%</p>
              <span className="text-[10px] text-slate-400">Vercel & AWS</span>
            </div>
          </div>
        )}

        {activeTab === "stack" && (
          <div className="flex flex-wrap gap-1.5 py-1">
            {[
              { name: "TypeScript", cat: "Language" },
              { name: "Python", cat: "Backend/AI" },
              { name: "Next.js 16", cat: "Framework" },
              { name: "React 19", cat: "Frontend" },
              { name: "FastAPI", cat: "API" },
              { name: "LangGraph", cat: "AI Agent" },
              { name: "PostgreSQL", cat: "DB" },
              { name: "Leaflet", cat: "GIS" },
              { name: "Tailwind CSS", cat: "Styling" },
            ].map((item) => (
              <span
                key={item.name}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                <span className="font-semibold text-white">{item.name}</span>
                <span className="text-[9px] text-slate-500">({item.cat})</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
