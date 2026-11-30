"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/branding";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Deployments", href: "#work" },
  { label: "Tech Radar", href: "#tech-stack" },
  { label: "Journey", href: "#journey" },
  { label: "Credentials", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-amber-500/15 bg-[#FAF7F2]/90 dark:bg-[#0C080B]/85 backdrop-blur-2xl transition-colors duration-300 w-full max-w-full overflow-hidden">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">

        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="transition duration-300 hover:opacity-90 shrink-0"
        >
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-amber-500/20 bg-white/70 dark:bg-white/[0.03] px-3 py-1.5 backdrop-blur-xl md:flex shadow-2xs">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative rounded-full px-4 py-1.5 font-mono text-xs font-semibold text-slate-700 transition duration-300 hover:bg-amber-500/10 hover:text-[#781834] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions (Theme Toggle + Resume) */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />

          <a
            href="/Anjali_kumariResume(0).pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-gradient-to-r from-[#781834] via-[#9E1B3E] to-[#92400E] px-5 py-2 font-mono text-xs font-bold text-white shadow-lg shadow-rose-950/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-amber-600/30 active:scale-95 border border-amber-400/25"
          >
            Resume.pdf
          </a>
        </div>

        {/* Mobile Menu & Theme Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/20 bg-white/80 dark:bg-white/5 text-slate-800 dark:text-white transition hover:border-amber-400"
          >
            <div className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-0.5 w-5 bg-current transition duration-300 ${
                  menuOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />

              <span
                className={`h-0.5 w-5 bg-current transition duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />

              <span
                className={`h-0.5 w-5 bg-current transition duration-300 ${
                  menuOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div
        className={`overflow-hidden border-t border-amber-500/15 bg-[#FAF7F2]/98 dark:bg-[#0C080B]/98 backdrop-blur-2xl transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-[500px] opacity-100 py-5" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col px-6">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              className="border-b border-amber-500/10 py-3 font-mono text-xs font-semibold text-slate-800 transition duration-300 hover:pl-2 hover:text-[#781834] dark:text-slate-200 dark:hover:text-amber-300"
            >
              {item.label}
            </Link>
          ))}

          {/* Mobile Resume */}
          <a
            href="/Anjali_kumariResume(0).pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="mt-5 rounded-xl bg-gradient-to-r from-[#781834] via-[#9E1B3E] to-[#92400E] px-5 py-3 text-center font-mono text-xs font-bold text-white shadow-lg shadow-rose-950/40 transition duration-300 border border-amber-400/25"
          >
            Download Resume.pdf
          </a>
        </nav>
      </div>
    </header>
  );
}
