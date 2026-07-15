/** Keyboard users can jump straight past the fixed header. */
export function SkipLink() {
  const { t } = usePreferences();
  return (
    <a
      href="#main-content"
      className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-md bg-accent px-4 py-2 font-mono text-sm text-surface transition-transform focus-visible:translate-y-0"
    >
      {t.skip}
    </a>
  );
}
import { usePreferences } from "~/contexts/Preferences";
