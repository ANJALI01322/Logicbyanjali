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
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080B13]/85 backdrop-blur-2xl transition-colors duration-300">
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
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 backdrop-blur-xl md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative rounded-full px-4 py-1.5 font-mono text-xs font-semibold text-slate-300 transition duration-300 hover:bg-white/10 hover:text-white"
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
            className="rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 px-5 py-2 font-mono text-xs font-bold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-indigo-500/40 active:scale-95"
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
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:border-indigo-400"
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
        className={`overflow-hidden border-t border-white/10 bg-[#080B13]/98 backdrop-blur-2xl transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col px-6 py-5">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              className="border-b border-white/5 py-3.5 font-mono text-xs font-semibold text-slate-300 transition duration-300 hover:pl-2 hover:text-indigo-400"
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
            className="mt-5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-3 text-center font-mono text-xs font-bold text-white shadow-lg shadow-indigo-500/25 transition duration-300"
          >
            Download Resume.pdf
          </a>
        </nav>
      </div>
    </header>
  );
}
