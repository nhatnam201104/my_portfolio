export interface Profile {
  name: string;
  role: string;
  tagline: string;
  email: string;
  location: string;
  github: string;
  linkedin: string;
  resume: string;
}

export interface ExperienceItem {
  company: string;
  position: string;
  start: string;
  end: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface FeaturedProject {
  slug: string;
  name: string;
  tagline: string;
  problem: string;
  role: string;
  timeframe: string;
  highlights: string[];
  technologies: string[];
  github: string;
  /** Live demo URL — only set when the repository actually provides one. */
  demo?: string;
  caseStudyPath: string;
  previewVariant: "lms" | "map";
  /** Real screenshot shown in the home-page browser mockup. */
  previewImage?: string;
}

export interface CaseStudyFeature {
  title: string;
  description: string;
}

export interface CaseStudyScreenshot {
  /** Path under /public, or undefined while a real screenshot is pending. */
  src?: string;
  label: string;
  variant: "lms" | "map";
}

export interface CaseStudy {
  slug: string;
  name: string;
  tagline: string;
  timeframe: string;
  overview: string[];
  problem: string;
  targetUsers: string[];
  role: string;
  features: CaseStudyFeature[];
  architecture: string[];
  frontendStructure: string[];
  backendIntegration: string[];
  dataModel: string[];
  authFlow: string[];
  challenges: ChallengeSolution[];
  performanceAccessibility: string[];
  screenshots: CaseStudyScreenshot[];
  stack: SkillGroup[];
  github: string;
  demo?: string;
  learnings: string[];
}

export interface OtherProject {
  name: string;
  description: string;
  technologies: string[];
  github: string;
  demo?: string;
  featured: boolean;
}
