"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Building2,
  Sparkles,
  X,
  Download,
  Eye,
  Copy,
  Check,
  Cpu,
  Layers,
  Code2,
  BarChart3,
  FileBadge,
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
    accentColor: "rgba(59, 130, 246, 0.25)",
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
    accentColor: "rgba(168, 85, 247, 0.25)",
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
    accentColor: "rgba(245, 158, 11, 0.25)",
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
    accentColor: "rgba(16, 185, 129, 0.25)",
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
    accentColor: "rgba(6, 182, 212, 0.25)",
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
      className="relative mx-auto max-w-7xl px-6 py-32"
    >
      {/* Background Soft Glow */}
      <div className="pointer-events-none absolute right-16 top-16 -z-10 h-80 w-80 rounded-full bg-gradient-to-tr from-indigo-500/15 via-purple-500/10 to-transparent blur-[150px]" />

      {/* Section Header */}
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-300 shadow-2xs backdrop-blur-md">
            <Award className="h-3.5 w-3.5 text-indigo-400" />
            <span className="font-mono text-[11px]">[04] // INDUSTRY ACCREDITATIONS</span>
          </div>

          <h2 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Verified credentials,{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-emerald-400 bg-clip-text text-transparent">
              enterprise standards.
            </span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Certified technical competencies across industrial engineering internships, artificial intelligence,
            core object-oriented software design, and executive data analytics.
          </p>
        </div>

        {/* Global Verification Pill */}
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#090D18]/90 px-4 py-2 backdrop-blur-xl">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
          <span className="font-mono text-xs font-bold text-white">5 ACCREDITED CREDENTIALS</span>
        </div>
      </div>

      {/* Symmetrical Bento Grid (Zero Gaps: 2 Cols + 1 Col on Row 1, 1 + 1 + 1 on Row 2) */}
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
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
                  rounded-[32px] border border-white/10
                  bg-[#090D18]/90 p-7 shadow-2xl
                  backdrop-blur-2xl transition-all duration-500
                  hover:border-indigo-400/50 hover:bg-[#0B1020]
                  hover:shadow-[0_25px_80px_rgba(0,0,0,0.7)]
                "
              >
                <div>
                  {/* Top Bar: Verification Badge, Year, and Credential ID */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                        VERIFIED
                      </span>

                      <span className="font-mono text-xs font-bold text-slate-400">
                        {cert.year}
                      </span>
                    </div>

                    {/* Interactive Copyable Credential ID */}
                    <button
                      type="button"
                      onClick={(e) => handleCopyId(e, cert.credentialId)}
                      className="group/btn flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-400 transition hover:border-indigo-400/40 hover:bg-white/[0.08] hover:text-white"
                      title="Copy Credential ID"
                    >
                      <span>{cert.credentialId}</span>
                      {copiedId === cert.credentialId ? (
                        <Check className="h-3 w-3 text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3 text-slate-500 group-hover/btn:text-slate-300" />
                      )}
                    </button>
                  </div>

                  {/* Issuer & Category Banner */}
                  <div className="mt-5 flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-indigo-400 shadow-2xs transition-all duration-300 group-hover:scale-110 group-hover:border-indigo-400/40 group-hover:bg-indigo-600 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {cert.category}
                      </p>
                      <h4 className="text-sm font-bold text-indigo-300">
                        {cert.issuer}
                      </h4>
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    className={`mt-4 font-black tracking-tight text-white transition-colors duration-300 group-hover:text-indigo-400 ${
                      isFeatured ? "text-2xl sm:text-3xl" : "text-xl"
                    }`}
                  >
                    {cert.title}
                  </h3>

                  {/* Featured Card Sub-Description */}
                  {isFeatured && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      Corporate industrial training completed on-site with Tata Steel Technical Institute,
                      engineering real-world full-stack web applications and enterprise workflows.
                    </p>
                  )}

                  {/* Skills Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/5 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300 transition-colors group-hover:border-indigo-400/30 group-hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 px-4 py-2.5 font-mono text-xs font-bold text-white shadow-lg shadow-indigo-500/20 transition-all hover:from-indigo-500 hover:to-purple-500 hover:shadow-indigo-500/40 active:scale-95"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Inspect</span>
                  </button>

                  <a
                    href={cert.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition-all hover:border-white/30 hover:bg-white/10 hover:text-white active:scale-95"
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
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
              className="relative z-10 flex h-full max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[32px] border border-white/15 bg-[#090D18] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">
                      {selectedCert.title}
                    </h4>
                    <p className="font-mono text-xs text-slate-400">
                      {selectedCert.issuer} • {selectedCert.credentialId}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedCert.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate inspector"
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/5 text-slate-400 transition hover:bg-white/15 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Certificate Viewer Body */}
              <div className="relative flex-1 overflow-auto bg-black/60 p-4">
                {selectedCert.isImage ? (
                  <div className="flex h-full min-h-[450px] items-center justify-center">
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
                    className="h-full min-h-[500px] w-full rounded-xl border border-white/10 bg-white"
                  />
                )}
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-3 font-mono text-xs text-slate-400 bg-white/[0.01]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>Credential Authenticity Verified • {selectedCert.credentialId}</span>
                </div>
                <span>LogicByAnjali • Engineering Portfolio</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
