interface MonogramProps {
  size?: number;
}

export default function Monogram({
  size = 72,
}: MonogramProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
      }}
      className="group relative flex items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:border-blue-400 hover:shadow-md dark:border-white/10 dark:bg-[#0B1120] dark:shadow-none dark:hover:border-blue-400/40"
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/15 via-transparent to-indigo-500/10 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Border Glow */}
      <div className="absolute inset-[1px] rounded-2xl border border-slate-100 dark:border-white/5" />

      {/* Letters */}
      <div className="relative flex items-center font-black">
        <span className="text-[44%] tracking-tight text-slate-900 transition-colors duration-300 dark:text-white">
          A
        </span>

        <span className="-ml-0.5 text-[44%] tracking-tight text-blue-600 transition-colors duration-300 dark:text-blue-400">
          K
        </span>
      </div>
    </div>
  );
}
