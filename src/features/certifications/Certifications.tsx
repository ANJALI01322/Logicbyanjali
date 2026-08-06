export default function Certifications() {
  const certifications = [
    {
      title: "Java Programming Certification",
      issuer: "Great Learning",
      year: "2024",
      certificate: "/certificates/Anjali Kumari (1).pdf",
    },
    {
      title: "Data Visualisation",
      issuer: "Forage",
      year: "2023",
      certificate: "/certificates/Forage.pdf",
    },
    {
      title: "Machine Learning",
      issuer: "Great Learning",
      year: "2025",
      certificate: "/certificates/Machine learning.pdf",
    },
    {
      title: "Web Development Programming",
      issuer: "Tata Steel / SNTI",
      year: "2025",
      certificate: "/certificates/intern certificate.pdf",
    },
    {
      title: "CSS Certification",
      issuer: "LearnTube",
      year: "2024",
      certificate: "/certificates/learn-tube-css.png",
    },
  ];

  return (
    <section
      id="certifications"
      className="mx-auto max-w-7xl px-6 py-32"
    >
      {/* Section Header */}
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-400">
          Certifications
        </p>

        <h2 className="mt-6 text-5xl font-semibold text-white">
          Continuous learning,
          <br />
          backed by certifications.
        </h2>

        <p className="mt-6 text-lg leading-8 text-gray-400">
          Certifications and learning experiences that have helped
          strengthen my programming and software development fundamentals.
        </p>
      </div>

      {/* Certification Cards */}
      <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((certification) => (
          <article
            key={certification.title}
            className="group rounded-3xl border border-white/10 bg-white/5 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-white/10"
          >
            {/* Certificate Icon */}
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10 text-xl text-blue-400">
              ✓
            </div>

            {/* Year */}
            <p className="mt-7 text-xs font-medium uppercase tracking-[0.25em] text-gray-500">
              {certification.year}
            </p>

            {/* Title */}
            <h3 className="mt-3 text-xl font-semibold leading-8 text-white">
              {certification.title}
            </h3>

            {/* Issuer */}
            <p className="mt-3 text-sm text-gray-400">
              {certification.issuer}
            </p>

            {/* View Certificate */}
            <a
              href={certification.certificate}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-xl border border-blue-500/40 px-4 py-2 text-sm text-blue-400 transition hover:bg-blue-500 hover:text-white"
            >
              View Certificate →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}