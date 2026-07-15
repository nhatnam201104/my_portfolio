import { caseStudies } from "./case-studies";
import type { CaseStudy } from "./types";
import type { Locale } from "~/contexts/Preferences";

type LocalizedCaseStudyContent = Omit<
  CaseStudy,
  "slug" | "name" | "timeframe" | "github" | "demo"
>;

const vietnameseCaseStudies: Record<string, LocalizedCaseStudyContent> = {
  "english-center": {
    tagline:
      "Nền tảng quản lý và thi trực tuyến full-stack cho trung tâm tiếng Anh luyện TOEIC.",
    overview: [
      "English Center là nền tảng web hỗ trợ hoạt động hằng ngày của một trung tâm tiếng Anh: tư vấn tuyển sinh, ghi danh, xếp lịch lớp, điểm danh, quản lý điểm, thanh toán và tổ chức trọn vẹn bài thi đầu vào theo cấu trúc TOEIC.",
      "Hệ thống được tổ chức theo monorepo, gồm backend Express 5 + Prisma trên MySQL và frontend React 18 + Vite dùng Tailwind CSS. Bốn vai trò — học viên, giáo viên, phụ huynh và quản trị viên — có portal, bố cục và quyền truy cập riêng.",
    ],
    problem:
      "Một trung tâm tiếng Anh phải điều phối nhiều quy trình liên kết chặt chẽ: học viên tiềm năng làm bài đánh giá đầu vào, ghi danh và thanh toán khóa học, tham gia lớp theo lịch và nhận điểm; trong khi giáo viên quản lý buổi học, phụ huynh theo dõi tiến độ của con và nhân viên giám sát toàn bộ hoạt động. Xử lý những việc này bằng bảng tính và các công cụ rời rạc vừa chậm vừa dễ sai. Nền tảng tập trung các quy trình vào một hệ thống và đưa bài thi đầu vào lên trực tuyến hoàn toàn, bao gồm phần khó nhất: đánh giá Speaking và Writing ở quy mô lớn.",
    targetUsers: [
      "Học viên — đăng ký khóa học, làm bài thi đầu vào, xem lịch và điểm, điểm danh bằng mã QR.",
      "Giáo viên — quản lý lớp được phân công, buổi học, điểm danh và chấm điểm qua portal riêng.",
      "Phụ huynh — theo dõi việc ghi danh, lịch học và kết quả của con.",
      "Nhân viên / quản trị viên trung tâm — quản lý người dùng, khóa học, phòng học, lịch, thanh toán và thống kê.",
    ],
    role: "Lập trình viên Full-stack: thiết kế schema Prisma/MySQL, xây dựng REST API Express có phân quyền theo vai trò và triển khai frontend React cho cả bốn portal.",
    features: [
      {
        title: "Hệ thống thi đầu vào theo cấu trúc TOEIC",
        description:
          "Mô hình hóa đầy đủ cấu trúc TOEIC — Listening phần 1–4, Reading phần 5–7, các nhiệm vụ Speaking và Writing — với ngân hàng câu hỏi, đáp án và cách tính điểm riêng cho từng phần. Quyền truy cập lượt thi được kiểm soát phía máy chủ qua middleware attempt-access.",
      },
      {
        title: "Chấm Speaking & Writing có AI hỗ trợ",
        description:
          "Câu trả lời Speaking được chuyển thành văn bản bằng Google Cloud Speech-to-Text, sau đó Gemini chấm theo rubric năm tiêu chí: phát âm, ngữ pháp, từ vựng, độ trôi chảy và mức độ hoàn thành yêu cầu, mỗi tiêu chí từ 0–5. Writing dùng rubric năm tiêu chí tương đương. Độ tin cậy của bản chuyển âm được đưa vào điểm phát âm để mô hình chấm thận trọng khi âm thanh không rõ.",
      },
      {
        title: "Chống gian lận trong bài thi trực tuyến",
        description:
          "Quyền truy cập lượt thi được xác minh ở từng request; việc không hoạt động hoặc chuyển tab sẽ đánh dấu hành vi đáng ngờ trong bài Listening và Reading. Cách tiếp cận này đã được tài liệu hóa để mở rộng sang Speaking và Writing.",
      },
      {
        title: "Ghi danh và thanh toán VNPay",
        description:
          "Ghi danh trực tuyến sử dụng trạng thái bản nháp và giữ chỗ trước khi chuyển sang VNPay. Backend xác minh cả IPN server-to-server lẫn return URL trên trình duyệt, đồng thời ghi nhận rõ trạng thái của từng giao dịch thanh toán.",
      },
      {
        title: "Lịch học, điểm danh và điểm số",
        description:
          "Khóa học, phòng học, lịch hằng tuần và điểm danh từng buổi là các model độc lập. Học viên điểm danh bằng mã QR với html5-qrcode trên frontend; giáo viên quản lý bản ghi điểm danh và điểm khóa học từ portal của mình.",
      },
      {
        title: "Thống kê và vận hành",
        description:
          "Module thống kê tổng hợp dữ liệu vận hành cho nhân viên và hiển thị bằng dashboard Recharts. Tác vụ định kỳ với node-cron và email giao dịch qua Nodemailer hỗ trợ các công việc lặp lại.",
      },
    ],
    architecture: [
      "Monorepo gồm hai ứng dụng: Backend/ (Express 5, TypeScript, Prisma) và frontend/ (React 18, Vite, Tailwind CSS).",
      "Backend cung cấp REST API hướng tài nguyên, với module route riêng cho xác thực, khóa học, phòng học, ghi danh, thi đầu vào, thanh toán, lịch, thống kê, học viên, giáo viên và phụ huynh.",
      "Backend phân lớp theo routes → controllers → services → Prisma; mỗi miền nghiệp vụ có DTO và mapper, còn Zod/express-validator kiểm tra dữ liệu ở biên hệ thống.",
      "MySQL chỉ được truy cập qua Prisma; schema có hơn 60 model bao phủ người dùng, khóa học, lịch và toàn bộ cấu trúc bài thi.",
      "Dịch vụ ngoài được tách thành module riêng: Google Cloud Speech-to-Text, Gemini cho chấm điểm AI, Groq SDK, Google Cloud Storage cho media và VNPay cho thanh toán.",
    ],
    frontendStructure: [
      "Tổ chức theo tính năng: components/ được chia theo nhóm người dùng (admin, auth, client, student, teacher, common), kèm layouts/ và pages/ riêng cho từng vai trò.",
      "Các trang phía người dùng bao gồm trang công khai, tuyển sinh, ghi danh, thi trực tuyến với trang Speaking/Writing riêng, tin tức và kết quả thanh toán.",
      "Zustand quản lý trạng thái phía client; biểu mẫu dùng React Hook Form với Zod resolver; việc gọi API đi qua service Axios có kiểu dữ liệu rõ ràng.",
      "Kiểu dữ liệu nghiệp vụ nằm trong types/ và được đối chiếu với DTO backend, giúp hợp đồng API minh bạch ở cả hai phía.",
    ],
    backendIntegration: [
      "Xác thực JWT với mật khẩu băm bằng bcrypt; middleware kiểm tra vai trò trước khi controller xử lý request.",
      "Google Cloud Speech-to-Text chuyển âm thanh Speaking đã tải lên thành văn bản; nội dung và độ tin cậy được đưa vào prompt chấm điểm Gemini.",
      "Tích hợp VNPay tạo URL thanh toán có chữ ký và xác minh chữ ký ở cả callback IPN lẫn return URL.",
      "Multer xử lý tải âm thanh/media; Nodemailer gửi email giao dịch; node-cron chạy tác vụ định kỳ.",
    ],
    dataModel: [
      "Bảng User cùng các bảng thông tin theo vai trò TeacherInfo, StudentInfo, ParentInfo; bảng nối ParentStudent biểu diễn quan hệ gia đình.",
      "Chuỗi Course → Classroom → Schedule → ScheduleSession → AttendanceRecord mô hình hóa hoạt động giảng dạy.",
      "EnrollmentDraft, SeatReservation và PaymentTransaction mô hình hóa hành trình từ quan tâm đến ghi danh đã thanh toán.",
      "Bài thi đầu vào chiếm phần lớn schema: model riêng cho từng phần PartOne…PartSeven và nhóm câu hỏi, bảng đáp án, cùng model nhiệm vụ Speaking/Writing chuyên biệt.",
    ],
    authFlow: [
      "Khi đăng nhập, hệ thống cấp JWT; client lưu phiên và gắn token vào request API qua Axios interceptor.",
      "auth.middleware xác minh token và tải người dùng; middleware theo vai trò như studentAuth bảo vệ API của từng portal.",
      "Lượt thi có thêm một lớp bảo vệ: middleware attemptAccess xác minh người gọi sở hữu lượt thi đang hoạt động và chưa hết hạn trước khi trả câu hỏi hoặc nhận câu trả lời.",
    ],
    challenges: [
      {
        challenge:
          "Mô hình hóa đầy đủ bài thi TOEIC — bảy phần Listening & Reading có cấu trúc nhóm câu hỏi khác nhau, cộng thêm Speaking và Writing — mà không dồn mọi thứ vào JSON thiếu kiểu dữ liệu.",
        solution:
          "Chuẩn hóa từng phần thành model Prisma rõ ràng, tổng cộng hơn 60 model, với quan hệ có kiểu cho nhóm câu hỏi và đáp án. Số bảng nhiều hơn nhưng đổi lại có type-safety xuyên suốt và truy vấn chấm điểm từng phần đơn giản.",
      },
      {
        challenge:
          "Tự động chấm Speaking sẽ thiếu tin cậy nếu mô hình chỉ nhìn thấy văn bản, vì chất lượng phát âm bị mất trong bản chuyển âm sạch.",
        solution:
          "Pipeline đưa độ tin cậy từ Speech-to-Text vào prompt chấm với quy tắc rõ ràng: độ tin cậy cao thường tương ứng phát âm rõ, độ tin cậy thấp cần chấm thận trọng. Gemini bị ràng buộc bởi rubric năm tiêu chí và phải phản hồi theo từng tiêu chí.",
      },
      {
        challenge:
          "Dữ liệu thanh toán phải nhất quán kể cả khi người dùng đóng trình duyệt giữa quá trình checkout.",
        solution:
          "Xem IPN server-to-server của VNPay là nguồn sự thật, xác minh return URL trình duyệt riêng và mô hình hóa trạng thái EnrollmentDraft → SeatReservation → PaymentTransaction để có thể đối soát checkout bị bỏ dở.",
      },
      {
        challenge: "Giữ công bằng cho bài thi đầu vào trực tuyến mà không giám sát xâm lấn.",
        solution:
          "Kết hợp kiểm tra quyền truy cập lượt thi phía máy chủ với phát hiện không hoạt động và chuyển tab; hành vi đáng ngờ được ghi vào lượt thi thay vì chặn cứng học viên có kết nối mạng không ổn định.",
      },
    ],
    performanceAccessibility: [
      "Dữ liệu được kiểm tra ở cả hai biên — Zod trên biểu mẫu frontend và Zod/express-validator tại API — để đầu vào sai bị từ chối sớm.",
      "Dịch vụ backend có kiểm thử tích hợp Jest + Supertest và dùng prisma-mock để cô lập phụ thuộc.",
      "Media của bài thi được phục vụ qua Google Cloud Storage thay vì tiến trình API.",
    ],
    screenshots: [
      {
        src: "/images/projects/english-center-home.webp",
        label: "Trang công khai với lời kêu gọi làm bài thi đầu vào",
        variant: "lms",
      },
      {
        src: "/images/projects/english-center-student-schedule.webp",
        label: "Portal học viên — lịch học hằng tuần của các khóa đã ghi danh",
        variant: "lms",
      },
      {
        src: "/images/projects/english-center-admin-statistics.webp",
        label: "Thống kê quản trị — dashboard ghi danh và doanh thu",
        variant: "lms",
      },
    ],
    stack: [
      { ...caseStudies["english-center"].stack[0], label: "Frontend" },
      { ...caseStudies["english-center"].stack[1], label: "Backend" },
      { ...caseStudies["english-center"].stack[2], label: "Dịch vụ & kiểm thử" },
    ],
    learnings: [
      "Thiết kế schema mang lại lợi ích tích lũy: đầu tư sớm vào các model rõ ràng cho miền nghiệp vụ phức tạp như bài thi TOEIC giúp việc chấm điểm, tạo dữ liệu mẫu và kiểm thử đơn giản hơn đáng kể về sau.",
      "Tính năng AI cần cơ chế bảo vệ chứ không chỉ cần prompt; đưa độ tin cậy của bản chuyển âm vào rubric và yêu cầu đầu ra có cấu trúc giúp kết quả chấm điểm thực sự sử dụng được.",
      "Luồng thanh toán là một máy trạng thái: mô hình hóa rõ bản nháp, giữ chỗ và giao dịch giúp xử lý được các trường hợp VNPay bị hủy, thất bại hoặc IPN lặp.",
      "Các portal theo vai trò có nhiều điểm chung hơn khác biệt; tách lớp bố cục và service dùng chung từ sớm giúp bốn portal dễ bảo trì.",
    ],
  },

  foodstall: {
    tagline:
      "Nền tảng hướng dẫn âm thanh theo vị trí cho hội chợ và triển lãm, gồm ứng dụng khách tham quan, portal thương nhân và dashboard quản trị.",
    overview: [
      "Food Stall là monorepo sẵn sàng triển khai cho hệ thống hướng dẫn âm thanh theo vị trí tại gian hàng ẩm thực, triển lãm, hội chợ và điểm du lịch. Khách khám phá các điểm quan tâm (POI) và nghe thuyết minh tự động được kích hoạt khi đến gần bằng GPS hoặc quét mã QR.",
      "Nền tảng có ba bề mặt sử dụng — ứng dụng khách tham quan Expo/React Native, portal thương nhân React và dashboard quản trị React — dùng chung một API Express/TypeScript với Prisma trên MySQL và Socket.IO để giám sát thời gian thực.",
    ],
    problem:
      "Khách tại hội chợ và triển lãm thường đi qua gian hàng mà thiếu thông tin, trong khi hướng dẫn viên không thể phục vụ ở quy mô lớn. Thương nhân cần công cụ tự phục vụ để xuất bản nội dung thuyết minh, quản trị viên cần kiểm soát nội dung được công khai và theo dõi hoạt động hệ thống trực tiếp, còn khách cần phần thuyết minh tự phát khi họ đến một điểm thú vị — kể cả khi kết nối chập chờn.",
    targetUsers: [
      "Khách tham quan / du khách — xem tour, theo dõi vị trí trên bản đồ, quét mã QR và nghe thuyết minh tự động.",
      "Thương nhân — quản lý POI, media và nội dung âm thanh, đồng thời xem phân tích cho gian hàng.",
      "Quản trị viên — duyệt POI, xây dựng tour, quản lý người dùng và giám sát hoạt động hệ thống trực tiếp.",
    ],
    role: "Lập trình viên Full-stack: xây dựng API Express gồm lớp giám sát thời gian thực, ứng dụng Expo trên di động và cả hai dashboard web.",
    features: [
      {
        title: "Tự động thuyết minh theo khoảng cách GPS",
        description:
          "Một proximity service riêng trên ứng dụng di động theo dõi vị trí khách và phát âm thanh khi họ đi vào bán kính của POI; lịch sử phát ngăn cùng nội dung bị kích hoạt lặp lại.",
      },
      {
        title: "Quét QR dự phòng",
        description:
          "Mỗi POI có mã QR được sinh tự động bằng qrcode ở backend và quét bằng expo-camera trên thiết bị, nhờ đó thuyết minh vẫn hoạt động trong nhà hoặc tại nơi GPS thiếu tin cậy.",
      },
      {
        title: "Âm thanh hỗ trợ ngoại tuyến",
        description:
          "AudioManager điều phối dịch vụ TTS và bộ nhớ đệm âm thanh trong hệ thống tệp cục bộ bằng expo-file-system, nên nội dung đã tải có thể phát lại mà không cần gọi mạng.",
      },
      {
        title: "TTS phía máy chủ có dịch thuật",
        description:
          "Backend cung cấp endpoint xem trước TTS, đưa văn bản qua Google Translate và google-tts-api để thương nhân tạo thuyết minh đa ngôn ngữ mà không cần tự thu âm.",
      },
      {
        title: "Quy trình xuất bản POI",
        description:
          "Thương nhân tạo và chỉnh sửa POI trong portal; quản trị viên xem xét và phê duyệt trước khi nội dung được công khai. Luồng được mô tả trong docs/poi-publish-flow.md và được thực thi bằng các API route theo vai trò.",
      },
      {
        title: "Giám sát quản trị thời gian thực",
        description:
          "Socket.IO vận hành trang giám sát trực tiếp: bộ theo dõi kết nối, hàng đợi kết nối và dịch vụ nhật ký hoạt động truyền sự kiện đến dashboard quản trị.",
      },
      {
        title: "Bản đồ, tour và phân tích",
        description:
          "Quản trị viên xây dựng tour từ các POI đã duyệt và xem bản đồ địa điểm bằng Leaflet; dashboard thương nhân và quản trị hiển thị phân tích Chart.js dựa trên lịch sử phát âm thanh.",
      },
    ],
    architecture: [
      "Monorepo gồm ba ứng dụng và một dịch vụ: mobile/ (Expo 54, React Native 0.81, Expo Router), frontend/ (React 19, Vite, Ant Design), backend/ (Express 5, Prisma, Socket.IO), cùng docs/ và PRD.",
      "API được định phiên bản dưới /api/v1; thư mục route, controller và service chia theo vai trò tourist, merchant, admin để mỗi bề mặt có hợp đồng rõ ràng và tối giản.",
      "Schema Prisma chia theo miền nghiệp vụ thành các tệp user, merchant, poi, tour và tracking, sau đó hợp nhất vào một nguồn dữ liệu MySQL.",
      "Chức năng thời gian thực được tách trong lớp dịch vụ giám sát gồm bộ theo dõi kết nối, hàng đợi kết nối và nhật ký hoạt động phía sau Socket.IO.",
      "Middleware bảo mật được tích hợp vào ứng dụng Express: Helmet, danh sách CORS cho phép, giới hạn tần suất, xác minh JWT và kiểm tra request.",
    ],
    frontendStructure: [
      "Dashboard web được tổ chức theo nhóm người dùng: pages/admin gồm dashboard, giám sát, POI, bản đồ POI, tour và người dùng; pages/merchant gồm dashboard, POI, bản đồ, lịch sử và hồ sơ, với route guard theo vai trò.",
      "Ant Design 6 cung cấp hệ thống component; Zustand quản lý trạng thái client; React Hook Form + Zod xử lý biểu mẫu và validation.",
      "Leaflet/react-leaflet hiển thị bản đồ POI; Chart.js qua react-chartjs-2 hiển thị phân tích; socket.io-client đăng ký sự kiện giám sát trực tiếp.",
      "Ứng dụng di động dùng điều hướng theo tệp của Expo Router, với thư mục tính năng audio, map, qr, tour và lớp dịch vụ riêng cho phát âm thanh cùng phát hiện khoảng cách.",
    ],
    backendIntegration: [
      "Xác thực JWT với mật khẩu băm bằng bcrypt và phân quyền cho ba vai trò; đặt lại mật khẩu bằng OTP qua email với Nodemailer.",
      "Giới hạn tần suất bằng express-rate-limit, header Helmet và danh sách CORS cho phép bảo vệ API; libphonenumber-js kiểm tra số điện thoại.",
      "Multer quản lý media tải lên trong uploads/; mã QR được sinh phía máy chủ cho từng POI.",
      "Winston cung cấp log có cấu trúc; endpoint kiểm tra sức khỏe và quy trình tắt an toàn hỗ trợ vận hành.",
    ],
    dataModel: [
      "User + Role mô hình hóa RBAC; Merchant mở rộng người dùng với quyền sở hữu gian hàng.",
      "PointOfInterest lưu dữ liệu địa lý và trạng thái xuất bản; PoiAudio lưu các biến thể thuyết minh đã tạo.",
      "Tour và TourPoi ghép các POI đã duyệt thành lộ trình có thứ tự.",
      "UserSession và AudioPlayHistory theo dõi lượt ghé thăm và nội dung thực tế đã phát — nguồn dữ liệu thô cho phân tích.",
      "PasswordResetOtp hỗ trợ luồng đặt lại mật khẩu bằng OTP.",
    ],
    authFlow: [
      "Đăng nhập cấp JWT dùng chung cho dashboard web và ứng dụng di động; route guard phía frontend chuyển người dùng đến portal phù hợp với vai trò.",
      "Yêu cầu đặt lại mật khẩu tạo OTP dùng một lần, gửi qua email và xác minh phía máy chủ trước khi cho phép đặt mật khẩu mới.",
      "Kết nối Socket.IO của dashboard giám sát được connection-tracker service theo dõi theo từng phiên.",
    ],
    challenges: [
      {
        challenge:
          "Kích hoạt thuyết minh bằng GPS mà không làm hao pin hoặc phát lặp cùng âm thanh mỗi vài giây khi tọa độ dao động.",
        solution:
          "Proximity service riêng đóng gói việc theo dõi vị trí và kiểm tra bán kính; AudioPlayHistory ghi nội dung đã phát để POI không kích hoạt lại khi khách vẫn ở gần.",
      },
      {
        challenge:
          "Âm thanh phải tiếp tục hoạt động tại địa điểm đông người có kết nối thiếu ổn định.",
        solution:
          "AudioManager trên di động kiểm tra bộ nhớ đệm hệ thống tệp trước khi yêu cầu TTS từ backend; âm thanh tải về được lưu để phát ngoại tuyến về sau.",
      },
      {
        challenge:
          "Quản trị viên cần tin tưởng nội dung khách nhìn thấy, nhưng thương nhân lại là người tự biên soạn nội dung.",
        solution:
          "Quy trình xuất bản tách việc biên soạn khỏi công khai: route thương nhân chỉ sửa POI bản nháp thuộc quyền sở hữu, còn phê duyệt của quản trị viên mới bật khả năng hiển thị. Quy tắc được thực thi bằng lớp route/controller/service theo vai trò chứ không chỉ kiểm tra trên UI.",
      },
      {
        challenge:
          "Giám sát trực tiếp phải xử lý nhiều kết nối socket đồng thời mà không làm dashboard quá tải.",
        solution:
          "Lớp giám sát được chia thành ba dịch vụ — theo dõi kết nối, hàng đợi kết nối và nhật ký hoạt động — để sự kiện được đệm và truyền có trật tự thay vì đẩy socket event thô vào UI.",
      },
    ],
    performanceAccessibility: [
      "Middleware nén và REST endpoint có phiên bản giúp payload API gọn cho client di động.",
      "Bộ nhớ đệm âm thanh ngoại tuyến loại bỏ các lượt gọi TTS lặp lại, vốn là thao tác tốn kém nhất hệ thống.",
      "Giới hạn tần suất và danh sách CORS cho phép bảo vệ API khỏi lạm dụng mà không ảnh hưởng client hợp lệ.",
    ],
    screenshots: [
      {
        src: "/images/projects/foodstall-admin-dashboard.webp",
        label: "Dashboard quản trị — POI có lượt phát cao nhất và phân bố cách kích hoạt",
        variant: "map",
      },
      {
        src: "/images/projects/foodstall-admin-map.webp",
        label: "Bản đồ POI quản trị — xem các điểm quan tâm trên Leaflet",
        variant: "map",
      },
      {
        src: "/images/projects/foodstall-monitoring.webp",
        label: "Giám sát thời gian thực — các phiên đang hoạt động qua Socket.IO",
        variant: "map",
      },
      {
        src: "/images/projects/foodstall-merchant-pois.webp",
        label: "Portal thương nhân — quản lý POI cùng trạng thái phê duyệt",
        variant: "map",
      },
    ],
    stack: [
      { ...caseStudies.foodstall.stack[0], label: "Frontend web" },
      { ...caseStudies.foodstall.stack[1], label: "Di động" },
      { ...caseStudies.foodstall.stack[2], label: "Backend" },
    ],
    learnings: [
      "Sản phẩm đa nền tảng phụ thuộc sống còn vào hợp đồng API; chia route, controller và service theo vai trò giúp ba client rất khác nhau vẫn nhất quán.",
      "Ràng buộc di động như pin và kết nối cần định hình kiến trúc từ sớm; proximity service và bộ nhớ đệm âm thanh tồn tại vì bài toán yêu cầu, không phải phần bổ sung về sau.",
      "Tính năng thời gian thực cần lớp dịch vụ riêng; đẩy socket event thô thẳng vào dashboard không thể chịu được tải đồng thời.",
      "Tài liệu trong repository như PRD, flow và phân tích schema là một phần của sản phẩm, giúp quy trình phê duyệt và pipeline âm thanh có thể được xem xét rõ ràng.",
    ],
  },
};

export function getCaseStudy(slug: string, locale: Locale): CaseStudy {
  const study = caseStudies[slug];
  if (locale === "en" || !vietnameseCaseStudies[slug]) return study;
  return { ...study, ...vietnameseCaseStudies[slug] };
}
