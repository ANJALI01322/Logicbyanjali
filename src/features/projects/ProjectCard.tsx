import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  status: "Completed" | "In Progress";
  image: string;
  github?: string;
  live?: string;
}

export default function ProjectCard({
  title,
  description,
  technologies,
  status,
  image,
  github,
  live,
}: ProjectCardProps) {
  const isCompleted = status === "Completed";

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-slate-200/90 bg-white/80 p-7 shadow-[0_10px_35px_rgba(15,23,42,0.05)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/80 hover:shadow-[0_25px_60px_rgba(59,130,246,0.16)] dark:border-white/10 dark:bg-slate-900/50 dark:shadow-none dark:hover:border-blue-400/40 dark:hover:shadow-[0_25px_70px_rgba(37,99,235,0.18)]">

      {/* Top Ambient Light on Hover */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-blue-500/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 dark:bg-blue-500/20" />

      <div>
        {/* Project Preview Image with Overlay */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200/60 bg-slate-100 dark:border-white/10 dark:bg-slate-800">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
          />

          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          {/* Floating Status Pill over image */}
          <div className="absolute right-3.5 top-3.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md transition-all ${
                isCompleted
                  ? "border border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                  : "border border-amber-500/40 bg-amber-500/15 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isCompleted ? "animate-pulse bg-emerald-500" : "animate-ping bg-amber-500"
                }`}
              />
              {status}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="mt-6 text-2xl font-bold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-3 text-sm leading-relaxed text-slate-600 transition-colors duration-300 dark:text-gray-300">
          {description}
        </p>

        {/* Technologies Pills */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-200/80 bg-slate-100/70 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors duration-200 group-hover:border-blue-300/40 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:group-hover:border-blue-400/30"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Footer CTA Buttons */}
      <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-white/5">
        <div className="flex flex-wrap items-center gap-2.5">
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:from-blue-500 hover:to-indigo-500 hover:shadow-lg hover:shadow-blue-500/30"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-4 py-2 text-xs font-medium text-slate-700 transition-all duration-300 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-white/15 dark:bg-white/5 dark:text-gray-200 dark:hover:border-white/30 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 .7a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 011.2-3.3c-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.3a11.7 11.7 0 016.2 0C18 5.9 19 6.2 19 6.2c.6 1.7.2 3 .1 3.3a4.7 4.7 0 011.2 3.3c0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0012 .7z" />
              </svg>
              <span>Source</span>
            </a>
          )}
        </div>

        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-blue-600 group-hover:text-white dark:bg-white/5 dark:text-gray-400 dark:group-hover:bg-blue-500 dark:group-hover:text-white">
          →
        </span>
      </div>

    </article>
  );
}
