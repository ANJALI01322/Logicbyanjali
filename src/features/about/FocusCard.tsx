import { CheckCircle2 } from "lucide-react";

interface FocusCardProps {
  title: string;
}

export default function FocusCard({
  title,
}: FocusCardProps) {
  return (
    <div className="group flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/70 p-4 shadow-2xs backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-white hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:shadow-none dark:hover:border-blue-400/40 dark:hover:bg-white/10">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-200 group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/10 dark:text-blue-400 dark:group-hover:bg-blue-500">
        <CheckCircle2 className="h-4 w-4" />
      </div>

      <h4 className="text-sm font-semibold text-slate-800 transition-colors duration-200 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-300">
        {title}
      </h4>
    </div>
  );
}
