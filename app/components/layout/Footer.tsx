import { Github, Linkedin } from "lucide-react";

import { IconLink } from "~/components/ui/IconLink";
import { usePreferences } from "~/contexts/Preferences";
import { profile } from "~/data/profile";

/** Minimal site footer. */
export function Footer() {
  const { t } = usePreferences();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-edge py-10">
      <div className="mx-auto flex max-w-content flex-col items-center gap-4 px-6 text-center lg:px-10">
        <div className="flex items-center gap-1">
          <IconLink href={profile.github} label="GitHub" icon={Github} />
          {profile.linkedin ? (
            <IconLink href={profile.linkedin} label="LinkedIn" icon={Linkedin} />
          ) : null}
        </div>
        <p className="font-mono text-xs text-muted">
          © {year} {profile.name}. {t.footer}
        </p>
      </div>
    </footer>
  );
}
