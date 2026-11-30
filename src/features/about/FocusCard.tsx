import { CheckCircle2 } from "lucide-react";

interface FocusCardProps {
  title: string;
}

export default function FocusCard({
  title,
}: FocusCardProps) {
  return (
    <div className="group flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/80 p-4 shadow-2xs backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:bg-white hover:shadow-md dark:border-white/10 dark:bg-[#0A0E1A]/80 dark:shadow-none dark:hover:border-indigo-400/40 dark:hover:bg-[#0E1424]">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors duration-200 group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/15 dark:text-indigo-400 dark:group-hover:bg-indigo-500">
        <CheckCircle2 className="h-4 w-4" />
      </div>

      <h4 className="text-xs font-bold text-slate-800 transition-colors duration-200 group-hover:text-indigo-600 dark:text-slate-200 dark:group-hover:text-indigo-300">
        {title}
      </h4>
    </div>
  );
}
