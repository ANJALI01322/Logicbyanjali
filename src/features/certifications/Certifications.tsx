import { Award, CheckCircle2, ExternalLink } from "lucide-react";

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
      className="relative mx-auto max-w-7xl px-6 py-32"
    >
      {/* Background Soft Glow */}
      <div className="pointer-events-none absolute right-16 top-16 -z-10 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px] dark:bg-blue-600/15" />

      {/* Section Header */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 backdrop-blur-md dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400">
          <Award className="h-3 w-3" />
          <span>Verified Credentials</span>
        </div>

        <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 transition-colors duration-300 sm:text-5xl lg:text-6xl dark:text-white">
          Continuous learning, backed by{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400">
            certifications.
          </span>
        </h2>

        <p className="mt-4 text-base leading-relaxed text-slate-600 transition-colors duration-300 sm:text-lg dark:text-gray-300">
          Industry-recognized certifications and corporate training experiences that have built
          a strong foundation across programming, machine learning, and systems.
        </p>
      </div>

      {/* Certification Cards */}
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((certification) => (
          <article
            key={certification.title}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-slate-200/90 bg-white/80 p-7 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-blue-400 hover:shadow-[0_20px_50px_rgba(59,130,246,0.12)] dark:border-white/10 dark:bg-white/5 dark:shadow-none dark:hover:border-blue-500/40 dark:hover:bg-white/10"
          >
            <div>
              {/* Certificate Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-50 text-blue-600 shadow-2xs transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/15 dark:text-blue-400 dark:group-hover:bg-blue-500">
                <CheckCircle2 className="h-5 w-5" />
              </div>

              {/* Year */}
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-gray-400">
                {certification.year}
              </p>

              {/* Title */}
              <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                {certification.title}
              </h3>

              {/* Issuer */}
              <p className="mt-1.5 text-sm font-medium text-slate-500 dark:text-gray-400">
                {certification.issuer}
              </p>
            </div>

            {/* View Certificate */}
            <div className="mt-7 pt-4 border-t border-slate-100 dark:border-white/5">
              <a
                href={certification.certificate}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/30 bg-blue-50/50 px-4 py-2 text-xs font-semibold text-blue-600 transition-all duration-300 hover:border-blue-500 hover:bg-blue-600 hover:text-white hover:shadow-md hover:shadow-blue-500/20 dark:bg-transparent dark:text-blue-400 dark:hover:bg-blue-500 dark:hover:text-white"
              >
                <span>View Certificate</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
