import { experience } from "~/data/experience";
import { withBase } from "~/utils/base";

export interface NavItem {
  label: string;
  /** Section id on the home page. */
  sectionId: string;
  href: string;
}

const ALL_NAV_ITEMS: NavItem[] = [
  { label: "About", sectionId: "about", href: withBase("/#about") },
  { label: "Experience", sectionId: "experience", href: withBase("/#experience") },
  { label: "Projects", sectionId: "projects", href: withBase("/#projects") },
  { label: "Skills", sectionId: "skills", href: withBase("/#skills") },
  { label: "Contact", sectionId: "contact", href: withBase("/#contact") },
];

/** Nav items whose backing section actually has data. */
export const navItems: NavItem[] = ALL_NAV_ITEMS.filter(
  (item) => item.sectionId !== "experience" || experience.length > 0,
);
