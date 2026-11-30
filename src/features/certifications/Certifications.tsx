"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  ExternalLink,
  ShieldCheck,
  Building2,
  X,
  Download,
  Eye,
  Copy,
  Check,
  Cpu,
  Layers,
  Code2,
  BarChart3,
} from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";

interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  credentialId: string;
  skills: string[];
  certificate: string;
  isImage?: boolean;
  featured?: boolean;
  accentColor: string;
  icon: React.ElementType;
}

const certifications: CertificationItem[] = [
  {
    id: "tata-steel",
    title: "Web Development Industrial Internship",
    issuer: "Tata Steel / SNTI",
    year: "2025",
    category: "Enterprise Corporate Training",
    credentialId: "TS-SNTI-2025-DEV",
    skills: [
      "Full-Stack Engineering",
      "Web Architecture",
      "HTML/CSS/JS",
      "Enterprise Systems",
    ],
    certificate: "/certificates/intern certificate.pdf",
    featured: true,
    accentColor: "rgba(217, 119, 6, 0.25)",
    icon: Building2,
  },
  {
    id: "great-learning-ml",
    title: "Machine Learning Foundations & Algorithms",
    issuer: "Great Learning",
    year: "2025",
    category: "Artificial Intelligence",
    credentialId: "GL-ML-992418",
    skills: [
      "Supervised ML",
      "Predictive Modeling",
      "Model Evaluation",
      "Python / Scikit",
    ],
    certificate: "/certificates/Machine learning.pdf",
    accentColor: "rgba(136, 25, 56, 0.25)",
    icon: Cpu,
  },
  {
    id: "great-learning-java",
    title: "Java Programming & Object-Oriented Design",
    issuer: "Great Learning",
    year: "2024",
    category: "Core Computer Science",
    credentialId: "GL-JAVA-774012",
    skills: [
      "Core Java",
      "OOP Principles",
      "Data Structures",
      "Exception Handling",
    ],
    certificate: "/certificates/Anjali Kumari (1).pdf",
    accentColor: "rgba(217, 119, 6, 0.22)",
    icon: Code2,
  },
  {
    id: "forage-tata",
    title: "Data Visualisation & Executive Analytics",
    issuer: "Forage",
    year: "2023",
    category: "Enterprise Simulation",
    credentialId: "FORAGE-DV-4412",
    skills: [
      "Data Storytelling",
      "Dashboard Design",
      "Exploratory Analysis",
      "Insights",
    ],
    certificate: "/certificates/Forage.pdf",
    accentColor: "rgba(168, 50, 80, 0.22)",
    icon: BarChart3,
  },
  {
    id: "learntube-css",
    title: "Modern CSS & Responsive Systems",
    issuer: "LearnTube",
    year: "2024",
    category: "Frontend Engineering",
    credentialId: "LT-CSS-2024",
    skills: [
      "CSS3 Architecture",
      "Responsive Grid",
      "Flexbox Layouts",
      "UI Engineering",
    ],
    certificate: "/certificates/learn-tube-css.png",
    isImage: true,
    accentColor: "rgba(229, 196, 120, 0.22)",
    icon: Layers,
  },
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyId = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      id="certifications"
      className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 lg:py-32 overflow-hidden w-full max-w-full"
    >
      {/* Background Soft Glow in Brand Colors */}
      <div className="pointer-events-none absolute right-16 top-16 -z-10 h-80 w-80 rounded-full bg-gradient-to-tr from-rose-900/15 via-amber-600/10 to-transparent blur-[150px]" />

      {/* Section Header */}
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-200 shadow-2xs backdrop-blur-md">
            <Award className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
            <span className="font-mono text-[11px]">[04] // INDUSTRY ACCREDITATIONS</span>
          </div>

          <h2 className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white">
            Verified credentials,{" "}
            <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-rose-700 dark:from-amber-200 dark:via-amber-300 dark:to-rose-400 bg-clip-text text-transparent">
              enterprise standards.
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Certified technical competencies across industrial engineering internships, artificial intelligence,
            core object-oriented software design, and executive data analytics.
          </p>
        </div>

        {/* Global Verification Pill */}
        <div className="flex items-center gap-2 rounded-2xl border border-amber-500/20 bg-white/80 dark:bg-[#120B10]/90 px-4 py-2 backdrop-blur-xl shadow-xs">
          <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
          <span className="font-mono text-xs font-bold text-slate-800 dark:text-amber-200">5 ACCREDITED CREDENTIALS</span>
        </div>
      </div>

      {/* Symmetrical Bento Grid (Zero Gaps: 2 Cols + 1 Col on Row 1, 1 + 1 + 1 on Row 2) */}
      <div className="mt-10 sm:mt-14 grid gap-6 lg:grid-cols-3">
        {certifications.map((cert) => {
          const Icon = cert.icon;
          const isFeatured = cert.featured;

          return (
            <div
              key={cert.id}
              className={`h-full ${isFeatured ? "lg:col-span-2" : "lg:col-span-1"}`}
            >
              <TiltCard
                tiltAmount={isFeatured ? 6 : 8}
                glowColor={cert.accentColor}
                className="
                  group relative flex h-full flex-col justify-between
                  rounded-[28px] sm:rounded-[32px] border border-amber-500/20
                  bg-white/90 p-5 sm:p-7 shadow-sm
                  backdrop-blur-2xl transition-all duration-500
                  hover:border-amber-400/60 hover:shadow-[0_20px_60px_rgba(24,17,20,0.1)]
                  dark:border-amber-500/15 dark:bg-[#120B10]/90 dark:shadow-2xl
                  dark:hover:border-amber-400/50 dark:hover:bg-[#180E15]
                  dark:hover:shadow-[0_25px_80px_rgba(24,17,20,0.8)]
                "
              >
                <div>
                  {/* Top Bar: Verification Badge, Year, and Credential ID */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-500/10 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-700 dark:text-amber-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
                        VERIFIED
                      </span>

                      <span className="font-mono text-xs font-bold text-slate-500 dark:text-amber-200/60">
                        {cert.year}
                      </span>
                    </div>

                    {/* Interactive Copyable Credential ID */}
                    <button
                      type="button"
                      onClick={(e) => handleCopyId(e, cert.credentialId)}
                      className="group/btn flex items-center gap-1.5 rounded-lg border border-amber-500/20 bg-slate-100/90 dark:bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-700 dark:text-amber-200/80 transition hover:border-amber-400/40 hover:text-slate-900 dark:hover:text-white"
                      title="Copy Credential ID"
                    >
                      <span>{cert.credentialId}</span>
                      {copiedId === cert.credentialId ? (
                        <Check className="h-3 w-3 text-amber-500 dark:text-amber-400" />
                      ) : (
                        <Copy className="h-3 w-3 text-slate-400 group-hover/btn:text-slate-600 dark:text-amber-500/50 dark:group-hover/btn:text-amber-300" />
                      )}
                    </button>
                  </div>

                  {/* Issuer & Category Banner */}
                  <div className="mt-5 flex items-center gap-3.5">
                    <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-700 dark:bg-white/[0.04] dark:text-amber-400 shadow-2xs transition-all duration-300 group-hover:scale-110 group-hover:bg-[#781834] group-hover:text-amber-100">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-amber-200/60">
                        {cert.category}
                      </p>
                      <h4 className="text-sm font-bold text-amber-800 dark:text-amber-300">
                        {cert.issuer}
                      </h4>
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    className={`mt-4 font-black tracking-tight text-slate-900 dark:text-white transition-colors duration-300 group-hover:text-[#781834] dark:group-hover:text-amber-200 ${
                      isFeatured ? "text-xl sm:text-2xl lg:text-3xl" : "text-lg sm:text-xl"
                    }`}
                  >
                    {cert.title}
                  </h3>

                  {/* Featured Card Sub-Description */}
                  {isFeatured && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Corporate industrial training completed on-site with Tata Steel Technical Institute,
                      engineering real-world full-stack web applications and enterprise workflows.
                    </p>
                  )}

                  {/* Skills Tags */}
                  <div className="mt-4 sm:mt-5 flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-amber-500/15 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:bg-white/[0.04] dark:text-amber-100/80 transition-colors group-hover:border-amber-400/30 dark:group-hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="mt-6 sm:mt-7 flex items-center gap-3 border-t border-amber-500/15 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#781834] via-[#9E1B3E] to-[#92400E] px-4 py-2.5 font-mono text-xs font-bold text-white shadow-lg shadow-rose-950/40 transition-all hover:from-[#8C1D3D] hover:to-[#A14710] hover:shadow-amber-600/30 active:scale-95 border border-amber-400/25"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Inspect</span>
                  </button>

                  <a
                    href={cert.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/20 bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-amber-200/80 transition-all hover:border-amber-400/40 hover:bg-white hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white active:scale-95"
                    title="Open Raw File"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </TiltCard>
            </div>
          );
        })}
      </div>

      {/* Interactive Modal Inspector */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-xl"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 flex h-full max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] sm:rounded-[32px] border border-amber-500/25 bg-[#FAF7F2] dark:bg-[#120B10] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-amber-500/15 px-4 sm:px-6 py-3.5 sm:py-4 bg-white/80 dark:bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-400">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate max-w-[200px] sm:max-w-md">
                      {selectedCert.title}
                    </h4>
                    <p className="font-mono text-xs text-amber-700 dark:text-amber-200/60 truncate">
                      {selectedCert.issuer} • {selectedCert.credentialId}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedCert.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-xl border border-amber-500/25 bg-white dark:bg-white/5 px-3 py-1.5 font-mono text-xs font-semibold text-slate-800 dark:text-amber-100 transition hover:bg-amber-50 dark:hover:bg-white/10"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate inspector"
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-200/80 dark:bg-white/5 text-slate-600 dark:text-slate-400 transition hover:bg-slate-300 dark:hover:bg-white/15 hover:text-slate-900 dark:hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Certificate Viewer Body */}
              <div className="relative flex-1 overflow-auto bg-slate-100/90 dark:bg-black/60 p-2 sm:p-4">
                {selectedCert.isImage ? (
                  <div className="flex h-full min-h-[350px] sm:min-h-[450px] items-center justify-center">
                    <img
                      src={selectedCert.certificate}
                      alt={selectedCert.title}
                      className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
                    />
                  </div>
                ) : (
                  <iframe
                    src={`${selectedCert.certificate}#toolbar=0`}
                    title={selectedCert.title}
                    className="h-full min-h-[400px] sm:min-h-[500px] w-full rounded-xl border border-amber-500/10 bg-white"
                  />
                )}
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-amber-500/15 px-4 sm:px-6 py-3 font-mono text-xs text-slate-600 dark:text-amber-200/70 bg-white/60 dark:bg-white/[0.01]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="truncate">Verified • {selectedCert.credentialId}</span>
                </div>
                <span className="hidden sm:inline">LogicByAnjali • Engineering Portfolio</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
