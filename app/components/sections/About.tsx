import { ChevronRight } from "lucide-react";

import { Reveal } from "~/components/ui/Reveal";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { aboutTechnologies } from "~/data/skills";

/** Short professional introduction plus current tech list. */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-content scroll-mt-header px-6 py-section lg:px-10"
    >
      <Reveal>
        <SectionHeading index="01" id="about-heading">
          About
        </SectionHeading>
      </Reveal>

      <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
        <Reveal delay={0.1} className="space-y-4 text-base leading-relaxed">
          <p>
            I&rsquo;m a Frontend Developer who enjoys turning complex workflows into
            interfaces people can actually use. Most of my work lives in React and
            TypeScript — building role-based dashboards, public-facing pages, and the
            state, forms, and validation layers that hold them together.
          </p>
          <p>
            Recently I&rsquo;ve built two full products end to end: a management and
            online-testing platform for an English training center, and a location-based
            audio tour guide spanning web dashboards and a React Native app. Working
            across the stack — Express APIs, Prisma schemas, real-time sockets — taught me
            to design frontends that respect the systems behind them.
          </p>
          <p>
            I care about maintainability, performance, and accessibility, and I&rsquo;m
            looking to join a product team where those things matter too.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <h3 className="mb-4 font-mono text-sm text-heading">
            Technologies I work with:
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
