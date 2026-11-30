"use client";

import { useTheme } from "@/context/ThemeContext";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`group relative flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 ${
        isDark
          ? "border-white/10 bg-white/5 text-amber-300 hover:border-amber-400/40 hover:bg-amber-400/10 hover:shadow-[0_0_15px_rgba(251,191,36,0.25)]"
          : "border-slate-300 bg-white text-indigo-600 shadow-sm hover:border-indigo-400 hover:bg-indigo-50 hover:shadow-[0_0_15px_rgba(99,102,241,0.25)]"
      } ${className}`}
    >
      <div className="relative h-5 w-5">
        <Sun
          className={`absolute inset-0 h-5 w-5 transition-all duration-500 ${
            isDark
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-90 scale-0 opacity-0"
          }`}
          strokeWidth={2}
        />
        <Moon
          className={`absolute inset-0 h-5 w-5 transition-all duration-500 ${
            isDark
              ? "-rotate-90 scale-0 opacity-0"
              : "rotate-0 scale-100 opacity-100"
          }`}
          strokeWidth={2}
        />
      </div>
    </button>
  );
}
