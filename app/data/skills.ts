import type { SkillGroup } from "./types";
import type { Locale } from "~/contexts/Preferences";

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
    label: "Backend",
    items: [
      "Node.js",
      "Express 5",
      "REST API design",
      "JWT authentication",
      "Role-based access control",
      "Socket.IO (real-time)",
      "Payment integration (VNPay IPN)",
      "Zod / express-validator",
      "Multer uploads",
      "Nodemailer",
      "node-cron",
      "Helmet & rate limiting",
      "Winston logging",
    ],
  },
  {
    label: "Database",
    items: [
      "MySQL",
      "Prisma ORM",
      "Schema design (60+ model domains)",
      "Migrations & seeding",
    ],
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
      "Nginx & PM2 deployment",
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

const vietnameseSkillGroups: SkillGroup[] = [
  {
    label: "Ngôn ngữ",
    items: ["TypeScript", "JavaScript (ES2022+)", "SQL", "HTML", "CSS"],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express 5",
      "Thiết kế REST API",
      "Xác thực JWT",
      "Phân quyền theo vai trò",
      "Socket.IO (thời gian thực)",
      "Tích hợp thanh toán (VNPay IPN)",
      "Zod / express-validator",
      "Tải tệp với Multer",
      "Nodemailer",
      "node-cron",
      "Helmet & giới hạn tần suất",
      "Ghi log bằng Winston",
    ],
  },
  {
    label: "Cơ sở dữ liệu",
    items: [
      "MySQL",
      "Prisma ORM",
      "Thiết kế schema (hơn 60 model nghiệp vụ)",
      "Migration & tạo dữ liệu mẫu",
    ],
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
    label: "Kiểm thử",
    items: ["Jest", "Supertest", "ts-jest", "prisma-mock", "Báo cáo độ bao phủ"],
  },
  {
    label: "DevOps & công cụ",
    items: [
      "Git / GitHub",
      "ESLint",
      "Prettier",
      "npm workspace & kiến trúc monorepo",
      "Triển khai với Nginx & PM2",
      "Google Cloud (Speech-to-Text, TTS, Gemini)",
    ],
  },
  {
    label: "Thiết kế & quy trình",
    items: [
      "Thiết kế responsive ưu tiên mobile",
      "Khả năng truy cập (nền tảng WCAG)",
      "Kiến trúc hướng component",
      "Phát triển dựa trên PRD & tài liệu",
    ],
  },
];

export function getSkillGroups(locale: Locale): SkillGroup[] {
  return locale === "vi" ? vietnameseSkillGroups : skillGroups;
}

/** Short list shown in the About section. */
export const aboutTechnologies = [
  "Node.js & Express",
  "Prisma + MySQL",
  "TypeScript",
  "REST API design",
  "Socket.IO",
  "React & React Native",
  "Remix",
  "Jest & Supertest",
];
