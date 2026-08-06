import TechStackCard from "./TechStackCard";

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
      className="mx-auto max-w-7xl px-6 py-32"
    >
      {/* Section Header */}
      <div className="max-w-3xl">

        <p
          className="
            text-sm font-semibold
            uppercase tracking-[0.35em]
            text-blue-400
          "
        >
          Tech Stack
        </p>

        <h2
          className="
            mt-6
            text-5xl
            font-semibold
            tracking-tight
            text-white
          "
        >
          Technologies I
          <br />
          build with.
        </h2>

        <p
          className="
            mt-6
            text-lg
            leading-8
            text-gray-400
          "
        >
          A practical combination of modern development
          technologies, engineering tools, and core computer
          science foundations used to build reliable and
          maintainable software.
        </p>

      </div>

      {/* Tech Stack Grid */}
      <div
        className="
          mt-16
          grid gap-5
          md:grid-cols-2
          lg:grid-cols-3
        "
      >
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