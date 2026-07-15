import { Reveal } from "~/components/ui/Reveal";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { TechTag } from "~/components/ui/TechTag";
import { usePreferences } from "~/contexts/Preferences";
import { getExperience } from "~/data/experience";

/** Timeline of work experience; hidden entirely when no data exists. */
export function Experience() {
  const { locale, t } = usePreferences();
  const items = getExperience(locale);

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-content scroll-mt-header px-6 py-section lg:px-10"
    >
      <Reveal>
        <SectionHeading index="02" id="experience-heading">
          {t.experience}
        </SectionHeading>
      </Reveal>

      <ol className="relative ml-2 space-y-12 border-l border-edge pl-8">
        {items.map((item, index) => (
          <li key={`${item.company}-${item.start}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-surface"
            />
            <Reveal delay={index * 0.1}>
              <p className="font-mono text-xs text-muted">
                {item.start} — {item.end}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-heading">
                {item.position}
                <span className="text-accent"> · {item.company}</span>
              </h3>
              <p className="mt-3 max-w-prose leading-relaxed">{item.description}</p>
              <ul className="mt-4 space-y-2">
                {item.responsibilities.map((line) => (
                  <li key={line} className="flex gap-3 text-sm leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                    />
                    {line}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.technologiesUsed}>
                {item.technologies.map((tech) => (
                  <TechTag key={tech}>{tech}</TechTag>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
