import { useLocation } from "@remix-run/react";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "en" | "vi";
export type Theme = "light" | "dark";

const LANGUAGE_KEY = "portfolio-language";
const THEME_KEY = "portfolio-theme";

const copy = {
  en: {
    nav: ["About", "Experience", "Projects", "Skills", "Contact"],
    resume: "Resume", skip: "Skip to content", openMenu: "Open menu", closeMenu: "Close menu", home: "Nhat Nam — home",
    siteNavigation: "Site navigation", mobileNavigation: "Mobile navigation",
    switchLanguage: "Chuyển sang tiếng Việt", switchTheme: "Switch to light theme",
    heroGreeting: "Hi, my name is", heroDescription: "I’m a Full-stack Developer based in Ho Chi Minh City, Vietnam, strongest on the backend — designing REST APIs, data models, and auth flows with Node.js, Express, and Prisma/MySQL — and equally at home shipping React and React Native interfaces.",
    viewWork: "View my work", contactMe: "Contact me", downloadResume: "Download résumé",
    about: "About", aboutTitle: "Technologies I work with:",
    aboutText: ["I’m a Full-stack Developer whose strength is the backend: designing REST APIs, modeling data with Prisma and MySQL, and wiring the hard parts — authentication and role-based access, payment flows, background jobs, and real-time communication over Socket.IO.", "I’ve built two full products end to end: an English-center management and online-testing platform, and a location-based audio tour guide with live monitoring, React dashboards, and an Expo mobile app.", "Because I ship the frontends too — React, React Native, forms, state, and accessibility — I can own a feature from database to UI. I’m looking for a backend, full-stack, or frontend role on a product team that cares about reliability and maintainability."],
    experience: "Experience", projects: "Featured Projects", otherProjects: "Other Projects", skills: "Skills",
    featuredProject: "Featured project", myRole: "My role", readCaseStudy: "Read case study", source: "Source", liveDemo: "Live demo", keyHighlights: "Key highlights", technologiesUsed: "Technologies used",
    contactEyebrow: "05. What’s next?", contactTitle: "Let’s build something meaningful.", contactText: "I’m currently open to Backend, Full-stack, and Frontend Developer opportunities, as well as collaborative product projects. Feel free to contact me if you think my experience could be a good fit for your team.", sayHello: "Say hello",
    footer: "Built with React & Remix.", allProjects: "All projects", caseStudy: "Case study", viewRepository: "View repository", projectPreview: "preview", projectCaseStudy: "case study",
    overview: "Overview", problem: "Problem", targetUsers: "Target users", coreFeatures: "Core features", technicalArchitecture: "Technical architecture", frontendStructure: "Frontend structure", backendIntegration: "Backend & API integration", dataModel: "Data model", authenticationFlow: "Authentication flow", challenges: "Key engineering challenges", performance: "Performance & reliability considerations", screenshots: "Screenshots", stack: "Technology stack", learnings: "What I learned", challenge: "Challenge", solution: "Solution",
  },
  vi: {
    nav: ["Giới thiệu", "Kinh nghiệm", "Dự án", "Kỹ năng", "Liên hệ"],
    resume: "Hồ sơ", skip: "Chuyển đến nội dung", openMenu: "Mở menu", closeMenu: "Đóng menu", home: "Nhat Nam — trang chủ",
    siteNavigation: "Điều hướng trang", mobileNavigation: "Điều hướng di động",
    switchLanguage: "Chuyển sang tiếng Anh", switchTheme: "Chuyển sang giao diện sáng",
    heroGreeting: "Xin chào, tôi là", heroDescription: "Tôi là Lập trình viên Full-stack tại TP. Hồ Chí Minh, Việt Nam, có thế mạnh backend — thiết kế REST API, mô hình dữ liệu và luồng xác thực với Node.js, Express, Prisma/MySQL — đồng thời phát triển giao diện React và React Native.",
    viewWork: "Xem dự án", contactMe: "Liên hệ", downloadResume: "Tải hồ sơ",
    about: "Giới thiệu", aboutTitle: "Công nghệ tôi sử dụng:",
    aboutText: ["Tôi là lập trình viên Full-stack với thế mạnh ở backend: thiết kế REST API, mô hình dữ liệu bằng Prisma và MySQL, đồng thời xử lý xác thực, phân quyền, thanh toán, tác vụ nền và giao tiếp thời gian thực qua Socket.IO.", "Tôi đã xây dựng trọn vẹn hai sản phẩm: nền tảng quản lý và thi trực tuyến cho trung tâm tiếng Anh, cùng hệ thống hướng dẫn âm thanh theo vị trí có giám sát trực tiếp, dashboard React và ứng dụng Expo.", "Tôi cũng phát triển frontend với React, React Native, biểu mẫu, quản lý trạng thái và khả năng truy cập, nên có thể phụ trách một tính năng từ cơ sở dữ liệu đến giao diện. Tôi đang tìm cơ hội Backend, Full-stack hoặc Frontend trong đội ngũ coi trọng độ tin cậy và khả năng bảo trì."],
    experience: "Kinh nghiệm", projects: "Dự án nổi bật", otherProjects: "Dự án khác", skills: "Kỹ năng",
    featuredProject: "Dự án nổi bật", myRole: "Vai trò", readCaseStudy: "Xem chi tiết", source: "Mã nguồn", liveDemo: "Bản demo", keyHighlights: "Điểm nổi bật", technologiesUsed: "Công nghệ sử dụng",
    contactEyebrow: "05. Tiếp theo là gì?", contactTitle: "Cùng xây dựng điều có ý nghĩa.", contactText: "Tôi hiện quan tâm đến các vị trí Backend, Full-stack, Frontend và các dự án sản phẩm hợp tác. Hãy liên hệ nếu kinh nghiệm của tôi phù hợp với đội ngũ của bạn.", sayHello: "Gửi lời chào",
    footer: "Xây dựng với React & Remix.", allProjects: "Tất cả dự án", caseStudy: "Nghiên cứu dự án", viewRepository: "Xem mã nguồn", projectPreview: "ảnh xem trước", projectCaseStudy: "nghiên cứu dự án",
    overview: "Tổng quan", problem: "Bài toán", targetUsers: "Người dùng mục tiêu", coreFeatures: "Tính năng chính", technicalArchitecture: "Kiến trúc kỹ thuật", frontendStructure: "Cấu trúc frontend", backendIntegration: "Tích hợp backend & API", dataModel: "Mô hình dữ liệu", authenticationFlow: "Luồng xác thực", challenges: "Thách thức kỹ thuật", performance: "Hiệu năng & độ tin cậy", screenshots: "Ảnh màn hình", stack: "Công nghệ", learnings: "Điều tôi học được", challenge: "Thách thức", solution: "Giải pháp",
  },
} as const;

