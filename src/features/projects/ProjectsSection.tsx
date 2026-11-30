"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projects } from "./projects";
import { Layers, ChevronLeft, ChevronRight, LayoutGrid, SlidersHorizontal } from "lucide-react";

const categories = [
  { id: "all", label: "All Architecture (6)" },
  { id: "ai", label: "AI & Intelligence" },
  { id: "fullstack", label: "Full-Stack SaaS" },
  { id: "systems", label: "Telemetry & GIS" },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"slider" | "grid">("grid");
  const [currentSlide, setCurrentSlide] = useState(0);

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "ai") {
      return project.technologies.some((t) =>
        ["AI", "Groq AI", "Google Gemini AI", "LangGraph", "Computer Vision", "Machine Learning"].includes(t)
      );
    }
    if (activeCategory === "fullstack") {
      return project.technologies.some((t) =>
        ["Next.js", "React", "Node.js", "Express", "TypeScript"].includes(t)
      );
    }
    if (activeCategory === "systems") {
      return project.technologies.some((t) =>
        ["Leaflet", "Go", "PostgreSQL", "Python", "OpenCV"].includes(t)
      );
    }
    return true;
  });

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % filteredProjects.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  return (
    <section
      id="work"
      className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 lg:py-32 overflow-hidden w-full max-w-full"
    >
      {/* Background Ambient Mesh in Wine & Champagne Amber */}
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-60 w-[340px] sm:h-80 sm:w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-r from-rose-900/15 via-amber-600/10 to-transparent blur-[120px]" />

      {/* Section Header */}
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-200 shadow-2xs backdrop-blur-md">
            <Layers className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
            <span className="font-mono text-[11px]">[02] // PRODUCTION INDEX</span>
          </div>

          <h2 className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white">
            Selected{" "}
            <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-rose-700 dark:from-amber-200 dark:via-amber-300 dark:to-rose-400 bg-clip-text text-transparent">
              engineering works.
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            High-throughput web applications, autonomous AI graph flows, and real-time distributed systems.
          </p>
        </div>

        {/* View Switcher & Category Tabs (mobile scrollable) */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          {/* Category Tabs */}
          <div className="flex max-w-full overflow-x-auto no-scrollbar items-center gap-1 rounded-2xl border border-amber-500/20 bg-white/80 dark:bg-[#120B10]/90 p-1.5 shadow-xs backdrop-blur-xl">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setCurrentSlide(0);
                  }}
                  className={`relative shrink-0 rounded-xl px-3 py-1.5 font-mono text-xs font-semibold transition-colors duration-300 ${
                    isActive
                      ? "text-white"
                      : "text-slate-700 hover:text-slate-900 dark:text-amber-100/60 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryPill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#781834] via-[#9E1B3E] to-[#92400E] shadow-md shadow-rose-950/40 border border-amber-400/25"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Slider vs Grid Toggle */}
          <div className="flex items-center gap-1 rounded-2xl border border-amber-500/20 bg-white/80 dark:bg-[#120B10]/90 p-1.5 shadow-xs">
            <button
              type="button"
              onClick={() => setViewMode("slider")}
              title="Interactive Slider View"
              className={`flex h-8 w-8 items-center justify-center rounded-xl transition ${
                viewMode === "slider"
                  ? "bg-[#781834] text-white dark:bg-amber-500/20 dark:text-amber-200"
                  : "text-slate-600 hover:text-slate-900 dark:text-amber-100/60 dark:hover:text-white"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              title="Grid View"
              className={`flex h-8 w-8 items-center justify-center rounded-xl transition ${
                viewMode === "grid"
                  ? "bg-[#781834] text-white dark:bg-amber-500/20 dark:text-amber-200"
                  : "text-slate-600 hover:text-slate-900 dark:text-amber-100/60 dark:hover:text-white"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* SLIDER VIEW */}
      {viewMode === "slider" && filteredProjects.length > 0 && (
        <div className="mt-8 sm:mt-12">
          {/* Main Slide Card with 3D feel */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={filteredProjects[currentSlide].title}
                initial={{ opacity: 0, x: 40, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -40, scale: 0.98 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="max-w-xl mx-auto"
              >
                <ProjectCard
                  title={filteredProjects[currentSlide].title}
                  badge={filteredProjects[currentSlide].badge}
                  tagline={filteredProjects[currentSlide].tagline}
                  description={filteredProjects[currentSlide].description}
                  highlights={filteredProjects[currentSlide].highlights}
                  technologies={filteredProjects[currentSlide].technologies}
                  status={filteredProjects[currentSlide].status}
                  image={filteredProjects[currentSlide].image}
                  github={filteredProjects[currentSlide].github}
                  live={filteredProjects[currentSlide].live}
                  featured={filteredProjects[currentSlide].featured}
                  index={currentSlide}
                />
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation Buttons */}
            <div className="mt-8 flex items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous project"
                className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border border-amber-500/20 bg-white/80 dark:bg-white/5 text-slate-800 dark:text-white shadow-md backdrop-blur-md transition-all hover:scale-105 hover:border-amber-400 active:scale-95"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Slide Counter & Dots */}
              <div className="flex items-center gap-2 rounded-2xl border border-amber-500/20 bg-white/90 dark:bg-black/50 px-3.5 sm:px-4 py-2 font-mono text-xs text-slate-800 dark:text-amber-200/80 shadow-xs">
                <span className="font-bold text-slate-900 dark:text-white">0{currentSlide + 1}</span>
                <span className="text-amber-600/50 dark:text-amber-500/50">/</span>
                <span className="text-slate-500 dark:text-amber-500/50">0{filteredProjects.length}</span>
                <div className="ml-2 flex items-center gap-1.5">
                  {filteredProjects.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrentSlide(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        currentSlide === i ? "w-6 bg-[#781834] dark:bg-amber-400" : "w-1.5 bg-slate-300 dark:bg-white/20 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next project"
                className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border border-amber-500/20 bg-white/80 dark:bg-white/5 text-slate-800 dark:text-white shadow-md backdrop-blur-md transition-all hover:scale-105 hover:border-amber-400 active:scale-95"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GRID VIEW */}
      {viewMode === "grid" && (
        <motion.div
          layout
          className="mt-8 sm:mt-12 grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
              >
                <ProjectCard
                  title={project.title}
                  badge={project.badge}
                  tagline={project.tagline}
                  description={project.description}
                  highlights={project.highlights}
                  technologies={project.technologies}
                  status={project.status}
                  image={project.image}
                  github={project.github}
                  live={project.live}
                  featured={project.featured}
                  index={idx}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
