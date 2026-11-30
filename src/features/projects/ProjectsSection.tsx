"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projects } from "./projects";
import { Layers, ChevronLeft, ChevronRight, LayoutGrid, SlidersHorizontal, Sparkles } from "lucide-react";

const categories = [
  { id: "all", label: "All Architecture (6)" },
  { id: "ai", label: "AI & Intelligence" },
  { id: "fullstack", label: "Full-Stack SaaS" },
  { id: "systems", label: "Telemetry & GIS" },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"slider" | "grid">("slider");
  const [currentSlide, setCurrentSlide] = useState(0);

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "ai") {
      return project.technologies.some((t) =>
        ["AI", "Groq AI", "Google Gemini AI", "LangGraph", "Computer Vision"].includes(t)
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
      className="relative mx-auto max-w-7xl px-6 py-32"
    >
      {/* Background Ambient Mesh */}
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-80 w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-emerald-500/5 blur-[150px]" />

      {/* Section Header */}
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-300 shadow-2xs backdrop-blur-md">
            <Layers className="h-3.5 w-3.5 text-indigo-400" />
            <span className="font-mono text-[11px]">[02] // PRODUCTION INDEX</span>
          </div>

          <h2 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Selected{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-emerald-400 bg-clip-text text-transparent">
              engineering works.
            </span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            High-throughput web applications, autonomous AI graph flows, and real-time distributed systems.
          </p>
        </div>

        {/* View Switcher & Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1 rounded-2xl border border-white/10 bg-[#090D18]/90 p-1.5 shadow-xs backdrop-blur-xl">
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
                  className={`relative rounded-xl px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors duration-300 ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryPill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 shadow-md shadow-indigo-500/25"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Slider vs Grid Toggle */}
          <div className="flex items-center gap-1 rounded-2xl border border-white/10 bg-[#090D18]/90 p-1.5">
            <button
              type="button"
              onClick={() => setViewMode("slider")}
              title="Interactive Slider View"
              className={`flex h-8 w-8 items-center justify-center rounded-xl transition ${
                viewMode === "slider" ? "bg-white/15 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              title="Grid View"
              className={`flex h-8 w-8 items-center justify-center rounded-xl transition ${
                viewMode === "grid" ? "bg-white/15 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* SLIDER VIEW */}
      {viewMode === "slider" && filteredProjects.length > 0 && (
        <div className="mt-14">
          {/* Main Slide Card with 3D feel */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={filteredProjects[currentSlide].title}
                initial={{ opacity: 0, x: 50, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.98 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="max-w-4xl mx-auto"
              >
                <ProjectCard
                  title={filteredProjects[currentSlide].title}
                  description={filteredProjects[currentSlide].description}
                  technologies={filteredProjects[currentSlide].technologies}
                  status={filteredProjects[currentSlide].status}
                  image={filteredProjects[currentSlide].image}
                  github={filteredProjects[currentSlide].github}
                  live={filteredProjects[currentSlide].live}
                  index={currentSlide}
                />
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation Buttons */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous project"
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-indigo-400 hover:bg-white/10 active:scale-95"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Slide Counter & Dots */}
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/40 px-4 py-2 font-mono text-xs text-slate-300">
                <span className="font-bold text-white">0{currentSlide + 1}</span>
                <span className="text-slate-500">/</span>
                <span className="text-slate-500">0{filteredProjects.length}</span>
                <div className="ml-2 flex items-center gap-1.5">
                  {filteredProjects.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrentSlide(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        currentSlide === i ? "w-6 bg-indigo-400" : "w-1.5 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next project"
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-indigo-400 hover:bg-white/10 active:scale-95"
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
          className="mt-14 grid gap-8 lg:grid-cols-2"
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
                  description={project.description}
                  technologies={project.technologies}
                  status={project.status}
                  image={project.image}
                  github={project.github}
                  live={project.live}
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
