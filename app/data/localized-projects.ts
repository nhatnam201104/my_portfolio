import { featuredProjects } from "./projects";
import type { FeaturedProject } from "./types";
import type { Locale } from "~/contexts/Preferences";

const vietnameseProjects: Record<string, Pick<FeaturedProject, "tagline" | "problem" | "role" | "highlights">> = {
  "english-center": {
    tagline: "Nền tảng quản lý và thi trực tuyến full-stack cho trung tâm tiếng Anh luyện TOEIC.",
    problem: "Trung tâm phải điều phối tuyển sinh, lịch học, điểm danh, thanh toán và đánh giá đầu vào cho học viên, giáo viên, phụ huynh và nhân viên. English Center tập hợp các quy trình này vào một hệ thống với portal phân quyền và bài thi đầu vào TOEIC trực tuyến.",
    role: "Lập trình viên Full-stack — thiết kế schema MySQL/Prisma và REST API Express (xác thực, thanh toán, chấm điểm AI), sau đó xây dựng bốn portal React theo vai trò.",
    highlights: ["Schema Prisma/MySQL hơn 60 model cho cấu trúc bài thi TOEIC, khóa học, lịch học và thanh toán.", "Pipeline chấm điểm có AI: Google Cloud Speech-to-Text kết hợp rubric Gemini đánh giá năm tiêu chí cho mỗi kỹ năng.", "Đăng ký trực tuyến với giữ chỗ và thanh toán VNPay — xác thực IPN server-to-server cùng return URL.", "Xác thực JWT và portal phân quyền cho học viên, giáo viên, phụ huynh và quản trị viên.", "Biện pháp chống gian lận cho bài thi trực tuyến, gồm kiểm soát lượt thi và phát hiện không hoạt động.", "Điểm danh lớp bằng QR, lập lịch, quản lý điểm và dashboard thống kê."],
  },
  foodstall: {
    tagline: "Nền tảng hướng dẫn âm thanh theo vị trí cho hội chợ và triển lãm, gồm ứng dụng khách tham quan, portal thương nhân và dashboard quản trị.",
    problem: "Khách tham quan thường đi qua gian hàng mà không có ngữ cảnh, còn đơn vị tổ chức thiếu công cụ tự phục vụ để xuất bản nội dung thuyết minh. Food Stall tự phát âm thanh khi khách đến gần điểm quan tâm qua GPS hoặc quét QR, đồng thời cung cấp công cụ quản lý nội dung cho thương nhân và quản trị viên.",
    role: "Lập trình viên Full-stack — xây dựng Express/Socket.IO API với route theo vai trò, ứng dụng Expo trên di động và hai dashboard React.",
    highlights: ["REST API theo vai trò (/api/v1) với route, controller và service riêng cho khách, thương nhân và quản trị viên.", "Giám sát thời gian thực với Socket.IO: theo dõi kết nối, hàng đợi và log hoạt động trên dashboard quản trị.", "Pipeline text-to-speech phía server có dịch thuật cho phần thuyết minh đa ngôn ngữ.", "Ứng dụng Expo/React Native dùng GPS, QR dự phòng và cache âm thanh ngoại tuyến.", "Portal thương nhân với quy trình xuất bản được quản trị viên phê duyệt ở phía server.", "Dashboard quản trị với bản đồ Leaflet, Chart.js, tạo tour và quản lý người dùng."],
  },
};

export function getFeaturedProjects(locale: Locale): FeaturedProject[] {
  if (locale === "en") return featuredProjects;
  return featuredProjects.map((project) => ({ ...project, ...vietnameseProjects[project.slug] }));
}
