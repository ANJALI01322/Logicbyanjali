"use client";

import { FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, MessageSquareCode } from "lucide-react";

export default function Contact() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const message = String(formData.get("message") || "");

    const subject = `Engineering Inquiry from ${name}`;

    const body = `
Hello Anjali,

Name: ${name}
Email: ${email}

Message:
${message}
    `.trim();

    window.location.href = `mailto:anjalikumari8864038@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-7xl overflow-hidden px-6 py-32"
    >
      {/* Background Soft Radial Glow */}
      <motion.div
        animate={{
          opacity: [0.2, 0.35, 0.2],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-transparent blur-[140px]"
      />

      <div className="relative rounded-[36px] border border-slate-200/90 bg-white/85 px-6 py-16 text-center shadow-[0_20px_70px_rgba(15,23,42,0.06)] backdrop-blur-2xl transition duration-500 dark:border-white/10 dark:bg-[#0A0E1A]/85 dark:shadow-2xl sm:px-12 lg:px-20">
        {/* Top Accent Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700 shadow-2xs backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
          <MessageSquareCode className="h-3.5 w-3.5 text-indigo-500" />
          <span className="font-mono text-[11px]">Initiate Discussion</span>
        </div>

        {/* Heading */}
        <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-black tracking-tight text-slate-900 transition-colors duration-300 sm:text-5xl lg:text-6xl dark:text-white">
          Let&apos;s engineer something{" "}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-300 dark:to-cyan-300">
            exceptional.
          </span>
        </h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 transition-colors duration-300 sm:text-lg dark:text-slate-300">
          Currently open to full-stack engineering roles, distributed systems projects,
          and impactful engineering collaborations.
        </p>

        {/* Contact Layout */}
        <div className="mt-14 grid gap-8 text-left lg:grid-cols-[0.8fr_1.2fr]">

          {/* Left - Direct Info */}
          <div className="rounded-3xl border border-slate-200/80 bg-slate-50/80 p-7 sm:p-8 dark:border-white/10 dark:bg-[#060810]/70">
            <h3 className="text-xl font-bold text-slate-900 transition-colors duration-300 dark:text-white">
              Direct Channels
            </h3>

            {/* Email Channel */}
            <a
              href="mailto:anjalikumari8864038@gmail.com"
              className="group mt-7 flex items-center gap-4"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-50 text-indigo-600 shadow-2xs transition-all duration-300 group-hover:scale-105 group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/15 dark:text-indigo-400 dark:group-hover:bg-indigo-500">
                <Mail className="h-5 w-5" />
              </span>

              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Primary Email
                </p>
                <p className="mt-0.5 break-all text-sm font-semibold text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-300">
                  anjalikumari8864038@gmail.com
                </p>
              </div>
            </a>

            {/* Location Channel */}
            <div className="mt-6 flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-50 text-purple-600 shadow-2xs dark:bg-purple-500/15 dark:text-purple-400">
                <MapPin className="h-5 w-5" />
              </span>

              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                  Base Location
                </p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                  Jamshedpur, Jharkhand, India
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10 border-t border-slate-200/80 pt-6 dark:border-white/10">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Developer Profiles
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                {/* GitHub */}
                <a
                  href="https://github.com/ANJALI01322"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .7a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 011.2-3.3c-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.3a11.7 11.7 0 016.2 0C18 5.9 19 6.2 19 6.2c.6 1.7.2 3 .1 3.3a4.7 4.7 0 011.2 3.3c0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0012 .7z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/anjali-kumari-b6946a272/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.5 8.5A2.5 2.5 0 106.5 3a2.5 2.5 0 000 5.5zM4 10h5v10H4V10zm7.5 0h4.8v1.4h.1c.7-1.1 2-1.9 4-1.9 4.3 0 5.1 2.8 5.1 6.4V20h-5v-3.7c0-.9 0-2.1-1.3-2.1-1.3 0-1.5 1-1.5 2V20h-5V10z" />
                  </svg>
                </a>

                {/* LeetCode */}
                <a
                  href="https://leetcode.com/u/Anjali0313/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.5 4.5l-5 5 5 5" />
                    <path d="M9.5 14.5l-3-3 3-3" />
                    <path d="M15.5 8.5l3 3-3 3" />
                    <path d="M12 20h7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-xs dark:border-white/10 dark:bg-[#060810]/70 dark:shadow-none">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Sender Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Alex Mercer"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-[#090D18] dark:text-white dark:placeholder:text-slate-600 dark:focus:bg-[#0D1322]"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Sender Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-[#090D18] dark:text-white dark:placeholder:text-slate-600 dark:focus:bg-[#0D1322]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Message / Project Specs
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell me about your team, tech requirements, or project vision..."
                  className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-[#090D18] dark:text-white dark:placeholder:text-slate-600 dark:focus:bg-[#0D1322]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-7 py-3.5 font-mono text-xs font-bold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-indigo-500 hover:to-purple-500 hover:shadow-xl hover:shadow-indigo-500/35 active:scale-95"
              >
                <span>Transmit Message</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
