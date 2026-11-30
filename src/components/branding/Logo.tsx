import Monogram from "./Monogram";

export default function Logo() {
  return (
    <div className="flex items-center gap-3.5">
      <Monogram size={44} />

      <div>
        <h2 className="text-lg font-bold tracking-tight text-slate-900 transition-colors duration-300 dark:text-white">
          Logic<span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400">By</span>Anjali
        </h2>

        <p className="text-xs font-medium text-slate-500 transition-colors duration-300 dark:text-gray-400">
          Software with Purpose
        </p>
      </div>
    </div>
  );
}
