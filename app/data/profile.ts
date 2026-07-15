import type { Profile } from "./types";

/**
 * Central place for personal information — edit this file only,
 * never hard-code these values inside components.
 */
export const profile: Profile = {
  // TODO: Confirm project detail — full display name for the site.
  name: "Nhat Nam",
  role: "Full-stack Developer",
  tagline: "I build reliable backends and the interfaces on top of them.",
  email: "nhatnam201104@gmail.com",
  location: "Ho Chi Minh City, Vietnam",
  github: "https://github.com/nhatnam201104",
  // TODO: Confirm project detail — add real LinkedIn profile URL.
  linkedin: "https://www.linkedin.com/in/nguyen-nhat-nam-301917248/",
  resume: "/resume.pdf",
};

/**
 * Canonical production URL, including the /porfolio base path.
 * Must stay in sync with BASE_PATH in vite.config.ts.
 */
export const SITE_URL = "https://dnnamtech.site/portfolio";
