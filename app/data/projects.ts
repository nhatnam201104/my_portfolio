import type { FeaturedProject, OtherProject } from "./types";

/**
 * Featured project summaries shown on the home page.
 * All claims are grounded in the public repositories:
 * - https://github.com/nhatnam201104/english-center
 * - https://github.com/nhatnam201104/food-stall
 */
export const featuredProjects: FeaturedProject[] = [
  {
    slug: "english-center",
    name: "English Center",
    tagline:
      "A full-stack management and online testing platform for a TOEIC-focused English training center.",
    problem:
      "Training centers coordinate enrollment, scheduling, attendance, payments, and entrance assessment across students, teachers, parents, and staff — usually with disconnected tools. English Center brings those workflows into one system with role-based portals and a complete online TOEIC-style entrance exam.",
    role: "Full-stack developer — database schema, REST API, and four role-based frontend portals.",
    timeframe: "2026",
    highlights: [
      "Role-based portals for students, teachers, parents, and admins behind JWT authentication.",
      "Complete TOEIC-style entrance exam engine covering Listening and Reading parts 1–7 plus Speaking and Writing.",
      "AI-assisted grading: Google Cloud Speech-to-Text transcription feeding a Gemini rubric that scores five criteria per skill.",
      "Anti-cheating measures for online tests, including attempt-access control and inactivity detection.",
      "Online enrollment with seat reservation and VNPay payment (IPN and return-URL verification).",
      "QR-code class attendance, scheduling, score management, and statistics dashboards.",
    ],
    technologies: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "Zod",
      "Express 5",
      "Prisma",
      "MySQL",
      "Gemini API",
      "VNPay",
      "Jest",
    ],
    github: "https://github.com/nhatnam201104/english-center",
    caseStudyPath: "/projects/english-center",
    previewVariant: "lms",
    previewImage: "/images/projects/english-center-home.webp",
  },
  {
    slug: "foodstall",
    name: "Food Stall — Audio Tour Guide",
    tagline:
      "A location-based audio guide platform for food fairs and exhibitions, spanning a mobile visitor app, a merchant portal, and an admin dashboard.",
    problem:
      "Visitors at fairs and exhibitions walk past stalls with no context, while organizers have no self-service way to publish narrated content. Food Stall auto-plays audio narration when a visitor approaches a point of interest via GPS or scans its QR code, and gives merchants and admins the tools to manage that content.",
    role: "Full-stack developer — Expo mobile app, React dashboards, and the Express/Socket.IO API.",
    timeframe: "2026",
    highlights: [
      "Expo/React Native visitor app with GPS proximity detection that triggers audio narration automatically.",
      "QR-code scanning as a fallback trigger and offline audio caching on the device file system.",
      "Server-side text-to-speech pipeline with translation for multilingual narration.",
      "Merchant portal for managing points of interest, media, and audio with an admin approval workflow.",
      "Admin dashboard with Leaflet maps, Chart.js analytics, tour builder, and user management.",
      "Real-time monitoring over Socket.IO: connection tracking, queues, and activity logs.",
    ],
    technologies: [
      "React 19",
      "TypeScript",
      "Ant Design",
      "Zustand",
      "Leaflet",
      "Chart.js",
      "Expo / React Native",
      "Express 5",
      "Socket.IO",
      "Prisma",
      "MySQL",
    ],
    github: "https://github.com/nhatnam201104/food-stall",
    caseStudyPath: "/projects/foodstall",
    previewVariant: "map",
    previewImage: "/images/projects/foodstall-admin-map.webp",
  },
];

/**
 * Additional projects — the section stays hidden while this list is empty.
 * Add entries here to light it up; the UI lives in
 * app/components/projects/OtherProjects.tsx.
 */
export const otherProjects: OtherProject[] = [];
