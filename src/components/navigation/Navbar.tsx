"use client";

import Link from "next/link";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Journal", href: "#journal" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Brand */}

        <Link href="/" className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-500/40 bg-white/5 text-lg font-semibold text-white">
            AS
          </div>

          <div>
            <h2 className="text-sm tracking-[0.45em] text-white uppercase">
              LogicByAnjali
            </h2>
          </div>

        </Link>

        {/* Navigation */}

        <nav className="hidden items-center gap-10 md:flex">

          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-gray-300 transition duration-300 hover:text-white"
            >
              {item.label}
            </Link>
          ))}

        </nav>

        {/* Resume */}

        <button className="rounded-xl border border-blue-500 px-5 py-2 text-sm text-blue-400 transition hover:bg-blue-500 hover:text-white">
          Resume
        </button>

      </div>
    </header>
  );
}