type Copy = (typeof copy)[Locale];
interface Preferences { locale: Locale; setLocale: (locale: Locale) => void; theme: Theme; toggleTheme: () => void; t: Copy; }
const PreferencesContext = createContext<Preferences | null>(null);

function initialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem(THEME_KEY);
  return stored === "light" || stored === "dark" ? stored : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setTheme] = useState<Theme>(initialTheme);
  useEffect(() => { const saved = window.localStorage.getItem(LANGUAGE_KEY); if (saved === "vi") setLocaleState("vi"); }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#090f1c" : "#f7fafc"); window.localStorage.setItem(THEME_KEY, theme); }, [theme]);
  useEffect(() => { document.documentElement.lang = locale; window.localStorage.setItem(LANGUAGE_KEY, locale); document.title = locale === "vi" ? "Nhat Nam — Lập trình viên Full-stack" : "Nhat Nam — Full-stack Developer"; }, [locale, location.pathname]);
  const value = useMemo(() => ({ locale, setLocale: setLocaleState, theme, toggleTheme: () => setTheme(value => value === "dark" ? "light" : "dark"), t: copy[locale] }), [locale, theme]);
  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}
export function usePreferences() { const value = useContext(PreferencesContext); if (!value) throw new Error("usePreferences must be used within PreferencesProvider"); return value; }
