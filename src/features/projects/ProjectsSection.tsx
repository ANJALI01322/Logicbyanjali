"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { projects } from "./projects";
import { Sparkles } from "lucide-react";

const categories = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI & Intelligence" },
  { id: "fullstack", label: "Full-Stack & Cloud" },
  { id: "systems", label: "Telemetry & Systems" },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "ai") {
      return (
        project.technologies.some((t) =>
          ["AI", "Groq AI", "Google Gemini AI", "LangGraph", "Computer Vision"].includes(t)
        )
      );
    }
    if (activeCategory === "fullstack") {
      return (
        project.technologies.some((t) =>
          ["Next.js", "React", "Node.js", "Express", "TypeScript"].includes(t)
        )
      );
    }
    if (activeCategory === "systems") {
      return (
        project.technologies.some((t) =>
          ["Leaflet", "Go", "PostgreSQL", "Python", "OpenCV"].includes(t)
        )
      );
    }
    return true;
  });

  return (
    <section
      id="work"
      className="relative mx-auto max-w-7xl px-6 py-32"
    >
      {/* Background Soft Glow */}
      <div className="pointer-events-none absolute left-1/2 top-16 -z-10 h-72 w-[600px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[130px] dark:bg-blue-600/15" />

      {/* Section Header */}
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 backdrop-blur-md dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400">
            <Sparkles className="h-3 w-3" />
            <span>Featured Engineering Work</span>
          </div>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 transition-colors duration-300 sm:text-5xl lg:text-6xl dark:text-white">
            Projects engineered with{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400">
              purpose.
            </span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-600 transition-colors duration-300 sm:text-lg dark:text-gray-300">
            A curated showcase of production-ready full-stack applications, AI pipelines,
            real-time telemetry tracking, and scalable SaaS solutions.
          </p>
        </div>

        {/* Category Sliding Pills */}
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/70 p-1.5 shadow-xs backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/60">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25"
                    : "text-slate-600 hover:text-slate-900 dark:text-gray-400 dark:hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            technologies={project.technologies}
            status={project.status}
            image={project.image}
            github={project.github}
            live={project.live}
          />
        ))}
      </div>
    </section>
  );
}
