import { CheckCircle2 } from "lucide-react";

interface FocusCardProps {
  title: string;
}

export default function FocusCard({
  title,
}: FocusCardProps) {
  return (
    <div className="group flex items-center gap-3 rounded-2xl border border-amber-500/15 bg-white/80 p-4 shadow-2xs backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:bg-white hover:shadow-md dark:border-amber-500/15 dark:bg-[#120B10]/80 dark:shadow-none dark:hover:border-amber-400/40 dark:hover:bg-[#1A0F17]">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 transition-colors duration-200 group-hover:bg-[#781834] group-hover:text-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:group-hover:bg-[#781834]">
        <CheckCircle2 className="h-4 w-4" />
      </div>

      <h4 className="text-xs font-bold text-slate-800 transition-colors duration-200 group-hover:text-amber-600 dark:text-slate-200 dark:group-hover:text-amber-300">
        {title}
      </h4>
    </div>
  );
}
