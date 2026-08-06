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
      className="group relative flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0B1120] transition-all duration-500 hover:border-blue-400/40"
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-cyan-400/10 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Border Glow */}
      <div className="absolute inset-[1px] rounded-2xl border border-white/5" />

      {/* Letters */}
      <div className="relative flex items-center">
        <span className="text-[42%] font-black tracking-tight text-white">
          A
        </span>

        <span className="-ml-1 text-[42%] font-black tracking-tight text-blue-400">
          S
        </span>
      </div>
    </div>
  );
}