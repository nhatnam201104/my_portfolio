import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

import { navItems } from "./navigation";
import { PreferenceControls } from "./PreferenceControls";
import { profile } from "~/data/profile";
import { withBase } from "~/utils/base";
import { usePreferences } from "~/contexts/Preferences";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Slide-in navigation panel for small screens. */
export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { t } = usePreferences();
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            type="button"
            aria-label={t.closeMenu}
            tabIndex={-1}
            className="fixed inset-0 z-40 bg-surface/70 backdrop-blur-sm md:hidden"
            onClick={onClose}
            initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: prefersReducedMotion ? 1 : 0 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t.siteNavigation}
            className="fixed inset-y-0 right-0 z-50 flex w-[min(20rem,80vw)] flex-col border-l border-edge bg-surface-soft p-8 shadow-card md:hidden"
            initial={prefersReducedMotion ? { x: 0 } : { x: "100%" }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { x: 0, opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={t.closeMenu}
              className="mb-8 inline-flex h-11 w-11 items-center justify-center self-end rounded-md text-heading hover:text-accent"
            >
              <X aria-hidden="true" className="h-6 w-6" />
            </button>

            <nav aria-label={t.mobileNavigation}>
              <ul className="flex flex-col gap-2">
                {navItems.map((item, index) => (
                  <li key={item.sectionId}>
                    <a
                      href={item.href}
                      onClick={onClose}
                      className="flex items-baseline gap-3 rounded-md px-3 py-3 text-lg text-heading transition-colors hover:text-accent focus-visible:text-accent"
                    >
                      <span aria-hidden="true" className="font-mono text-sm text-accent">
                        0{index + 1}.
                      </span>
                      {t.nav[index]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href={withBase(profile.resume)}
              target="_blank"
              rel="noreferrer noopener"
              onClick={onClose}
              className="mt-8 rounded-md border border-accent px-6 py-3 text-center font-mono text-sm text-accent transition-colors hover:bg-accent-soft"
            >
              {t.resume}
            </a>
            <div className="mt-4"><PreferenceControls mobile /></div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
