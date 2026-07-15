import { Github, Linkedin, Mail } from "lucide-react";

import { IconLink } from "~/components/ui/IconLink";
import { Reveal } from "~/components/ui/Reveal";
import { profile } from "~/data/profile";

/** Closing call to action. */
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-content scroll-mt-header px-6 py-section lg:px-10"
    >
      <Reveal className="mx-auto max-w-prose text-center">
        <p className="font-mono text-sm text-accent">05. What&rsquo;s next?</p>
        <h2
          id="contact-heading"
          className="mt-4 font-display text-section-title text-heading"
        >
          Let&rsquo;s build something meaningful.
        </h2>
        <p className="mt-5 leading-relaxed">
          I&rsquo;m currently open to Frontend Developer opportunities and collaborative
          product projects. Feel free to contact me if you think my experience could be a
          good fit for your team.
        </p>

        <div className="mt-10 flex flex-col items-center gap-6">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 font-mono text-sm font-medium text-surface transition-colors hover:bg-accent/85"
          >
            <Mail aria-hidden="true" className="h-4 w-4" />
            Say hello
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
