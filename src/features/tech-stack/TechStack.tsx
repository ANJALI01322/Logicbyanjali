import TechStackCard from "./TechStackCard";
import { Cpu } from "lucide-react";

const techStackGroups = [
  {
    title: "Frontend",
    skills: [
      "React 19",
      "Next.js 16 (App Router)",
      "TypeScript",
      "Tailwind CSS v4",
      "HTML5 / Semantic UI",
      "Framer Motion",
    ],
  },

  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express",
      "Python 3.12",
      "FastAPI",
      "Django",
      "RESTful API Design",
    ],
  },

  {
    title: "Data & Databases",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "SQLite",
      "ORM / Prisma",
    ],
  },

  {
    title: "AI & Cloud",
    skills: [
      "LangGraph Agent Workflows",
      "Groq & Llama-3 Inference",
      "Google Gemini APIs",
      "AWS Cloud Infrastructure",
      "Docker / Containers",
    ],
  },

  {
    title: "Engineering Tools",
    skills: [
      "Git & GitHub Workflows",
      "CI / CD Actions",
      "Postman API Testing",
      "Vercel Edge Platform",
      "Linux / Bash Scripting",
    ],
  },

  {
    title: "Core Computer Science",
    skills: [
      "Data Structures & Algorithms",
      "System Design & Microservices",
      "Object-Oriented Design",
      "Relational DBMS",
      "Computer Networks",
      "Operating Systems",
    ],
  },
];

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="relative mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14 lg:py-16 overflow-hidden w-full max-w-full"
    >
      {/* Ambient background blur */}
      <div className="pointer-events-none absolute right-10 top-20 -z-10 h-80 w-80 rounded-full bg-gradient-to-bl from-rose-900/15 to-amber-600/10 blur-[140px]" />

      {/* Section Header */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-200 shadow-2xs backdrop-blur-md">
          <Cpu className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
          <span className="font-mono text-[11px]">Engineering Radar</span>
        </div>

        <h2 className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white">
          Technical{" "}
          <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-rose-700 dark:from-amber-200 dark:via-amber-300 dark:to-rose-400 bg-clip-text text-transparent">
            competencies & tools.
          </span>
        </h2>

        <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          A high-performance stack honed across production web applications, autonomous AI graph flows,
          and algorithmic problem solving.
        </p>
      </div>

      {/* Tech Stack Bento Grid */}
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {techStackGroups.map((group) => (
          <TechStackCard
            key={group.title}
            title={group.title}
            skills={group.skills}
          />
        ))}
      </div>
    </section>
  );
}
