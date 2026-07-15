import type { ExperienceItem } from "./types";
import type { Locale } from "~/contexts/Preferences";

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
    position: "Full-stack Developer (backend-focused)",
    start: "2026",
    end: "Present",
    description:
      "Designed and built two production-grade systems end to end: a management and online-testing platform for an English training center, and a location-based audio tour guide spanning web and mobile.",
    responsibilities: [
      "Designed REST APIs with Express 5 and Prisma on MySQL — JWT authentication, role-based access control, request validation, and VNPay payment flows with server-side IPN verification.",
      "Modeled a 60+ table database schema covering courses, scheduling, attendance, and a full TOEIC exam structure, plus an AI grading pipeline (Speech-to-Text + LLM rubric scoring).",
      "Built real-time admin monitoring over Socket.IO with connection tracking, queuing, and activity logging.",
      "Shipped the frontends too: role-based React dashboards, a public site, and a React Native (Expo) app with GPS proximity detection and offline audio caching.",
      "Wrote unit and integration tests for backend services with Jest and Supertest.",
    ],
    technologies: [
      "Node.js",
      "Express",
      "Prisma",
      "MySQL",
      "Socket.IO",
      "TypeScript",
      "React",
      "React Native",
    ],
  },
];

const vietnameseExperience: ExperienceItem[] = [
  {
    company: "Dự án độc lập và học thuật",
    position: "Lập trình viên Full-stack (thiên về backend)",
    start: "2026",
    end: "Hiện tại",
    description:
      "Thiết kế và xây dựng trọn vẹn hai hệ thống ở mức sẵn sàng triển khai: nền tảng quản lý và thi trực tuyến cho trung tâm tiếng Anh, cùng hệ thống hướng dẫn âm thanh theo vị trí trên web và di động.",
    responsibilities: [
      "Thiết kế REST API với Express 5 và Prisma trên MySQL — gồm xác thực JWT, phân quyền theo vai trò, kiểm tra dữ liệu đầu vào và luồng thanh toán VNPay có xác minh IPN phía máy chủ.",
      "Mô hình hóa cơ sở dữ liệu hơn 60 bảng cho khóa học, lịch học, điểm danh và toàn bộ cấu trúc bài thi TOEIC, kèm pipeline chấm điểm AI (Speech-to-Text và rubric LLM).",
      "Xây dựng hệ thống giám sát quản trị thời gian thực bằng Socket.IO với theo dõi kết nối, hàng đợi và nhật ký hoạt động.",
      "Phát triển cả frontend: dashboard React theo vai trò, trang công khai và ứng dụng React Native (Expo) có phát hiện vị trí GPS cùng bộ nhớ đệm âm thanh ngoại tuyến.",
      "Viết kiểm thử đơn vị và kiểm thử tích hợp cho các dịch vụ backend bằng Jest và Supertest.",
    ],
    technologies: [
      "Node.js",
      "Express",
      "Prisma",
      "MySQL",
      "Socket.IO",
      "TypeScript",
      "React",
      "React Native",
    ],
  },
];

export function getExperience(locale: Locale): ExperienceItem[] {
  return locale === "vi" ? vietnameseExperience : experience;
}
