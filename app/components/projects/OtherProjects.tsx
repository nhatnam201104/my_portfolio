import { ExternalLink, Folder, Github } from "lucide-react";

import { Reveal } from "~/components/ui/Reveal";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { TechTag } from "~/components/ui/TechTag";
import { usePreferences } from "~/contexts/Preferences";
import { otherProjects } from "~/data/projects";

/**
 * Grid of additional projects. Renders nothing while
 * app/data/projects.ts → otherProjects is empty.
 */
export function OtherProjects() {
  const { t } = usePreferences();

  if (otherProjects.length === 0) {
    return null;
  }

  return (
    <section
      id="other-projects"
      aria-labelledby="other-projects-heading"
      className="mx-auto max-w-content scroll-mt-header px-6 py-section lg:px-10"
    >
      <Reveal>
        <SectionHeading index="04" id="other-projects-heading">
          {t.otherProjects}
        </SectionHeading>
      </Reveal>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {otherProjects.map((project, index) => (
          <Reveal key={project.name} delay={index * 0.07}>
            <li className="group flex h-full flex-col rounded-lg border border-edge bg-surface-soft p-6 shadow-card transition-all duration-300 ease-out-expo hover:-translate-y-1.5 hover:shadow-card-hover">
              <div className="mb-5 flex items-center justify-between">
                <Folder aria-hidden="true" className="h-8 w-8 text-accent" />
                <span className="flex items-center gap-1">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${project.name} — ${t.source}`}
                    className="inline-flex h-10 w-10 items-center justify-center text-body transition-colors hover:text-accent"
                  >
                    <Github aria-hidden="true" className="h-5 w-5" />
                  </a>
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.name} — ${t.liveDemo}`}
                      className="inline-flex h-10 w-10 items-center justify-center text-body transition-colors hover:text-accent"
                    >
                      <ExternalLink aria-hidden="true" className="h-5 w-5" />
                    </a>
                  ) : null}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-heading transition-colors group-hover:text-accent">
                {project.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed">{project.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.technologiesUsed}>
                {project.technologies.map((tech) => (
                  <TechTag key={tech}>{tech}</TechTag>
                ))}
              </ul>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
