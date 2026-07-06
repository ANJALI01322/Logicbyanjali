export default function HeroContent() {
  return (
    <div className="max-w-2xl">

      {/* Badge */}

      <div className="inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2">

        <span className="h-2 w-2 rounded-full bg-blue-500"></span>

        <span className="ml-3 text-sm font-medium tracking-wide text-blue-400">
          FULL STACK SOFTWARE ENGINEER
        </span>

      </div>

      {/* Heading */}

      <h1 className="mt-8 text-6xl font-semibold leading-tight text-white">

        Engineering
        <br />

        software
        <br />

        with purpose.

      </h1>

      {/* Description */}

      <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">

        I build scalable web applications, cloud-native systems,
        and AI-powered solutions focused on performance,
        maintainability, and real-world impact.

      </p>

      {/* Tech Stack */}

      <div className="mt-10 flex flex-wrap gap-3">

        {[
          "React",
          "Next.js",
          "Node.js",
          "Django",
          "AWS",
          "AI",
        ].map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300"
          >
            {tech}
          </span>
        ))}

      </div>

    </div>
  );
}