"use client";

import { FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Sparkles } from "lucide-react";

export default function Contact() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const message = String(formData.get("message") || "");

    const subject = `Portfolio Contact from ${name}`;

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
      {/* Background Glow */}
      <motion.div
        animate={{
          opacity: [0.25, 0.45, 0.25],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[130px] dark:bg-blue-600/15"
      />

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
        className="relative rounded-[2.5rem] border border-slate-200/90 bg-white/80 px-6 py-16 text-center shadow-[0_20px_70px_rgba(15,23,42,0.06)] backdrop-blur-2xl transition duration-500 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-2xl sm:px-12 lg:px-20"
      >
        {/* Top Accent Line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-8 h-px w-20 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
        />

        {/* Label */}
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 backdrop-blur-md dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400">
          <Sparkles className="h-3 w-3" />
          <span>Get In Touch</span>
        </div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.15,
            ease: "easeOut",
          }}
          className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-slate-900 transition-colors duration-300 sm:text-5xl lg:text-6xl dark:text-white"
        >
          <span className="block">
            Let&apos;s build something
          </span>

          <span className="mt-2 block bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-300 dark:to-cyan-300">
            meaningful together ✦
          </span>
        </motion.h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 transition-colors duration-300 sm:text-lg dark:text-gray-300">
          I&apos;m currently open to full-stack engineering roles, ambitious projects,
          and collaborative opportunities. Whether you have an open position or just want to connect,
          I&apos;d love to hear from you.
        </p>

        {/* Main Contact Grid */}
        <div className="mt-14 grid gap-8 text-left lg:grid-cols-[0.8fr_1.2fr]">

          {/* Left - Contact Information */}
          <div className="rounded-3xl border border-slate-200/80 bg-slate-50/80 p-7 sm:p-8 dark:border-white/10 dark:bg-white/[0.02]">
            <h3 className="text-xl font-bold text-slate-900 transition-colors duration-300 dark:text-white">
              Contact Information
            </h3>

            {/* Email Link */}
            <a
              href="mailto:anjalikumari8864038@gmail.com"
              className="group mt-7 flex items-center gap-4"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-50 text-blue-600 shadow-2xs transition-all duration-300 group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/10 dark:text-blue-400 dark:group-hover:bg-blue-500">
                <Mail className="h-5 w-5" />
              </span>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Email
                </p>
                <p className="mt-0.5 break-all text-sm font-semibold text-slate-900 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-300">
                  anjalikumari8864038@gmail.com
                </p>
              </div>
            </a>

            {/* Location */}
            <div className="mt-6 flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-50 text-indigo-600 shadow-2xs dark:bg-violet-500/10 dark:text-violet-400">
                <MapPin className="h-5 w-5" />
              </span>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-violet-400">
                  Location
                </p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                  Jamshedpur, Jharkhand, India
                </p>
              </div>
            </div>

            {/* Social Connect Icons */}
            <div className="mt-10 border-t border-slate-200/80 pt-6 dark:border-white/10">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-gray-400">
                Connect Directly
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                {/* GitHub */}
                <a
                  href="https://github.com/ANJALI01322"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:border-blue-400/40 dark:hover:text-blue-300"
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
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:border-blue-400/40 dark:hover:text-blue-300"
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
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:border-blue-400/40 dark:hover:text-blue-300"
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
          <div className="rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-gray-300">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Sarah Connor"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-white/10 dark:bg-[#080D1D] dark:text-white dark:placeholder:text-gray-600 dark:focus:bg-[#0A1024]"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-gray-300">
                    Your Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="sarah@example.com"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-white/10 dark:bg-[#080D1D] dark:text-white dark:placeholder:text-gray-600 dark:focus:bg-[#0A1024]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-gray-300">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell me about your role, project, or idea..."
                  className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-white/10 dark:bg-[#080D1D] dark:text-white dark:placeholder:text-gray-600 dark:focus:bg-[#0A1024]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500 hover:shadow-xl hover:shadow-blue-500/35"
              >
                <span>Send Direct Message</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

        </div>

      </motion.div>
    </section>
  );
}
