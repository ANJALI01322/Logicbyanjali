export interface JourneyItem {
  year: string;
  number: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
}

export const journey: JourneyItem[] = [
  {
    year: "2024",
    number: "01",
    title: "Computer Science & Engineering Foundation",
    category: "FOUNDATION",
    description:
      "Built a strong foundation in programming and computer science while completing my B.Tech in Computer Science. Focused on problem-solving, programming fundamentals, OOP, DBMS, operating systems, and computer networks.",
    technologies: [
      "Python",
      "Java",
      "C/C++",
      "OOP",
      "DBMS",
      "DSA",
    ],
  },

  {
    year: "2024",
    number: "02",
    title: "Web Development & Product Building",
    category: "WEB ENGINEERING",
    description:
      "Started transforming ideas into practical web applications by working with frontend technologies, responsive interfaces, APIs, and real-world project development.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "REST APIs",
    ],
  },

  {
    year: "2025",
    number: "03",
    title: "Full-Stack Software Engineering",
    category: "FULL-STACK",
    description:
      "Expanded into full-stack development by building applications across frontend, backend, databases, authentication, APIs, and application architecture.",
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "MySQL",
    ],
  },

  {
    year: "2025",
    number: "04",
    title: "Real-World Engineering Experience",
    category: "PROFESSIONAL EXPERIENCE",
    description:
      "Worked on practical development tasks through internships and projects, gaining exposure to collaborative development, Git workflows, debugging, APIs, maintainable code, and real-world engineering practices.",
    technologies: [
      "Git",
      "GitHub",
      "Postman",
      "REST APIs",
      "Debugging",
      "Team Work",
    ],
  },

  {
    year: "2026",
    number: "05",
    title: "AI & Intelligent Application Engineering",
    category: "AI ENGINEERING",
    description:
      "Started exploring AI-powered software development by integrating LLMs and intelligent workflows into modern applications. Focused on building practical AI features rather than using AI only as a standalone concept.",
    technologies: [
      "AI / LLMs",
      "LangGraph",
      "FastAPI",
      "Python",
      "Next.js",
      "AI APIs",
    ],
  },

  {
    year: "2026",
    number: "06",
    title: "Problem Solving & Continuous Learning",
    category: "PROBLEM SOLVING",
    description:
      "Continuously strengthening algorithmic thinking and software engineering fundamentals through consistent problem solving. Solved 150+ problems on LeetCode and maintained a 100+ day solving streak.",
    technologies: [
      "150+ LeetCode",
      "100+ Day Streak",
      "Algorithms",
      "Data Structures",
      "Optimization",
    ],
  },

  {
    year: "NOW",
    number: "07",
    title: "Building Towards AI-Native Software Engineering",
    category: "WHAT'S NEXT",
    description:
      "Currently focusing on building production-oriented full-stack applications, AI-powered products, scalable backend systems, cloud technologies, and intelligent developer workflows.",
    technologies: [
      "AI Agents",
      "LLM Applications",
      "Cloud",
      "AWS",
      "Scalable Systems",
      "Next.js",
    ],
  },
];