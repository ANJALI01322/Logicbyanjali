"use client";

import { FormEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, MessageSquareCode, ShieldCheck } from "lucide-react";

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
      className="relative mx-auto max-w-7xl overflow-hidden px-4 sm:px-6 py-10 sm:py-14 lg:py-16 w-full max-w-full"
    >
      {/* Background Soft Radial Glow in Wine & Amber */}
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
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-rose-900/15 via-amber-600/10 to-transparent blur-[140px]"
      />

      <div className="relative rounded-[28px] sm:rounded-[36px] border border-amber-500/20 bg-white/90 px-5 py-10 text-center shadow-[0_20px_70px_rgba(24,17,20,0.06)] backdrop-blur-2xl transition duration-500 dark:border-amber-500/20 dark:bg-[#120B10]/90 dark:shadow-2xl sm:px-12 lg:px-20 overflow-hidden">
        {/* Majestic Signature Brand Watermark ('A' Namaste Emblem behind Text) */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none flex items-center justify-center">
          <div className="absolute h-[320px] w-[320px] sm:h-[480px] sm:w-[480px] rounded-full bg-gradient-to-tr from-rose-900/20 via-amber-600/15 to-transparent blur-[100px]" />
          <div className="relative h-[260px] w-[260px] sm:h-[400px] sm:w-[400px] max-w-[85vw] max-h-[85vw] opacity-[0.16] sm:opacity-[0.20] dark:opacity-[0.22] dark:sm:opacity-[0.26] transition-opacity duration-500">
            <Image
              src="/brand/logo-icon.png"
              alt=""
              aria-hidden="true"
              fill
              className="object-contain filter drop-shadow-[0_0_60px_rgba(217,119,6,0.45)]"
            />
          </div>
        </div>

        {/* Top Accent Pill */}
        <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-200 shadow-2xs backdrop-blur-md">
          <MessageSquareCode className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
          <span className="font-mono text-[11px]">Initiate Discussion</span>
        </div>

        {/* Heading */}
        <h2 className="relative z-10 mx-auto mt-6 max-w-4xl text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white">
          Let&apos;s engineer something{" "}
          <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-rose-700 dark:from-amber-200 dark:via-amber-300 dark:to-rose-400 bg-clip-text text-transparent">
            exceptional.
          </span>
        </h2>

        {/* Description */}
        <p className="relative z-10 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 transition-colors duration-300 sm:text-lg dark:text-slate-300">
          Currently open to full-stack engineering roles, distributed systems projects,
          and impactful engineering collaborations.
        </p>

        {/* Contact Layout */}
        <div className="relative z-10 mt-14 grid gap-8 text-left lg:grid-cols-[0.8fr_1.2fr]">

          {/* Left - Direct Info */}
          <div className="rounded-3xl border border-amber-500/15 bg-slate-50/80 p-7 sm:p-8 dark:border-amber-500/15 dark:bg-[#0A0609]/70">
            <h3 className="text-xl font-bold text-slate-900 transition-colors duration-300 dark:text-white">
              Direct Channels
            </h3>

            {/* Email Channel */}
            <a
              href="mailto:anjalikumari8864038@gmail.com"
              className="group mt-7 flex items-center gap-4"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-500/10 text-amber-400 shadow-2xs transition-all duration-300 group-hover:scale-105 group-hover:bg-[#781834] group-hover:text-amber-100 dark:bg-amber-500/15 dark:text-amber-300 dark:group-hover:bg-[#781834]">
                <Mail className="h-5 w-5" />
              </span>

              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Primary Email
                </p>
                <p className="mt-0.5 break-all text-sm font-semibold text-slate-900 transition group-hover:text-amber-600 dark:text-white dark:group-hover:text-amber-300">
                  anjalikumari8864038@gmail.com
                </p>
              </div>
            </a>

            {/* Location Channel */}
            <div className="mt-6 flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-500/10 text-amber-400 shadow-2xs dark:bg-amber-500/15 dark:text-amber-300">
                <MapPin className="h-5 w-5" />
              </span>

              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Base Location
                </p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                  Jamshedpur, Jharkhand, India
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10 border-t border-amber-500/15 pt-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-200/60 dark:text-amber-200/60">
                Developer Profiles
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                {/* GitHub */}
                <a
                  href="https://github.com/ANJALI01322"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/20 bg-white text-slate-700 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:text-amber-600 dark:border-amber-500/20 dark:bg-white/5 dark:text-slate-300 dark:hover:border-amber-400/40 dark:hover:text-amber-300"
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
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/20 bg-white text-slate-700 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:text-amber-600 dark:border-amber-500/20 dark:bg-white/5 dark:text-slate-300 dark:hover:border-amber-400/40 dark:hover:text-amber-300"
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
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/20 bg-white text-slate-700 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:text-amber-600 dark:border-amber-500/20 dark:bg-white/5 dark:text-slate-300 dark:hover:border-amber-400/40 dark:hover:text-amber-300"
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

            {/* Signature Brand Seal & Credential Stamp */}
            <div className="mt-8 rounded-2xl border border-amber-500/20 bg-white/90 dark:bg-[#140C12]/90 p-4 shadow-xs backdrop-blur-xl flex items-center gap-3.5">
              <div className="relative h-14 w-14 shrink-0 rounded-xl bg-gradient-to-tr from-[#781834] via-[#D4AF37] to-[#9E1B3E] p-[1.5px] shadow-md shadow-rose-950/20">
                <div className="h-full w-full rounded-[10px] bg-white dark:bg-[#0B0609] p-1 flex items-center justify-center overflow-hidden">
                  <Image
                    src="/brand/logo-icon.png"
                    alt="LogicByAnjali Emblem"
                    width={50}
                    height={50}
                    className="h-full w-full object-contain filter drop-shadow-[0_1px_4px_rgba(217,119,6,0.3)]"
                  />
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-amber-700 dark:text-amber-300">
                    Official Brand Seal
                  </span>
                  <span className="h-1 w-1 rounded-full bg-amber-400" />
                </div>
                <p className="font-bold text-xs text-slate-900 dark:text-white truncate">
                  LogicByAnjali • Software Engineering
                </p>
                <p className="font-mono text-[9.5px] text-slate-500 dark:text-slate-400 truncate">
                  Precision • Purpose • Performance
                </p>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="rounded-3xl border border-amber-500/15 bg-white p-7 sm:p-8 shadow-xs dark:border-amber-500/15 dark:bg-[#0A0609]/70 dark:shadow-none">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-amber-100">
                    Sender Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Alex Mercer"
                    className="mt-2 w-full rounded-xl border border-amber-500/20 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-500/20 dark:border-amber-500/20 dark:bg-[#140C12] dark:text-white dark:placeholder:text-slate-600 dark:focus:bg-[#1A0F17]"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-amber-100">
                    Sender Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    className="mt-2 w-full rounded-xl border border-amber-500/20 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-500/20 dark:border-amber-500/20 dark:bg-[#140C12] dark:text-white dark:placeholder:text-slate-600 dark:focus:bg-[#1A0F17]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-amber-100">
                  Message / Project Specs
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell me about your team, tech requirements, or project vision..."
                  className="mt-2 w-full resize-none rounded-xl border border-amber-500/20 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-500/20 dark:border-amber-500/20 dark:bg-[#140C12] dark:text-white dark:placeholder:text-slate-600 dark:focus:bg-[#1A0F17]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#781834] via-[#9E1B3E] to-[#92400E] px-7 py-3.5 font-mono text-xs font-bold text-white shadow-lg shadow-rose-950/40 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#8C1D3D] hover:to-[#A14710] hover:shadow-xl hover:shadow-amber-600/30 active:scale-95 border border-amber-400/25"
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
