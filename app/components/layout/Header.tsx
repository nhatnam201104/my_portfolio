import { Link, useLocation } from "@remix-run/react";
import { Menu } from "lucide-react";
import { useMemo, useState } from "react";

import { MobileMenu } from "./MobileMenu";
import { PreferenceControls } from "./PreferenceControls";
import { navItems } from "./navigation";
import { useActiveSection } from "~/hooks/useActiveSection";
import { useScrolled } from "~/hooks/useScrolled";
import { profile } from "~/data/profile";
import { withBase } from "~/utils/base";
import { usePreferences } from "~/contexts/Preferences";

const NO_SECTIONS: string[] = [];

/** Fixed site header with section-aware navigation. */
export function Header() {
  const { t } = usePreferences();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolled = useScrolled();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const sectionIds = useMemo(() => navItems.map((item) => item.sectionId), []);
  const activeSection = useActiveSection(isHome ? sectionIds : NO_SECTIONS);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        isScrolled ? "bg-surface/85 shadow-card backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-header max-w-content items-center justify-between px-6 lg:px-10">
        <Link
          to="/"
          aria-label={t.home}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-accent font-display text-lg font-semibold text-accent transition-colors hover:bg-accent-soft"
        >
          N
        </Link>

        <nav aria-label={t.siteNavigation} className="hidden md:block">
          <ol className="flex items-center gap-7">
            {navItems.map((item, index) => {
              const isActive = isHome && activeSection === item.sectionId;

              return (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`link-underline text-sm ${
                      isActive ? "text-accent" : "text-body"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="mr-1.5 font-mono text-xs text-accent"
                    >
                      0{index + 1}.
                    </span>
                    {t.nav[index]}
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="flex items-center gap-2">
          <PreferenceControls />
          <a
            href={withBase(profile.resume)}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden rounded-md border border-accent px-4 py-2 font-mono text-sm text-accent transition-colors hover:bg-accent-soft md:inline-block"
          >
            {t.resume}
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label={t.openMenu}
            aria-expanded={isMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-heading transition-colors hover:text-accent md:hidden"
          >
            <Menu aria-hidden="true" className="h-6 w-6" />
          </button>
        </div>
      </div>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
}
