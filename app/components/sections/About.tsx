import { ChevronRight } from "lucide-react";

import { Reveal } from "~/components/ui/Reveal";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { aboutTechnologies } from "~/data/skills";
import { usePreferences } from "~/contexts/Preferences";

/** Short professional introduction plus current tech list. */
export function About() {
  const { locale, t } = usePreferences();
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-content scroll-mt-header px-6 py-section lg:px-10"
    >
      <Reveal>
        <SectionHeading index="01" id="about-heading">
          {t.about}
        </SectionHeading>
      </Reveal>

      <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
        <Reveal delay={0.1} className="space-y-4 text-base leading-relaxed">
          {locale === "vi" ? t.aboutText.map((paragraph) => <p key={paragraph}>{paragraph}</p>) : <>
          <p>
            I&rsquo;m a Full-stack Developer whose strength is the backend: designing REST
            APIs, modeling data with Prisma and MySQL, and wiring the hard parts —
            authentication and role-based access, payment flows, background jobs, and
            real-time communication over Socket.IO.
          </p>
          <p>
            I&rsquo;ve built two full products end to end. One is a management and
            online-testing platform for an English training center — a 60+ model database
            schema, a TOEIC exam engine, an AI grading pipeline (Speech-to-Text plus LLM
            rubric scoring), and VNPay payments with server-side IPN verification. The
            other is a location-based audio tour guide with a role-scoped API, a
            server-side TTS pipeline, live admin monitoring, React dashboards, and an Expo
            mobile app.
          </p>
          <p>
            Because I ship the frontends too — React, React Native, forms, state, and
            accessibility — I can own a feature from database to UI. I&rsquo;m looking for
            a backend, full-stack, or frontend role on a product team that cares about
            reliability and maintainability.
          </p>
          </>}
        </Reveal>

        <Reveal delay={0.2}>
          <h3 className="mb-4 font-mono text-sm text-heading">
            {t.aboutTitle}
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            {aboutTechnologies.map((tech) => (
              <li key={tech} className="flex items-center gap-2 text-sm">
                <ChevronRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-accent"
                />
                {tech}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
