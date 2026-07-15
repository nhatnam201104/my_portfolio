import { Moon, Sun } from "lucide-react";

import { usePreferences } from "~/contexts/Preferences";

export function PreferenceControls({ mobile = false }: { mobile?: boolean }) {
  const { locale, setLocale, theme, toggleTheme, t } = usePreferences();
  return (
    <div className={`flex items-center gap-2 rounded-md ${mobile ? "w-full justify-between border border-edge px-3 py-2" : "h-10 px-2"}`}>
      <button type="button" onClick={() => setLocale(locale === "en" ? "vi" : "en")} aria-label={t.switchLanguage} className="font-mono text-xs font-semibold text-heading hover:text-accent focus-visible:text-accent">{locale.toUpperCase()}</button>
      <span aria-hidden="true" className="h-4 w-px bg-edge" />
      <button type="button" onClick={toggleTheme} aria-label={t.switchTheme} className="inline-flex h-8 w-8 items-center justify-center rounded text-heading hover:bg-accent-soft hover:text-accent">
        {theme === "dark" ? <Sun aria-hidden="true" className="h-4 w-4" /> : <Moon aria-hidden="true" className="h-4 w-4" />}
      </button>
    </div>
  );
}
