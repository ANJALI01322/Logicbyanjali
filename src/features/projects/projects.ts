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
    github:
      "https://github.com/ANJALI01322/groweasy-ai-csv-importer",
    live:
      "https://groweasy-ai-csv-importer-alpha.vercel.app/",
  },

  {
    title: "AI-First CRM HCP Interaction Module",
    description:
      "An AI-first CRM module designed to capture and manage healthcare professional interactions with a structured interface and intelligent workflow.",
    technologies: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "LangGraph",
      "AI",
    ],
    status: "Completed",
    image: projectImages.crmHcp,
    github: "",
    live: "",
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
    github:
      "https://github.com/ANJALI01322/Snake-game-using-teachable-machine",
    live: "",
  },
];