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
        group relative overflow-hidden rounded-2xl
        border border-white/10
        bg-white/[0.04]
        p-6
        transition-all duration-500
        hover:-translate-y-1
        hover:border-blue-400/30
        hover:bg-white/[0.07]
        hover:shadow-[0_20px_60px_rgba(37,99,235,0.12)]
      "
    >
      {/* Ambient Glow */}
      <div
        className="
          pointer-events-none absolute
          -right-16 -top-16
          h-36 w-36 rounded-full
          bg-blue-500/10
          blur-3xl
          transition-all duration-500
          group-hover:bg-blue-500/20
        "
      />

      <div className="relative">
        {/* Category Header */}
        <div className="flex items-center gap-4">
          <div
            className="
              flex h-11 w-11 shrink-0
              items-center justify-center
              rounded-xl
              border border-blue-400/20
              bg-blue-500/10
              text-blue-400
              transition-all duration-300
              group-hover:border-blue-400/40
              group-hover:bg-blue-500/15
              group-hover:text-blue-300
            "
          >
            <Icon size={21} strokeWidth={1.8} />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">
              {title}
            </h3>

            <div className="mt-1 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

              <span className="text-xs uppercase tracking-[0.18em] text-gray-500">
                Technologies
              </span>
            </div>
          </div>
        </div>

        {/* Technologies */}
        <div className="mt-6 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="
                rounded-lg
                border border-white/10
                bg-[#050816]/70
                px-3 py-2
                text-sm text-gray-400
                transition-all duration-300
                hover:border-blue-400/30
                hover:bg-blue-500/10
                hover:text-blue-300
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