"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10">
      {/* Soft background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-12">

        {/* Main Footer */}
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          {/* Brand */}
          <div className="text-center md:text-left">
            <Link
              href="/"
              className="text-xl font-semibold tracking-tight text-white transition duration-300 hover:text-blue-400"
            >
              Logic<span className="text-blue-400">By</span>Anjali
            </Link>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              Building thoughtful software with AI, full-stack development,
              and creativity.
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
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-400"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 .7a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 011.2-3.3c-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.3a11.7 11.7 0 016.2 0C18 5.9 19 6.2 19 6.2c.6 1.7.2 3 .1 3.3a4.7 4.7 0 011.2 3.3c0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0012 .7z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/anjali-kumari-b6946a272/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-400"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M6.5 8.5A2.5 2.5 0 106.5 3a2.5 2.5 0 000 5.5zM4 10h5v10H4V10zm7.5 0h4.8v1.4h.1c.7-1.1 2-1.9 4-1.9 4.3 0 5.1 2.8 5.1 6.4V20h-5v-3.7c0-.9 0-2.1-1.3-2.1-1.3 0-1.5 1-1.5 2V20h-5V10z" />
              </svg>
            </a>

            {/* Email */}
            <a
              href="mailto:anjalikumari8864038@gmail.com"
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-400"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 7l9 6 9-6"
                />
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                />
              </svg>
            </a>

          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">

          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} Anjali Kumari. All rights reserved.
          </p>

          <p className="text-xs text-gray-600">
            Designed & Engineered with{" "}
            <span className="text-gray-400">
              Next.js + TypeScript + Tailwind CSS
            </span>
          </p>

        </div>

      </div>
    </footer>
  );
}