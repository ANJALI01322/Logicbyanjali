import TechStackCard from "./TechStackCard";
import { Cpu } from "lucide-react";

const techStackGroups = [
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
    ],
  },

  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express",
      "Python",
      "FastAPI",
      "Django",
      "REST APIs",
    ],
  },

  {
    title: "Data & Databases",
    skills: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
    ],
  },

  {
    title: "AI & Cloud",
    skills: [
      "AI / LLMs",
      "LangGraph",
      "AWS",
    ],
  },

  {
    title: "Engineering Tools",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "GitHub Actions",
    ],
  },

  {
    title: "Core Computer Science",
    skills: [
      "Data Structures",
      "Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="relative mx-auto max-w-7xl px-6 py-32"
    >
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute right-10 top-20 -z-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-[120px] dark:bg-indigo-600/15" />

      {/* Section Header */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 backdrop-blur-md dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400">
          <Cpu className="h-3 w-3" />
          <span>Technical Arsenal</span>
        </div>

        <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 transition-colors duration-300 sm:text-5xl lg:text-6xl dark:text-white">
          Technologies I{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400">
            build with.
          </span>
        </h2>

        <p className="mt-4 text-base leading-relaxed text-slate-600 transition-colors duration-300 sm:text-lg dark:text-gray-300">
          A robust combination of cutting-edge web frameworks, cloud-native services,
          and fundamental computer science principles.
        </p>
      </div>

      {/* Tech Stack Grid */}
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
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
