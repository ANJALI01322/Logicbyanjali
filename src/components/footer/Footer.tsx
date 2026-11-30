"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/branding";

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200/80 bg-white/50 backdrop-blur-md transition-colors duration-300 dark:border-amber-500/15 dark:bg-transparent overflow-hidden w-full max-w-full">
      {/* Soft background glow in brand tones */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-[300px] sm:w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-900/15 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-12">
        {/* Main Footer */}
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          {/* Brand */}
          <div className="text-center md:text-left">
            <Link
              href="/"
              className="inline-block transition duration-300 hover:opacity-90"
            >
              <Logo />
            </Link>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-gray-400">
              Building thoughtful, high-performance software with Next.js, AI, and scalable cloud engineering.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {/* GitHub */}
            <a
              href="https://github.com/ANJALI01322"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:text-amber-600 dark:border-amber-500/20 dark:bg-white/[0.03] dark:text-gray-400 dark:hover:border-amber-400/50 dark:hover:text-amber-300"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .7a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 011.2-3.3c-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.3a11.7 11.7 0 016.2 0C18 5.9 19 6.2 19 6.2c.6 1.7.2 3 .1 3.3a4.7 4.7 0 011.2 3.3c0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0012 .7z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/anjali-kumari-b6946a272/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:text-amber-600 dark:border-amber-500/20 dark:bg-white/[0.03] dark:text-gray-400 dark:hover:border-amber-400/50 dark:hover:text-amber-300"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.5 8.5A2.5 2.5 0 106.5 3a2.5 2.5 0 000 5.5zM4 10h5v10H4V10zm7.5 0h4.8v1.4h.1c.7-1.1 2-1.9 4-1.9 4.3 0 5.1 2.8 5.1 6.4V20h-5v-3.7c0-.9 0-2.1-1.3-2.1-1.3 0-1.5 1-1.5 2V20h-5V10z" />
              </svg>
            </a>

            {/* Email */}
            <a
              href="mailto:anjalikumari8864038@gmail.com"
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:text-amber-600 dark:border-amber-500/20 dark:bg-white/[0.03] dark:text-gray-400 dark:hover:border-amber-400/50 dark:hover:text-amber-300"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
          <p className="text-xs text-slate-500 dark:text-gray-400">
            © {new Date().getFullYear()} Anjali Kumari. All rights reserved.
          </p>

          <p className="text-xs text-slate-500 dark:text-gray-400">
            Designed & Engineered with{" "}
            <span className="font-semibold text-slate-700 dark:text-amber-200/80">
              Next.js 16 • React 19 • TypeScript • Tailwind CSS
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
