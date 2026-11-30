import { projectImages } from "./projectImages";

export interface Project {
  title: string;
  badge?: string;
  tagline?: string;
  description: string;
  highlights?: string[];
  technologies: string[];
  status: "Completed" | "In Progress";
  image: string;
  github?: string;
  live?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "OmniHealth CRM | Enterprise Intelligence",
    badge: "★ FLAGSHIP ENTERPRISE AI",
    tagline: "Autonomous healthcare intelligence and clinical interaction workflows",
    description:
      "AI-powered healthcare intelligence and CRM platform for managing Healthcare Professional (HCP) interactions, structured engagement workflows, automated clinical summaries, and compliance tracking.",
    highlights: [
      "Autonomous Multi-Agent LangGraph workflow for clinical interaction logging",
      "Sub-second Groq AI LPU inference for automated medical summaries",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "LangGraph",
      "Groq AI",
    ],
    status: "Completed",
    image: projectImages.crmHcp,
    github: "https://github.com/ANJALI01322/AI-CRM-HCP",
    live: "https://ai-crm-hcp.vercel.app/",
    featured: true,
  },

  {
    title: "GeoTrack – Real-Time Geofencing & Telemetry",
    badge: "★ DISTRIBUTED GIS & TELEMETRY",
    tagline: "High-throughput polygon breach detection and vehicle telemetry",
    description:
      "Real-time fleet telemetry and geofencing alert platform featuring interactive Leaflet geospatial mapping, virtual polygon boundaries, automated breach detection, and incident logging.",
    highlights: [
      "Sub-50ms automated perimeter breach alerting & incident tracking in Go",
      "Interactive Leaflet GIS map with vehicle path replays & spatial zones",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Leaflet",
      "Go",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    status: "Completed",
    image: projectImages.geofencing,
    github: "https://github.com/ANJALI01322/Geofencing-Real-time-Alert-System",
    live: "https://geofencing-real-time-alert-system-umber.vercel.app/",
    featured: true,
  },

  {
    title: "AI-Powered CRM CSV Importer",
    badge: "★ AUTONOMOUS AI DATA ENGINE",
    tagline: "Intelligent schema mapping and batch CRM record transformation",
    description:
      "AI-powered CRM data transformation tool that allows users to upload raw CSV files, preview sanitized data, and intelligently extract CRM-ready records using Google Gemini AI field detection.",
    highlights: [
      "Google Gemini AI semantic header detection with zero config",
      "Real-time CSV parsing, schema normalization, and validation preview",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Gemini AI",
    ],
    status: "Completed",
    image: projectImages.crmImporter,
    github: "https://github.com/ANJALI01322/groweasy-ai-csv-importer",
    live: "https://groweasy-ai-csv-importer-alpha.vercel.app/",
  },

  {
    title: "Leadyfy OS – Agency Operations SaaS",
    badge: "★ PRODUCTION SAAS ARCHITECTURE",
    tagline: "End-to-end client lifecycle, creator pipelines, and review workflows",
    description:
      "Operational SaaS platform for digital and UGC agencies, orchestrating client lifecycles, creator pipelines, shoot schedules, video production sprints, and review workflows.",
    highlights: [
      "Full creator talent pipeline from audition to contracted delivery",
      "Interactive production calendar with video sprint status management",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "SQLite",
      "Tailwind CSS",
    ],
    status: "In Progress",
    image: projectImages.leadyfy,
    github: "https://github.com/ANJALI01322/Leadyfy-OS",
    live: "https://leadyfy-os.vercel.app/",
  },

  {
    title: "Product Admin Dashboard",
    badge: "★ ENTERPRISE E-COMMERCE ADMIN",
    tagline: "High-performance catalog management and stock analytics engine",
    description:
      "Responsive e-commerce product and catalog administration dashboard built with Next.js App Router, featuring real-time catalog search, category filtering, and stock status analytics.",
    highlights: [
      "Next.js App Router with optimized server and client data flow",
      "Instant multi-parameter search, category filtering, and stock analytics",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Axios",
      "REST API",
    ],
    status: "Completed",
    image: projectImages.productAdmin,
    github: "https://github.com/ANJALI01322/product-admin-dashboard",
    live: "https://product-admin-dashboard-silk.vercel.app/",
  },

  {
    title: "Gesture-Controlled Snake Game",
    badge: "★ COMPUTER VISION & AI",
    tagline: "Real-time webcam hand gesture inference and game engine",
    description:
      "Computer vision project that allows players to control a Snake Game using real-time hand gestures with OpenCV and Google's Teachable Machine.",
    highlights: [
      "Real-time webcam hand gesture classification via OpenCV",
      "Zero-latency frame processing and collision detection loop",
    ],
    technologies: [
      "Python",
      "OpenCV",
      "Computer Vision",
      "AI",
      "Machine Learning",
    ],
    status: "Completed",
    image: projectImages.snake,
    github: "https://github.com/ANJALI01322/Snake-game-using-teachable-machine",
    live: "",
  },
];
