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
  return (
    <article className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-white/10">

      {/* Project Preview */}
      <div className="overflow-hidden rounded-2xl">
        <img
          src={image}
          alt={title}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Status */}
      <div className="mt-6">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            status === "Completed"
              ? "bg-green-500/10 text-green-400"
              : "bg-yellow-500/10 text-yellow-400"
          }`}
        >
          {status}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-4 text-2xl font-semibold text-white">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-3 leading-7 text-gray-400">
        {description}
      </p>

      {/* Technologies */}
      <div className="mt-6 flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 px-3 py-1 text-sm text-gray-300"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-8 flex items-center justify-between">

        <div className="flex gap-3">

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:border-blue-500 hover:text-white"
            >
              GitHub
            </a>
          )}

          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm text-white transition hover:bg-blue-500"
            >
              Live Demo
            </a>
          )}

        </div>

        <span className="text-blue-400 transition group-hover:translate-x-1">
          →
        </span>

      </div>

    </article>
  );
}