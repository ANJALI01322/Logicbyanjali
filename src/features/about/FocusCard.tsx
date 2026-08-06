interface FocusCardProps {
  title: string;
}

export default function FocusCard({
  title,
}: FocusCardProps) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-blue-500/40 hover:bg-white/10 hover:-translate-y-1">

      <div className="flex items-center gap-3">

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
          ✓
        </div>

        <h3 className="font-medium text-white">
          {title}
        </h3>

      </div>

    </div>
  );
}