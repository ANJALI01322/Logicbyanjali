import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  Layers3,
  Server,
  Settings2,
} from "lucide-react";

interface TechStackCardProps {
  title: string;
  skills: string[];
}

const iconMap: Record<string, React.ElementType> = {
  Frontend: Globe,
  Backend: Server,
  "Data & Databases": Database,
  "AI & Cloud": BrainCircuit,
  "Engineering Tools": Settings2,
  "Core Computer Science": Code2,
};

export default function TechStackCard({
  title,
  skills,
}: TechStackCardProps) {
  const Icon = iconMap[title] ?? Layers3;

  return (
    <div
      className="
        group relative overflow-hidden rounded-[24px]
        border border-slate-200/90 bg-white/80
        p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)]
        backdrop-blur-xl transition-all duration-500
        hover:-translate-y-1 hover:border-blue-400
        hover:shadow-[0_20px_50px_rgba(59,130,246,0.12)]
        dark:border-white/10 dark:bg-white/[0.04]
        dark:shadow-none dark:hover:border-blue-400/40
        dark:hover:bg-white/[0.07] dark:hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)]
      "
    >
      {/* Ambient Radial Accent */}
      <div
        className="
          pointer-events-none absolute -right-16 -top-16
          h-36 w-36 rounded-full bg-blue-500/10 blur-3xl
          transition-all duration-500 group-hover:bg-blue-500/20
        "
      />

      <div className="relative">
        {/* Category Header */}
        <div className="flex items-center gap-3.5">
          <div
            className="
              flex h-11 w-11 shrink-0
              items-center justify-center rounded-xl
              border border-blue-400/30 bg-blue-50
              text-blue-600 transition-all duration-300
              group-hover:border-blue-400 group-hover:bg-blue-600 group-hover:text-white
              dark:bg-blue-500/10 dark:text-blue-400
              dark:group-hover:bg-blue-500 dark:group-hover:text-white
            "
          >
            <Icon size={20} strokeWidth={2} />
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 transition-colors duration-300 dark:text-white">
              {title}
            </h3>

            <div className="mt-0.5 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400">
                Core Stack
              </span>
            </div>
          </div>
        </div>

        {/* Skill Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="
                rounded-lg border border-slate-200/80
                bg-slate-50 px-3 py-1.5 text-xs font-semibold
                text-slate-700 transition-all duration-300
                hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600
                dark:border-white/10 dark:bg-[#050816]/70 dark:text-gray-300
                dark:hover:border-blue-400/40 dark:hover:bg-blue-500/10 dark:hover:text-blue-300
              "
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
