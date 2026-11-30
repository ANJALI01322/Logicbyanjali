import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  target?: string;
  rel?: string;
  className?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  target,
  rel,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      className={`group relative inline-flex items-center justify-center gap-2 rounded-xl px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${
        variant === "primary"
          ? "bg-gradient-to-r from-[#781834] via-[#9E1B3E] to-[#92400E] text-white shadow-lg shadow-rose-950/40 hover:from-[#8C1D3D] hover:to-[#A14710] hover:shadow-amber-600/30 border border-amber-400/25"
          : "border border-amber-500/25 bg-white/80 text-slate-700 shadow-sm hover:border-amber-400 hover:bg-amber-50/50 hover:text-slate-900 dark:border-amber-500/20 dark:bg-white/5 dark:text-amber-100 dark:hover:border-amber-400/40 dark:hover:bg-amber-500/10 dark:hover:text-white"
      } ${className}`}
    >
      {children}
    </Link>
  );
}
