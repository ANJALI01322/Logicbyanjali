"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/branding";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#work" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Journey", href: "#journey" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/70 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#050816]/80">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="transition duration-300 hover:opacity-90"
        >
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative text-sm font-medium text-slate-600 transition duration-300 hover:text-slate-900 dark:text-gray-400 dark:hover:text-white"
            >
              {item.label}

              {/* Animated hover underline */}
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 group-hover:w-full" />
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
            className="rounded-xl border border-blue-500/50 bg-blue-50/50 px-5 py-2 text-sm font-medium text-blue-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500 hover:bg-blue-600 hover:text-white hover:shadow-lg hover:shadow-blue-500/25 dark:bg-transparent dark:text-blue-400 dark:hover:bg-blue-500 dark:hover:text-white"
          >
            Resume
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
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-100/80 text-slate-700 transition hover:border-blue-400 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:border-blue-400/40 dark:hover:text-white"
          >
            <div className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-px w-5 bg-current transition duration-300 ${
                  menuOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />

              <span
                className={`h-px w-5 bg-current transition duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />

              <span
                className={`h-px w-5 bg-current transition duration-300 ${
                  menuOpen ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div
        className={`overflow-hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl transition-all duration-300 dark:border-white/10 dark:bg-[#050816]/95 md:hidden ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col px-6 py-5">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              className="border-b border-slate-100 py-3.5 text-sm font-medium text-slate-600 transition duration-300 hover:pl-2 hover:text-blue-600 dark:border-white/5 dark:text-gray-400 dark:hover:text-white"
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
            className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-center text-sm font-medium text-white shadow-md shadow-blue-500/20 transition duration-300 hover:bg-blue-500"
          >
            View Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
