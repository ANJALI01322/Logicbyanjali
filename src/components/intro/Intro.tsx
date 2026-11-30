"use client";

import { useEffect, useState } from "react";
import BrandIcon from "@/components/branding/BrandIcon";

interface IntroProps {
  onComplete: () => void;
}

export default function Intro({ onComplete }: IntroProps) {
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Show name + subtitle shortly after intro starts
    const contentTimer = setTimeout(() => {
      setShowContent(true);
    }, 300);

    const duration = 3200;
    const start = Date.now();

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const value = Math.min((elapsed / duration) * 100, 100);

      setProgress(value);

      if (value >= 100) {
        clearInterval(timer);

        setTimeout(() => {
          setClosing(true);

          setTimeout(() => {
            onComplete();
          }, 500);
        }, 150);
      }
    }, 16);

    return () => {
      clearTimeout(contentTimer);
      clearInterval(timer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#050816] transition-all duration-500 ${
        closing
          ? "scale-[1.02] opacity-0"
          : "scale-100 opacity-100"
      }`}
    >
      {/* Main Ambient Glow */}
      <div
        className="
          pointer-events-none
          absolute left-1/2 top-1/2
          h-[420px] w-[420px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-blue-500/10
          blur-[120px]
        "
      />

      {/* Decorative Glow */}
      <div
        className="
          pointer-events-none
          absolute left-[20%] top-[30%]
          h-2 w-2
          animate-pulse
          rounded-full
          bg-blue-400/70
          shadow-[0_0_30px_8px_rgba(59,130,246,0.15)]
        "
      />

      <div className="relative flex w-full max-w-xl flex-col items-center px-6">

        {/* Brand Emblem */}
        <div
          className={`
            mb-5 transition-all duration-700
            ${
              showContent
                ? "translate-y-0 opacity-100 scale-100"
                : "translate-y-4 opacity-0 scale-90"
            }
          `}
        >
          <BrandIcon size={68} />
        </div>

        {/* Portfolio Label */}
        <div
          className={`
            mb-7 flex items-center gap-3
            text-[10px] font-medium uppercase
            tracking-[0.45em] text-gray-500
            transition-all duration-700
            ${
              showContent
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0"
            }
          `}
        >
          <span className="h-px w-8 bg-white/20" />

          Portfolio

          <span className="h-px w-8 bg-white/20" />
        </div>

        {/* Name */}
        <div className="relative">

          <h1
            className={`
              text-center
              text-5xl font-semibold
              tracking-[-0.03em]
              text-white
              transition-all duration-1000
              sm:text-7xl
              ${
                showContent
                  ? "translate-y-0 opacity-100 blur-0"
                  : "translate-y-5 opacity-0 blur-sm"
              }
            `}
          >
            Anjali{" "}

            <span
              className="
                bg-gradient-to-r
                from-blue-400
                via-cyan-300
                to-violet-400
                bg-clip-text
                text-transparent
              "
            >
              Kumari
            </span>
          </h1>

          {/* Name Glow */}
          <div
            className="
              pointer-events-none
              absolute inset-0 -z-10
              bg-blue-500/10
              blur-3xl
            "
          />

        </div>

        {/* Subtitle */}
        <p
          className={`
            mt-5
            text-center
            text-sm
            tracking-[0.18em]
            text-gray-500
            transition-all duration-1000
            sm:text-base
            ${
              showContent
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0"
            }
          `}
        >
          SOFTWARE ENGINEER • BUILDER • PROBLEM SOLVER
        </p>

        {/* Progress */}
        <div className="mt-12 w-64">

          {/* Progress Line */}
          <div className="relative h-px overflow-hidden bg-white/10">

            <div
              className="
                absolute left-0 top-0
                h-full
                bg-gradient-to-r
                from-violet-400
                via-blue-400
                to-cyan-300
              "
              style={{
                width: `${progress}%`,
              }}
            />

            {/* Moving Light */}
            <div
              className="
                absolute top-1/2
                h-2 w-2
                -translate-y-1/2
                rounded-full
                bg-white
                shadow-[0_0_15px_4px_rgba(96,165,250,0.7)]
              "
              style={{
                left: `${progress}%`,
              }}
            />

          </div>

          {/* Loading Text */}
          <div
            className="
              mt-3 flex
              justify-between
              text-[9px]
              uppercase
              tracking-[0.3em]
              text-gray-600
            "
          >
            <span>Loading</span>

            <span>{Math.round(progress)}%</span>
          </div>

        </div>
      </div>

      {/* Bottom Branding */}
      <div
        className="
          absolute bottom-8 left-1/2
          -translate-x-1/2
          text-[9px]
          uppercase
          tracking-[0.4em]
          text-gray-700
        "
      >
        LogicByAnjali
      </div>
    </div>
  );
}