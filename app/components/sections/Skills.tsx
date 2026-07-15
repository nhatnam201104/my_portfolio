import { Reveal } from "~/components/ui/Reveal";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { getSkillGroups } from "~/data/skills";
import { usePreferences } from "~/contexts/Preferences";

/** Grouped skill listing — no progress bars, just honest categories. */
export function Skills() {
  const { locale, t } = usePreferences();
  const groups = getSkillGroups(locale);
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-content scroll-mt-header px-6 py-section lg:px-10"
    >
      <Reveal>
        <SectionHeading index="04" id="skills-heading">
          {t.skills}
        </SectionHeading>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group, index) => (
          <Reveal key={group.label} delay={index * 0.06}>
            <div className="h-full rounded-lg border border-edge bg-surface-soft p-6 shadow-card">
              <h3 className="mb-4 font-mono text-sm text-accent">{group.label}</h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-sm leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
