import { Github, Linkedin, Mail } from "lucide-react";

import { IconLink } from "~/components/ui/IconLink";
import { Reveal } from "~/components/ui/Reveal";
import { profile } from "~/data/profile";
import { usePreferences } from "~/contexts/Preferences";

/** Closing call to action. */
export function Contact() {
  const { t } = usePreferences();
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-content scroll-mt-header px-6 py-section lg:px-10"
    >
      <Reveal className="mx-auto max-w-prose text-center">
        <p className="font-mono text-sm text-accent">{t.contactEyebrow}</p>
        <h2
          id="contact-heading"
          className="mt-4 font-display text-section-title text-heading"
        >
          {t.contactTitle}
        </h2>
        <p className="mt-5 leading-relaxed">{t.contactText}</p>

        <div className="mt-10 flex flex-col items-center gap-6">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 font-mono text-sm font-medium text-surface transition-colors hover:bg-accent/85"
          >
            <Mail aria-hidden="true" className="h-4 w-4" />
            {t.sayHello}
          </a>

          <div className="flex items-center gap-1">
            <IconLink href={profile.github} label="GitHub" icon={Github} />
            {profile.linkedin ? (
              <IconLink href={profile.linkedin} label="LinkedIn" icon={Linkedin} />
            ) : null}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
