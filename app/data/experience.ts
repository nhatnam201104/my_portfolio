import type { ExperienceItem } from "./types";

/**
 * Work experience timeline.
 *
 * The single entry below reflects verifiable independent project work
 * (see the english-center and food-stall repositories). When real
 * employment history is available, replace or extend this list —
 * the Experience section renders whatever is here.
 *
 * Template for a new entry:
 * {
 *   company: "Company name",
 *   position: "Position title",
 *   start: "Mon YYYY",
 *   end: "Mon YYYY | Present",
 *   description: "One-sentence summary of the role.",
 *   responsibilities: ["...", "..."],
 *   technologies: ["...", "..."],
 * }
 */
export const experience: ExperienceItem[] = [
  {
    company: "Independent & academic projects",
    position: "Full-stack Developer (frontend-focused)",
    start: "2026",
    end: "Present",
    description:
      "Designed and built two production-grade systems end to end: a management and online-testing platform for an English training center, and a location-based audio tour guide spanning web and mobile.",
    responsibilities: [
      "Built role-based React dashboards and public-facing pages with TypeScript, Vite, and modern state management.",
      "Designed REST APIs with Express 5 and Prisma on MySQL, including authentication, validation, and payment flows.",
      "Shipped a React Native (Expo) visitor app with GPS-based proximity detection and offline audio caching.",
      "Wrote unit and integration tests for backend services with Jest and Supertest.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "MySQL",
      "React Native",
    ],
  },
];
