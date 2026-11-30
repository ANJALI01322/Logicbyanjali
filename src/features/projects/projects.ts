import { projectImages } from "./projectImages";

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  status: "Completed" | "In Progress";
  image: string;
  github?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    title: "OmniHealth CRM | Enterprise HCP Intelligence Platform",
    description:
      "An AI-powered healthcare intelligence and CRM platform for managing Healthcare Professional (HCP) interactions, structured engagement workflows, automated clinical summaries, and compliance tracking.",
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
  },

  {
    title: "GeoTrack – Real-Time Geofencing & Fleet Alerts",
    description:
      "A real-time fleet telemetry and geofencing alert platform featuring interactive Leaflet geospatial mapping, virtual polygon boundaries, automated breach detection, and incident logging.",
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
  },

  {
    title: "Leadyfy OS – Agency Operations SaaS",
    description:
      "An end-to-end operational SaaS platform for digital and UGC agencies, orchestrating client lifecycles, creator pipelines, shoot schedules, video production sprints, and review workflows.",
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
    description:
      "A responsive e-commerce product and catalog administration dashboard built with Next.js App Router, featuring real-time catalog search, category filtering, stock status analytics, and CRUD workflows powered by DummyJSON API.",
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
    title: "AI-Powered CRM CSV Importer",
    description:
      "An AI-powered CRM data transformation tool that allows users to upload CSV files, preview data, and intelligently extract CRM-ready records using AI-assisted field detection.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Google Gemini AI",
    ],
    status: "Completed",
    image: projectImages.crmImporter,
    github: "https://github.com/ANJALI01322/groweasy-ai-csv-importer",
    live: "https://groweasy-ai-csv-importer-alpha.vercel.app/",
  },

  {
    title: "Gesture-Controlled Snake Game",
    description:
      "A computer vision project that allows players to control a Snake Game using real-time hand gestures with OpenCV and Google's Teachable Machine.",
    technologies: [
      "Python",
      "OpenCV",
      "Computer Vision",
      "AI",
    ],
    status: "Completed",
    image: projectImages.snake,
    github: "https://github.com/ANJALI01322/Snake-game-using-teachable-machine",
    live: "",
  },
];
