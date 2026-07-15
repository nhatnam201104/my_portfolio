import { experience } from "~/data/experience";

export interface NavItem {
  label: string;
  /** Section id on the home page. */
  sectionId: string;
  href: string;
}

const ALL_NAV_ITEMS: NavItem[] = [
  { label: "About", sectionId: "about", href: "/#about" },
  { label: "Experience", sectionId: "experience", href: "/#experience" },
  { label: "Projects", sectionId: "projects", href: "/#projects" },
  { label: "Skills", sectionId: "skills", href: "/#skills" },
  { label: "Contact", sectionId: "contact", href: "/#contact" },
];

/** Nav items whose backing section actually has data. */
export const navItems: NavItem[] = ALL_NAV_ITEMS.filter(
  (item) => item.sectionId !== "experience" || experience.length > 0,
);
