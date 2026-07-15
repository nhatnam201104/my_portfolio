import type { Profile } from "./types";

/**
 * Central place for personal information — edit this file only,
 * never hard-code these values inside components.
 */
export const profile: Profile = {
  // TODO: Confirm project detail — full display name for the site.
  name: "Nhat Nam",
  role: "Frontend Developer",
  tagline: "I build accessible and performant web applications.",
  email: "nhatnam201104@gmail.com",
  location: "Ho Chi Minh City, Vietnam",
  github: "https://github.com/nhatnam201104",
  // TODO: Confirm project detail — add real LinkedIn profile URL.
  linkedin: "https://www.linkedin.com/in/nguyen-nhat-nam-301917248/",
  resume: "/resume.pdf",
};

/** Canonical production URL — replace once the site is deployed. */
// TODO: Confirm project detail — set the deployed domain.
export const SITE_URL = "http://localhost:5173";
