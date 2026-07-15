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
    role: "Full-stack developer — designed the MySQL/Prisma schema and the Express REST API (auth, payments, AI grading), then built the four role-based React portals on top.",
    timeframe: "2026",
    highlights: [
      "60+ model Prisma/MySQL schema covering the full TOEIC exam structure, courses, scheduling, and payments.",
      "AI-assisted grading pipeline: Google Cloud Speech-to-Text transcription feeding a Gemini rubric that scores five criteria per skill.",
      "Online enrollment with seat reservation and VNPay payment — server-to-server IPN plus return-URL verification.",
      "JWT authentication with role-based portals for students, teachers, parents, and admins.",
      "Anti-cheating measures for online tests, including attempt-access control and inactivity detection.",
      "QR-code class attendance, scheduling, score management, and statistics dashboards.",
    ],
    technologies: [
      "Node.js",
      "Express 5",
      "Prisma",
      "MySQL",
      "TypeScript",
      "JWT",
      "VNPay",
      "Gemini API",
      "Jest",
      "React 18",
      "Tailwind CSS",
      "Zustand",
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
    role: "Full-stack developer — built the Express/Socket.IO API with role-scoped routes, plus the Expo mobile app and both React dashboards.",
    timeframe: "2026",
    highlights: [
      "Role-scoped REST API (/api/v1) with separate route, controller, and service layers for tourists, merchants, and admins.",
      "Real-time monitoring over Socket.IO: connection tracking, queues, and activity logs streamed to the admin dashboard.",
      "Server-side text-to-speech pipeline with translation for multilingual narration.",
      "Expo/React Native visitor app with GPS proximity detection, QR fallback, and offline audio caching.",
      "Merchant portal with a publish workflow enforced server-side by admin approval.",
      "Admin dashboard with Leaflet maps, Chart.js analytics, tour builder, and user management.",
    ],
    technologies: [
      "Node.js",
      "Express 5",
      "Socket.IO",
      "Prisma",
      "MySQL",
      "TypeScript",
      "Expo / React Native",
      "React 19",
      "Ant Design",
      "Leaflet",
      "Chart.js",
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
