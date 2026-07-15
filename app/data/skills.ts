import type { SkillGroup } from "./types";

/**
 * Every entry below is backed by evidence in the english-center or
 * food-stall repositories (package.json, source, or configuration).
 */
export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript (ES2022+)", "SQL", "HTML", "CSS"],
  },
  {
    label: "Frontend",
    items: [
      "React 18 / 19",
      "React Router",
      "Remix",
      "Vite",
      "Tailwind CSS",
      "Ant Design",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Framer Motion",
      "Recharts / Chart.js",
      "Leaflet",
      "Socket.IO client",
      "React Native (Expo)",
    ],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express 5",
      "REST API design",
      "JWT authentication",
      "Role-based access control",
      "Socket.IO",
      "Zod / express-validator",
      "Multer uploads",
      "Nodemailer",
      "node-cron",
    ],
  },
  {
    label: "Database",
    items: ["MySQL", "Prisma ORM", "Schema design", "Migrations & seeding"],
  },
  {
    label: "Testing",
    items: ["Jest", "Supertest", "ts-jest", "prisma-mock", "Coverage reporting"],
  },
  {
    label: "DevOps & tools",
    items: [
      "Git / GitHub",
      "ESLint",
      "Prettier",
      "npm workspaces & monorepos",
      "Helmet & rate limiting",
      "Winston logging",
      "VNPay integration",
      "Google Cloud (Speech-to-Text, TTS, Gemini)",
    ],
  },
  {
    label: "Design & workflow",
    items: [
      "Mobile-first responsive design",
      "Accessibility (WCAG basics)",
      "Component-driven architecture",
      "PRD & documentation-driven development",
    ],
  },
];

/** Short list shown in the About section. */
export const aboutTechnologies = [
  "React & React Native",
  "TypeScript",
  "Remix",
  "Tailwind CSS",
  "Node.js & Express",
  "Prisma + MySQL",
  "Zustand",
  "Jest & Supertest",
];
