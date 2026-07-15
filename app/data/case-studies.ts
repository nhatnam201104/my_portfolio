import type { CaseStudy } from "./types";

/**
 * Long-form case study content for /projects/* routes.
 * Everything below is derived from the repositories themselves —
 * READMEs, package.json files, Prisma schemas, source structure, and docs.
 */
export const caseStudies: Record<string, CaseStudy> = {
  "english-center": {
    slug: "english-center",
    name: "English Center",
    tagline:
      "A full-stack management and online testing platform for a TOEIC-focused English training center.",
    timeframe: "2026",
    overview: [
      "English Center is a web platform that supports the day-to-day operation of an English training center: admissions, enrollment, class scheduling, attendance, score management, payments, and a complete online TOEIC-style entrance exam.",
      "The system is a monorepo with an Express 5 + Prisma backend on MySQL and a React 18 + Vite frontend styled with Tailwind CSS. Four user roles — student, teacher, parent, and admin — each get their own portal with tailored layouts and permissions.",
    ],
    problem:
      "An English center runs many intertwined workflows: prospective students take an entrance assessment, enroll and pay for courses, attend scheduled classes, and get graded — while teachers manage sessions, parents follow their children's progress, and staff oversee everything. Doing this across spreadsheets and separate tools is slow and error-prone. The platform centralizes these workflows and moves the entrance exam fully online, including the hard part: assessing Speaking and Writing at scale.",
    targetUsers: [
      "Students — register for courses, take entrance exams, view schedules and scores, check in to class via QR code.",
      "Teachers — manage assigned classes, sessions, attendance, and grading through a dedicated portal.",
      "Parents — follow their children's enrollment, schedule, and results.",
      "Center staff / admins — manage users, courses, classrooms, schedules, payments, and statistics.",
    ],
    role: "Full-stack developer: designed the Prisma/MySQL schema, built the Express REST API with role-based access control, and implemented the React frontend across all four portals.",
    features: [
      {
        title: "TOEIC-style entrance exam engine",
        description:
          "Models the full TOEIC structure — Listening parts 1–4, Reading parts 5–7, Speaking tasks, and Writing tasks — with dedicated question banks, answer keys, and per-part scoring. Exam attempts are controlled server-side through attempt-access middleware.",
      },
      {
        title: "AI-assisted Speaking & Writing grading",
        description:
          "Speaking answers are transcribed with Google Cloud Speech-to-Text, then graded by a Gemini-based rubric across five criteria (pronunciation, grammar, vocabulary, fluency, task achievement — each 0–5). Writing uses an equivalent five-criteria rubric. Transcription confidence feeds the pronunciation score so the model stays conservative when audio is unclear.",
      },
      {
        title: "Anti-cheating for online tests",
        description:
          "Attempt access is validated per request, and inactivity/tab-switch detection flags suspicious behavior during Listening and Reading exams, with the approach documented for extension to Speaking and Writing.",
      },
      {
        title: "Enrollment and VNPay payments",
        description:
          "Online enrollment uses draft states and seat reservations, then hands off to VNPay. The backend verifies both the server-to-server IPN callback and the browser return URL, and records every payment transaction with an explicit status.",
      },
      {
        title: "Scheduling, attendance, and scores",
        description:
          "Courses, classrooms, weekly schedules, and per-session attendance are first-class models. Students check in with QR codes (html5-qrcode on the frontend), and teachers manage attendance records and course scores from their portal.",
      },
      {
        title: "Statistics and operations",
        description:
          "A statistics module aggregates operational data for staff, rendered with Recharts dashboards. Scheduled jobs (node-cron) and transactional email (Nodemailer) support recurring operations.",
      },
    ],
    architecture: [
      "Monorepo with two applications: Backend/ (Express 5, TypeScript, Prisma) and frontend/ (React 18, Vite, Tailwind CSS).",
      "The backend exposes a resource-oriented REST API — separate route modules for auth, courses, classrooms, enrollment, entrance exams, payments, schedules, statistics, students, teachers, and parents.",
      "Layered backend design: routes → controllers → services → Prisma, with DTOs and mappers per domain and Zod/express-validator at the boundaries.",
      "MySQL accessed exclusively through Prisma; the schema holds 60+ models covering users, courses, scheduling, and the full exam structure.",
      "External services isolated in dedicated modules: Google Cloud Speech-to-Text, Gemini (AI grading), Groq SDK, Google Cloud Storage for media, VNPay for payments.",
    ],
    frontendStructure: [
      "Feature-first organization: components/ split by audience (admin, auth, client, student, teacher, common) with per-role layouts/ and pages/.",
      "Client-facing pages cover the public site: home, admissions, enrollment, online exams (including a dedicated Speaking/Writing exam page), news, and payment results.",
      "Zustand stores handle client state; forms use React Hook Form with Zod resolvers; API access goes through a typed Axios service layer.",
      "Domain types live in types/ mirrored to backend DTOs, keeping the API contract explicit on both sides.",
    ],
    backendIntegration: [
      "JWT-based authentication with bcrypt password hashing; role checks enforced in middleware before controllers run.",
      "Google Cloud Speech-to-Text transcribes uploaded speaking audio; the transcription plus confidence score is passed into the Gemini grading prompt.",
      "VNPay integration builds signed payment URLs and verifies signatures on both IPN and return-URL callbacks.",
      "Multer handles audio/media uploads; Nodemailer sends transactional email; node-cron runs scheduled jobs.",
    ],
    dataModel: [
      "User + role-specific info tables (TeacherInfo, StudentInfo, ParentInfo) with a ParentStudent join for family links.",
      "Course → Classroom → Schedule → ScheduleSession → AttendanceRecord chain models the teaching operation.",
      "EnrollmentDraft, SeatReservation, and PaymentTransaction model the funnel from interest to paid enrollment.",
      "The entrance exam takes the largest share of the schema: per-part models (PartOne…PartSeven with question groups), answer-key tables, and dedicated Speaking/Writing task models.",
    ],
    authFlow: [
      "Login issues a JWT; the client stores the session and attaches the token to API calls via an Axios interceptor.",
      "auth.middleware verifies the token and loads the user; role-specific middleware (e.g. studentAuth) gates portal APIs.",
      "Exam attempts add a second layer: attemptAccess middleware validates that the requester owns an active, unexpired attempt before serving questions or accepting answers.",
    ],
    challenges: [
      {
        challenge:
          "Modeling the complete TOEIC exam structure — seven L&R parts with different question-group shapes, plus Speaking and Writing tasks — without collapsing everything into untyped JSON.",
        solution:
          "Normalized each part into explicit Prisma models (60+ overall) with typed relations for question groups and answer keys. More tables, but full type-safety end to end and straightforward per-part scoring queries.",
      },
      {
        challenge:
          "Grading Speaking automatically is unreliable if the model only sees text — pronunciation quality is lost in a clean transcript.",
        solution:
          "The pipeline forwards Speech-to-Text confidence scores into the grading prompt with explicit rules (high confidence → likely clear pronunciation; low → conservative scoring), and constrains Gemini to a strict five-criteria rubric with per-criterion feedback.",
      },
      {
        challenge:
          "Payments must stay consistent even when users close the browser mid-checkout.",
        solution:
          "Treats the server-to-server VNPay IPN as the source of truth, verifies the browser return URL separately, and models the funnel with EnrollmentDraft → SeatReservation → PaymentTransaction states so abandoned checkouts can be reconciled.",
      },
      {
        challenge: "Keeping online entrance exams fair without invasive proctoring.",
        solution:
          "Server-side attempt-access checks combined with inactivity and tab-switch detection; suspicious activity is recorded against the attempt rather than hard-blocking students on flaky networks.",
      },
    ],
    performanceAccessibility: [
      "Validation runs at both boundaries — Zod on the frontend forms and Zod/express-validator on the API — so bad input fails fast.",
      "Backend services covered by Jest + Supertest integration tests with prisma-mock for isolation.",
      "Media (exam audio) served through Google Cloud Storage rather than the API process.",
    ],
    screenshots: [
      {
        src: "/images/projects/english-center-home.webp",
        label: "Public landing page with entrance-test call to action",
        variant: "lms",
      },
      {
        src: "/images/projects/english-center-student-schedule.webp",
        label: "Student portal — weekly schedule across enrolled courses",
        variant: "lms",
      },
      {
        src: "/images/projects/english-center-admin-statistics.webp",
        label: "Admin statistics — enrollment and revenue dashboards",
        variant: "lms",
      },
    ],
    stack: [
      {
        label: "Frontend",
        items: [
          "React 18",
          "TypeScript",
          "Vite",
          "Tailwind CSS",
          "Zustand",
          "React Hook Form + Zod",
          "React Router 6",
          "Recharts",
          "html5-qrcode / qrcode.react",
        ],
      },
      {
        label: "Backend",
        items: [
          "Node.js + Express 5",
          "TypeScript",
          "Prisma ORM",
          "MySQL",
          "JWT + bcrypt",
          "Zod + express-validator",
          "Multer",
          "Nodemailer",
          "node-cron",
        ],
      },
      {
        label: "Services & testing",
        items: [
          "Google Cloud Speech-to-Text",
          "Gemini API",
          "Groq SDK",
          "Google Cloud Storage",
          "VNPay",
          "Jest + Supertest",
        ],
      },
    ],
    github: "https://github.com/nhatnam201104/english-center",
    learnings: [
      "Schema design pays compound interest: investing early in explicit models for a complex domain (a full TOEIC exam) made scoring, seeding, and testing dramatically simpler later.",
      "AI features need guardrails, not just prompts — passing transcription confidence into the rubric and demanding structured output made grading results usable.",
      "Payment flows are state machines: modeling drafts, reservations, and transactions explicitly made the VNPay edge cases (cancelled, failed, replayed IPN) tractable.",
      "Role-based portals share more than they differ — extracting common layout and service layers early kept four portals maintainable.",
    ],
  },

  foodstall: {
    slug: "foodstall",
    name: "Food Stall — Audio Tour Guide",
    tagline:
      "A location-based audio guide platform for food fairs and exhibitions, spanning a mobile visitor app, a merchant portal, and an admin dashboard.",
    timeframe: "2026",
    overview: [
      "Food Stall is a production-ready monorepo for a location-based audio guide system used in food stalls, exhibitions, fairs, and tourist spaces. Visitors discover points of interest (POIs) and hear automatic audio narration triggered by GPS proximity or QR scanning.",
      "The platform has three client surfaces — an Expo/React Native visitor app, a React merchant portal, and a React admin dashboard — backed by one Express/TypeScript API with Prisma on MySQL and Socket.IO for real-time monitoring.",
    ],
    problem:
      "Visitors at fairs and exhibitions walk past stalls without context, and human guides don't scale. Merchants need a self-service way to publish narrated content about their stalls, admins need control over what gets published plus live visibility into system activity, and visitors need narration that simply starts when they arrive somewhere interesting — even with patchy connectivity.",
    targetUsers: [
      "Visitors / tourists — browse tours, track their position on a map, scan QR codes, and listen to auto-played narration.",
      "Merchants — manage their POIs, media, and audio content, and view analytics for their stalls.",
      "Admins — approve POIs, build tours, manage users, and monitor live system activity.",
    ],
    role: "Full-stack developer: built the Express API including the real-time monitoring layer, plus the Expo mobile app and both web dashboards.",
    features: [
      {
        title: "GPS proximity auto-narration",
        description:
          "A dedicated proximity service on the mobile app watches the visitor's location and triggers audio playback when they enter a POI's radius, with play history preventing repeated triggering of the same narration.",
      },
      {
        title: "QR scanning fallback",
        description:
          "Every POI gets a generated QR code (qrcode on the backend, expo-camera on the device), so narration also works indoors or wherever GPS is unreliable.",
      },
      {
        title: "Offline-friendly audio",
        description:
          "An AudioManager orchestrates a TTS service and a local file-system audio cache (expo-file-system), so previously fetched narration plays without a network round-trip.",
      },
      {
        title: "Server-side TTS with translation",
        description:
          "The backend exposes a TTS preview endpoint that pipes text through Google Translate and google-tts-api, letting merchants generate multilingual narration without recording audio.",
      },
      {
        title: "POI publish workflow",
        description:
          "Merchants create and edit POIs in their portal; admins review and approve before anything goes live. The flow is documented in the repo (docs/poi-publish-flow.md) and enforced by per-role API routes.",
      },
      {
        title: "Real-time admin monitoring",
        description:
          "Socket.IO powers a live monitoring page: a connection tracker, a connection queue, and an activity log service stream events to the admin dashboard.",
      },
      {
        title: "Maps, tours, and analytics",
        description:
          "Admins build tours from approved POIs and see Leaflet-based maps of the venue; both merchant and admin dashboards render Chart.js analytics fed by audio play history.",
      },
    ],
    architecture: [
      "Monorepo with three apps and one service: mobile/ (Expo 54, React Native 0.81, Expo Router), frontend/ (React 19, Vite, Ant Design), backend/ (Express 5, Prisma, Socket.IO), plus docs/ and a PRD.",
      "The API is versioned under /api/v1 with route, controller, and service folders split by role — tourist, merchant, admin — so each surface has an explicit, minimal contract.",
      "Prisma schema is split by domain into separate files (user, merchant, poi, tour, tracking) composed into one MySQL datasource.",
      "Real-time concerns are isolated in a monitoring service layer (connection tracker, connection queue, activity log) behind Socket.IO.",
      "Security middleware baked into the Express app: Helmet, CORS allowlist, rate limiting, JWT verification, and request validation.",
    ],
    frontendStructure: [
      "Web dashboard organized by audience: pages/admin (dashboard, monitoring, POIs, POI map, tours, users) and pages/merchant (dashboard, POIs, map, history, profile) with route guards for role-based access.",
      "Ant Design 6 supplies the component system; Zustand manages client state; React Hook Form + Zod handle forms and validation.",
      "Leaflet/react-leaflet renders POI maps; Chart.js via react-chartjs-2 renders analytics; socket.io-client subscribes to live monitoring events.",
      "The mobile app uses Expo Router file-based navigation with feature folders (audio, map, qr, tour) and dedicated service layers for audio playback and proximity detection.",
    ],
    backendIntegration: [
      "JWT authentication with bcrypt hashing and role-based access control across three roles; OTP-based password reset over email (Nodemailer).",
      "Rate limiting (express-rate-limit), Helmet headers, and a CORS allowlist guard the API; libphonenumber-js validates phone input.",
      "Multer manages media uploads to an uploads/ store; QR codes are generated server-side per POI.",
      "Winston provides structured logging; a health-check endpoint and graceful shutdown support operations.",
    ],
    dataModel: [
      "User + Role model RBAC; Merchant extends a user with stall ownership.",
      "PointOfInterest holds geodata and publish state; PoiAudio stores generated narration variants.",
      "Tour and TourPoi compose approved POIs into ordered routes.",
      "UserSession and AudioPlayHistory track visits and what was actually played — the raw material for analytics.",
      "PasswordResetOtp backs the OTP reset flow.",
    ],
    authFlow: [
      "Login issues a JWT consumed by both web dashboards and the mobile app; guards on the frontend router redirect users to the portal matching their role.",
      "Password reset requests generate a one-time OTP delivered by email and verified server-side before allowing a new password.",
      "Socket.IO connections for the monitoring dashboard are tracked per session by the connection-tracker service.",
    ],
    challenges: [
      {
        challenge:
          "Triggering narration by GPS without draining the battery or replaying the same audio every few seconds as coordinates jitter.",
        solution:
          "A dedicated proximity service encapsulates location watching and radius checks, and AudioPlayHistory records what has already played so a POI does not re-trigger while the visitor lingers nearby.",
      },
      {
        challenge:
          "Audio must keep working in crowded venues where connectivity is unreliable.",
        solution:
          "The mobile AudioManager checks a local file-system cache before requesting TTS from the backend; fetched audio is cached for later offline playback.",
      },
      {
        challenge:
          "Admins need to trust what visitors see, but merchants author their own content.",
        solution:
          "A publish workflow separates authoring from publication: merchant routes only mutate their own draft POIs, and admin approval flips visibility — enforced by role-scoped route/controller/service layers rather than UI checks alone.",
      },
      {
        challenge:
          "Live monitoring needs to handle many concurrent socket connections without overwhelming the dashboard.",
        solution:
          "Monitoring is split into three services — connection tracker, connection queue, and activity log — so events are buffered and streamed in an orderly way instead of firing raw socket events at the UI.",
      },
    ],
    performanceAccessibility: [
      "Compression middleware and versioned REST endpoints keep API payloads lean for mobile clients.",
      "Offline audio caching removes repeated TTS round-trips — the most expensive call in the system.",
      "Rate limiting and CORS allowlisting protect the API from abuse without affecting legitimate clients.",
    ],
    screenshots: [
      {
        src: "/images/projects/foodstall-admin-dashboard.webp",
        label: "Admin dashboard — top POIs by plays and trigger distribution",
        variant: "map",
      },
      {
        src: "/images/projects/foodstall-admin-map.webp",
        label: "Admin POI map — reviewing points of interest on Leaflet",
        variant: "map",
      },
      {
        src: "/images/projects/foodstall-monitoring.webp",
        label: "Real-time monitoring — live sessions over Socket.IO",
        variant: "map",
      },
      {
        src: "/images/projects/foodstall-merchant-pois.webp",
        label: "Merchant portal — POI management with approval status",
        variant: "map",
      },
    ],
    stack: [
      {
        label: "Web frontend",
        items: [
          "React 19",
          "TypeScript",
          "Vite",
          "Ant Design 6",
          "Zustand",
          "React Hook Form + Zod",
          "Leaflet / react-leaflet",
          "Chart.js",
          "socket.io-client",
          "Framer Motion",
        ],
      },
      {
        label: "Mobile",
        items: [
          "Expo 54",
          "React Native 0.81",
          "Expo Router",
          "expo-location / expo-camera / expo-av",
          "expo-file-system (audio cache)",
          "react-native-maps",
        ],
      },
      {
        label: "Backend",
        items: [
          "Node.js + Express 5",
          "TypeScript",
          "Prisma ORM",
          "MySQL",
          "Socket.IO",
          "JWT + bcrypt",
          "express-rate-limit + Helmet",
          "google-tts-api + Google Translate",
          "Winston",
          "Nodemailer",
        ],
      },
    ],
    github: "https://github.com/nhatnam201104/food-stall",
    learnings: [
      "Multi-surface products live or die by the API contract — splitting routes, controllers, and services per role kept three very different clients consistent.",
      "Mobile constraints (battery, connectivity) should shape the architecture early; the proximity service and audio cache existed because the problem demanded them, not as afterthoughts.",
      "Real-time features need their own service layer — pushing raw socket events straight to a dashboard does not survive concurrency.",
      "Documentation in the repo (PRD, flow docs, schema analysis) is part of the product: it made the approval workflow and audio pipeline reviewable.",
    ],
  },
};
