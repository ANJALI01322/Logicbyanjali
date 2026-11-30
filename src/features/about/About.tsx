import FocusCard from "./FocusCard";
import AchievementCard from "./AchievementCard";
import { User } from "lucide-react";

const focusAreas = [
  "Full Stack Web Development",
  "Data Structures & Algorithms",
  "Scalable System Architecture",
  "Cloud & DevOps on AWS",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-7xl px-6 py-32"
    >
      <div className="grid items-start gap-16 lg:grid-cols-2">

        {/* Left Side: Bio & Vision */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 backdrop-blur-md dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400">
            <User className="h-3 w-3" />
            <span>About Me</span>
          </div>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 transition-colors duration-300 sm:text-5xl dark:text-white">
            Engineering with{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400">
              curiosity.
            </span>
            <br />
            Building with purpose.
          </h2>

          <div className="mt-7 space-y-4 text-base leading-relaxed text-slate-600 transition-colors duration-300 sm:text-lg dark:text-gray-300">
            <p>
              I&apos;m <strong className="font-semibold text-slate-900 dark:text-white">Anjali Kumari</strong>, a Software Engineer dedicated to architecting scalable, resilient, and human-centric software. I specialize in turning complex operational workflows into intuitive digital products through clean, maintainable engineering.
            </p>

            <p>
              I consistently sharpen my analytical fundamentals by practicing Data Structures & Algorithms, maintaining an active problem-solving streak on LeetCode. Whether optimizing database queries, building AI-driven agentic pipelines, or implementing reactive UIs, I prioritize code quality, performance, and reliability.
            </p>
          </div>
        </div>

        {/* Right Side: Focus Areas & LeetCode Card */}
        <div className="space-y-8">
          <div>
            <h3 className="mb-5 text-xl font-bold tracking-tight text-slate-900 transition-colors duration-300 dark:text-white">
              Primary Focus Areas
            </h3>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {focusAreas.map((item) => (
                <FocusCard
                  key={item}
                  title={item}
                />
              ))}
            </div>
          </div>

          {/* Achievement Card */}
          <div>
            <h3 className="mb-5 text-xl font-bold tracking-tight text-slate-900 transition-colors duration-300 dark:text-white">
              Verified Problem Solving
            </h3>

            <AchievementCard />
          </div>
        </div>

      </div>
    </section>
  );
}
