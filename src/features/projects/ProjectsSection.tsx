import ProjectCard from "./ProjectCard";
import { projects } from "./projects";

export default function Projects() {
  return (
    <section
      id="work"
      className="mx-auto max-w-7xl px-6 py-32"
    >
      {/* Section Header */}
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-400">
          Selected Work
        </p>

        <h2 className="mt-6 text-5xl font-semibold text-white">
          Projects that demonstrate
          <br />
          engineering through software.
        </h2>

        <p className="mt-6 text-lg leading-8 text-gray-400">
          A selection of AI, full-stack, and computer-vision projects
          built to solve practical problems.
        </p>
      </div>

      {/* Project Grid */}
      <div className="mt-20 grid gap-10 lg:grid-cols-2">
        {projects.map((project) => (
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