"use client";

import { FormEvent } from "react";
import { motion } from "framer-motion";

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
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[120px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
        className="relative rounded-[2rem] border border-white/10 bg-white/[0.03] px-6 py-16 text-center shadow-2xl transition duration-500 hover:border-white/20 sm:px-12 lg:px-20"
      >
        {/* Top Line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-8 h-px w-20 bg-gradient-to-r from-transparent via-blue-400 to-transparent"
        />

        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-400"
        >
          Get In Touch
        </motion.p>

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
          className="mx-auto mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          <span className="block">
            Let&apos;s build something
          </span>

          <motion.span
            initial={{
              opacity: 0,
              y: 25,
              filter: "blur(8px)",
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              delay: 0.35,
              ease: "easeOut",
            }}
            className="mt-2 block"
          >
            <motion.span
              animate={{
                opacity: [0.75, 1, 0.75],
                textShadow: [
                  "0 0 0px rgba(96,165,250,0)",
                  "0 0 18px rgba(96,165,250,0.25)",
                  "0 0 0px rgba(96,165,250,0)",
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="bg-gradient-to-r from-blue-400 via-violet-400 to-blue-400 bg-clip-text text-transparent"
            >
              meaningful together
            </motion.span>

            <motion.span
              initial={{
                opacity: 0,
                scale: 0.4,
                rotate: -30,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                rotate: 0,
              }}
              animate={{
                opacity: [0.7, 1, 0.7],
                scale: [1, 1.12, 1],
              }}
              viewport={{ once: true }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="ml-2 inline-block bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent"
            >
              ✦
            </motion.span>
          </motion.span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: 0.55,
          }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400"
        >
          I&apos;m currently open to software engineering,
          full-stack development, interesting projects, and
          new opportunities. Whether you have an opportunity,
          a question, or simply want to connect, I&apos;d be happy
          to hear from you.
        </motion.p>

        {/* Main Contact Area */}
        <div className="mt-14 grid gap-10 text-left lg:grid-cols-[0.8fr_1.2fr]">

          {/* Left - Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-3xl border border-white/10 bg-white/[0.02] p-7 sm:p-8"
          >
            <h3 className="text-2xl font-semibold text-white">
              Contact Information
            </h3>

            {/* Email */}
            <a
              href="mailto:anjalikumari8864038@gmail.com"
              className="group mt-8 flex items-center gap-4"
            >
              <span
                className="
                  flex h-14 w-14 shrink-0 items-center justify-center
                  rounded-full
                  bg-blue-500/10
                  text-blue-400
                  transition-all duration-300
                  group-hover:bg-blue-500/20
                  group-hover:scale-105
                "
              >
                <svg
                  className="h-6 w-6"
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
              </span>

              <div>
                <p className="text-sm text-blue-300">
                  Email
                </p>

                <p className="mt-1 break-all text-base font-medium text-white transition group-hover:text-blue-300">
                  anjalikumari8864038@gmail.com
                </p>
              </div>
            </a>

            {/* Location */}
            <div className="mt-7 flex items-center gap-4">
              <span
                className="
                  flex h-14 w-14 shrink-0 items-center justify-center
                  rounded-full
                  bg-violet-500/10
                  text-violet-400
                "
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 21s7-4.5 7-10a7 7 0 10-14 0c0 5.5 7 10 7 10z"
                  />
                  <circle cx="12" cy="11" r="2.2" />
                </svg>
              </span>

              <div>
                <p className="text-sm text-violet-300">
                  Location
                </p>

                <p className="mt-1 text-base font-medium text-white">
                  Jamshedpur, Jharkhand, India
                </p>
              </div>
            </div>

            {/* Connect */}
            <div className="mt-16">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-300">
                Connect With Me
              </p>

              <div className="mt-5 flex flex-wrap gap-4">

                {/* GitHub */}
                <a
                  href="https://github.com/ANJALI01322"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-400"
                >
                  <svg
                    className="h-5 w-5 transition duration-300 group-hover:scale-110"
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
                  className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-400"
                >
                  <svg
                    className="h-5 w-5 transition duration-300 group-hover:scale-110"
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
                  className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-400"
                >
                  <svg
                    className="h-5 w-5 transition duration-300 group-hover:scale-110"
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

                {/* LeetCode */}
                <a
                  href="https://leetcode.com/u/Anjali0313/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-400"
                >
                  <svg
                    className="h-5 w-5 transition duration-300 group-hover:scale-110"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14.5 4.5l-5 5 5 5" />
                    <path d="M9.5 14.5l-3-3 3-3" />
                    <path d="M15.5 8.5l3 3-3 3" />
                    <path d="M12 20h7" />
                  </svg>
                </a>

              </div>
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-8"
          >
            <form onSubmit={handleSubmit}>

              {/* Name + Email */}
              <div className="grid gap-6 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="name"
                    className="text-sm font-semibold text-gray-300"
                  >
                    Your Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="
                      mt-3 w-full rounded-xl
                      border border-white/10
                      bg-[#080D1D]
                      px-4 py-4
                      text-sm text-white
                      outline-none
                      placeholder:text-gray-600
                      transition-all duration-300
                      focus:border-blue-400/50
                      focus:bg-[#0A1024]
                      focus:ring-2
                      focus:ring-blue-500/10
                    "
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="text-sm font-semibold text-gray-300"
                  >
                    Your Email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Enter your email"
                    className="
                      mt-3 w-full rounded-xl
                      border border-white/10
                      bg-[#080D1D]
                      px-4 py-4
                      text-sm text-white
                      outline-none
                      placeholder:text-gray-600
                      transition-all duration-300
                      focus:border-blue-400/50
                      focus:bg-[#0A1024]
                      focus:ring-2
                      focus:ring-blue-500/10
                    "
                  />
                </div>

              </div>

              {/* Message */}
              <div className="mt-6">
                <label
                  htmlFor="message"
                  className="text-sm font-semibold text-gray-300"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={7}
                  placeholder="Tell me a little about your project, opportunity, or idea..."
                  className="
                    mt-3 w-full resize-none rounded-xl
                    border border-white/10
                    bg-[#080D1D]
                    px-4 py-4
                    text-sm text-white
                    outline-none
                    placeholder:text-gray-600
                    transition-all duration-300
                    focus:border-blue-400/50
                    focus:bg-[#0A1024]
                    focus:ring-2
                    focus:ring-blue-500/10
                  "
                />
              </div>

              {/* Send Button */}
              <button
                type="submit"
                className="
                  mt-7 inline-flex
                  items-center gap-3
                  rounded-xl
                  bg-gradient-to-r
                  from-blue-500
                  to-violet-500
                  px-7 py-4
                  text-sm font-semibold
                  text-white
                  shadow-lg
                  shadow-blue-500/20
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-blue-500/30
                "
              >
                Send Message

                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M22 2L11 13"
                  />

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M22 2l-7 20-4-9-9-4 20-7z"
                  />
                </svg>
              </button>

            </form>
          </motion.div>

        </div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.85,
          }}
          className="mx-auto mt-12 h-px max-w-md bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />

        {/* Bottom Text */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: 0.95,
          }}
          className="mt-6 text-sm text-gray-500 transition duration-300 hover:text-gray-400"
        >
          Open to software engineering opportunities and meaningful projects.
        </motion.p>

      </motion.div>
    </section>
  );
}