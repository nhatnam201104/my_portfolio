import type { MetaFunction } from "@remix-run/node";

import { OtherProjects } from "~/components/projects/OtherProjects";
import { About } from "~/components/sections/About";
import { Contact } from "~/components/sections/Contact";
import { Experience } from "~/components/sections/Experience";
import { FeaturedProjects } from "~/components/sections/FeaturedProjects";
import { Hero } from "~/components/sections/Hero";
import { Skills } from "~/components/sections/Skills";
import { profile, SITE_URL } from "~/data/profile";
import { buildPageMeta } from "~/utils/seo";

export const meta: MetaFunction = () => [
  ...buildPageMeta({
    title: `${profile.name} — ${profile.role}`,
    description:
      "Frontend Developer building accessible, performant web applications with React, TypeScript, and the modern web ecosystem.",
    path: "/",
  }),
  {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.role,
      email: `mailto:${profile.email}`,
      url: SITE_URL,
      sameAs: [profile.github, profile.linkedin].filter(Boolean),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ho Chi Minh City",
        addressCountry: "VN",
      },
    },
  },
];

export default function Index() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <FeaturedProjects />
      <OtherProjects />
      <Skills />
      <Contact />
    </>
  );
}
