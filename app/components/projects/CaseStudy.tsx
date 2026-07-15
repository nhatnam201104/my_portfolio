import { Link } from "@remix-run/react";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import type { ReactNode } from "react";

import { ProjectPreview } from "./ProjectPreview";
import { Reveal } from "~/components/ui/Reveal";
import { TechTag } from "~/components/ui/TechTag";
import { usePreferences } from "~/contexts/Preferences";
import { getCaseStudy } from "~/data/localized-case-studies";
import type { CaseStudy as CaseStudyData } from "~/data/types";
import { withBase } from "~/utils/base";

interface CaseStudyProps {
  study: CaseStudyData;
}

/** Long-form case study layout shared by /projects/* routes. */
export function CaseStudy({ study }: CaseStudyProps) {
  const { locale, t } = usePreferences();
  const content = getCaseStudy(study.slug, locale);

  return (
    <article className="mx-auto max-w-content px-6 pb-section pt-[calc(theme(spacing.header)+2.5rem)] lg:px-10">
      <Reveal>
        <Link
          to="/#projects"
          className="group inline-flex items-center gap-2 font-mono text-sm text-body transition-colors hover:text-accent"
        >
          <ArrowLeft
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:-translate-x-1"
          />
          {t.allProjects}
        </Link>

        <p className="mt-8 font-mono text-xs text-accent">
          {t.caseStudy} · {content.timeframe}
        </p>
        <h1 className="mt-2 font-display text-hero-sub font-bold text-heading">
          {content.name}
        </h1>
        <p className="mt-4 max-w-prose text-lg leading-relaxed">{content.tagline}</p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={content.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-md border border-accent px-5 py-2.5 font-mono text-sm text-accent transition-colors hover:bg-accent-soft"
          >
            <Github aria-hidden="true" className="h-4 w-4" />
            {t.viewRepository}
          </a>
          {content.demo ? (
            <a
              href={content.demo}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 font-mono text-sm text-body transition-colors hover:text-accent"
            >
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
              {t.liveDemo}
            </a>
          ) : null}
        </div>
      </Reveal>

      <div className="mt-16 space-y-16">
        <StudySection title={t.overview}>
          {content.overview.map((paragraph) => (
            <p key={paragraph} className="max-w-prose leading-relaxed">
              {paragraph}
            </p>
          ))}
        </StudySection>

        <StudySection title={t.problem}>
          <p className="max-w-prose leading-relaxed">{content.problem}</p>
        </StudySection>

        <div className="grid gap-12 lg:grid-cols-2">
          <StudySection title={t.targetUsers}>
            <BulletList items={content.targetUsers} />
          </StudySection>
          <StudySection title={t.myRole}>
            <p className="max-w-prose leading-relaxed">{content.role}</p>
          </StudySection>
        </div>

        <StudySection title={t.coreFeatures}>
          <div className="grid gap-5 md:grid-cols-2">
            {content.features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-lg border border-edge bg-surface-soft p-6 shadow-card"
              >
                <h3 className="font-display text-base font-semibold text-heading">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </StudySection>

        <StudySection title={t.technicalArchitecture}>
          <BulletList items={content.architecture} />
        </StudySection>

        <div className="grid gap-12 lg:grid-cols-2">
          <StudySection title={t.frontendStructure}>
            <BulletList items={content.frontendStructure} />
          </StudySection>
          <StudySection title={t.backendIntegration}>
            <BulletList items={content.backendIntegration} />
          </StudySection>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <StudySection title={t.dataModel}>
            <BulletList items={content.dataModel} />
          </StudySection>
          <StudySection title={t.authenticationFlow}>
            <BulletList items={content.authFlow} />
          </StudySection>
        </div>

        <StudySection title={t.challenges}>
          <div className="space-y-5">
            {content.challenges.map((item) => (
              <div
                key={item.challenge}
                className="rounded-lg border border-edge bg-surface-soft p-6 shadow-card"
              >
                <p className="text-sm leading-relaxed text-heading">
                  <span className="font-mono text-xs text-accent">{t.challenge} — </span>
                  {item.challenge}
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  <span className="font-mono text-xs text-accent">{t.solution} — </span>
                  {item.solution}
                </p>
              </div>
            ))}
          </div>
        </StudySection>

        <StudySection title={t.performance}>
          <BulletList items={content.performanceAccessibility} />
        </StudySection>

        <StudySection title={t.screenshots}>
          <div className="grid gap-6 md:grid-cols-2">
            {content.screenshots.map((screenshot) => (
              <div key={screenshot.label}>
                {screenshot.src ? (
                  <img
                    src={withBase(screenshot.src)}
                    alt={screenshot.label}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    className="w-full rounded-lg border border-edge shadow-card"
                  />
                ) : (
                  <ProjectPreview variant={screenshot.variant} label={screenshot.label} />
                )}
                <p className="mt-3 text-center font-mono text-xs text-muted">
                  {screenshot.label}
                </p>
              </div>
            ))}
          </div>
        </StudySection>

        <StudySection title={t.stack}>
          <div className="grid gap-5 md:grid-cols-3">
            {content.stack.map((group) => (
              <div
                key={group.label}
                className="rounded-lg border border-edge bg-surface-soft p-6 shadow-card"
              >
                <h3 className="mb-4 font-mono text-sm text-accent">{group.label}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <TechTag key={item}>{item}</TechTag>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </StudySection>

        <StudySection title={t.learnings}>
          <BulletList items={content.learnings} />
        </StudySection>
      </div>
    </article>
  );
}

function StudySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section aria-label={title}>
        <h2 className="mb-5 flex items-center gap-3 font-display text-xl font-semibold text-heading">
          {title}
          <span aria-hidden="true" className="h-px max-w-40 flex-1 bg-edge" />
        </h2>
        <div className="space-y-4">{children}</div>
      </section>
    </Reveal>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex max-w-prose gap-3 text-sm leading-relaxed">
          <span
            aria-hidden="true"
            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
