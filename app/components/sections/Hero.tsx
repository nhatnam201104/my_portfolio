import { ArrowRight, Download, Github, Linkedin } from "lucide-react";

import { IconLink } from "~/components/ui/IconLink";
import { Reveal } from "~/components/ui/Reveal";
import { profile } from "~/data/profile";
import { withBase } from "~/utils/base";
import { usePreferences } from "~/contexts/Preferences";

/** Above-the-fold introduction. */
export function Hero() {
  const { locale, t } = usePreferences();
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-content flex-col justify-center px-6 pt-header lg:px-10"
    >
      <Reveal>
        <p className="mb-5 font-mono text-sm text-accent">{t.heroGreeting}</p>
      </Reveal>

      <Reveal delay={0.08}>
        <h1 id="hero-heading" className="font-display text-hero font-bold text-heading">
          {profile.name}.
        </h1>
      </Reveal>

      <Reveal delay={0.16}>
        <p className="mt-2 font-display text-hero-sub font-semibold text-body">
          {locale === "vi" ? "Tôi xây dựng backend đáng tin cậy và giao diện trên đó." : profile.tagline}
        </p>
      </Reveal>

      <Reveal delay={0.24}>
        {locale === "vi" ? (
          <p className="mt-6 max-w-prose text-base leading-relaxed sm:text-lg">{t.heroDescription}</p>
        ) : (
        <p className="mt-6 max-w-prose text-base leading-relaxed sm:text-lg">
          I&rsquo;m a {profile.role} based in {profile.location}, strongest on the backend
          — designing REST APIs, data models, and auth flows with Node.js, Express, and
          Prisma/MySQL — and equally at home shipping the React and React Native
          interfaces on top of them.
        </p>
        )}
      </Reveal>

      <Reveal delay={0.32}>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 font-mono text-sm font-medium text-surface transition-colors hover:bg-accent/85"
          >
            {t.viewWork}
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
            />
          </a>
          <a
            href="#contact"
            className="rounded-md border border-accent px-6 py-3.5 font-mono text-sm text-accent transition-colors hover:bg-accent-soft"
          >
            {t.contactMe}
          </a>

          <span aria-hidden="true" className="hidden h-6 w-px bg-edge sm:block" />

          <div className="flex items-center gap-1">
            <IconLink href={profile.github} label="GitHub" icon={Github} />
            {profile.linkedin ? (
              <IconLink href={profile.linkedin} label="LinkedIn" icon={Linkedin} />
            ) : null}
            <IconLink
              href={withBase(profile.resume)}
              label={t.downloadResume}
              icon={Download}
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
