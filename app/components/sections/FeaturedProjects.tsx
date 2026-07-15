import { Link } from "@remix-run/react";
import { ArrowRight, Github } from "lucide-react";

import { ProjectPreview } from "~/components/projects/ProjectPreview";
import { Reveal } from "~/components/ui/Reveal";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { TechTag } from "~/components/ui/TechTag";
import { getFeaturedProjects } from "~/data/localized-projects";
import type { FeaturedProject } from "~/data/types";
import { usePreferences } from "~/contexts/Preferences";

/** Case-study style presentation of the two flagship projects. */
export function FeaturedProjects() {
  const { locale, t } = usePreferences();
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-content scroll-mt-header px-6 py-section lg:px-10"
    >
      <Reveal>
        <SectionHeading index="03" id="projects-heading">
          {t.projects}
        </SectionHeading>
      </Reveal>

      <div className="space-y-24">
        {getFeaturedProjects(locale).map((project, index) => (
          <FeaturedProjectCard
            key={project.slug}
            project={project}
            isReversed={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}

interface FeaturedProjectCardProps {
  project: FeaturedProject;
  isReversed: boolean;
}

function FeaturedProjectCard({ project, isReversed }: FeaturedProjectCardProps) {
  const { t } = usePreferences();
  return (
    <Reveal>
      <article
        aria-label={project.name}
        className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-12 ${
          isReversed ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <Link
          to={project.caseStudyPath}
          aria-label={`${project.name} — ${t.projectCaseStudy}`}
          className="group block rounded-lg transition-transform duration-300 ease-out-expo hover:-translate-y-1.5 focus-visible:-translate-y-1.5"
        >
          <ProjectPreview
            variant={project.previewVariant}
            label={`${project.name} — ${t.projectPreview}`}
            image={project.previewImage}
          />
        </Link>

        <div>
          <p className="font-mono text-xs text-accent">
            {t.featuredProject} · {project.timeframe}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-heading">
            <Link
              to={project.caseStudyPath}
              className="transition-colors hover:text-accent focus-visible:text-accent"
            >
              {project.name}
            </Link>
          </h3>
          <p className="mt-3 leading-relaxed text-body">{project.tagline}</p>

          <div className="mt-5 rounded-lg border border-edge bg-surface-soft p-5 shadow-card">
            <p className="text-sm leading-relaxed">{project.problem}</p>
            <p className="mt-3 text-sm leading-relaxed">
              <span className="font-mono text-xs text-accent">{t.myRole} — </span>
              {project.role}
            </p>
          </div>

          <ul className="mt-5 space-y-2" aria-label={t.keyHighlights}>
            {project.highlights.slice(0, 4).map((highlight) => (
              <li key={highlight} className="flex gap-3 text-sm leading-relaxed">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                />
                {highlight}
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.technologiesUsed}>
            {project.technologies.map((tech) => (
              <TechTag key={tech}>{tech}</TechTag>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              to={project.caseStudyPath}
              className="group inline-flex items-center gap-2 rounded-md border border-accent px-5 py-2.5 font-mono text-sm text-accent transition-colors hover:bg-accent-soft"
            >
              {t.readCaseStudy}
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
              />
            </Link>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 font-mono text-sm text-body transition-colors hover:text-accent focus-visible:text-accent"
            >
              <Github aria-hidden="true" className="h-4 w-4" />
              {t.source}
            </a>
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer noopener"
                className="font-mono text-sm text-body transition-colors hover:text-accent focus-visible:text-accent"
              >
                {t.liveDemo}
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
