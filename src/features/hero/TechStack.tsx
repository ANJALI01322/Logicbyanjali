const technologies = [
  "React",
  "Next.js",
  "Node.js",
  "Django",
  "AWS",
  "AI",
];

export default function TechStack() {
  return (
    <div className="mt-10 flex flex-wrap gap-3">
      {technologies.map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 transition-all duration-300 hover:border-blue-400 hover:text-white"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}