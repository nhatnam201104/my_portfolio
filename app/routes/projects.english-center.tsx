import type { MetaFunction } from "@remix-run/node";

import { CaseStudy } from "~/components/projects/CaseStudy";
import { caseStudies } from "~/data/case-studies";
import { profile, SITE_URL } from "~/data/profile";
import { buildPageMeta } from "~/utils/seo";

const study = caseStudies["english-center"];

export const meta: MetaFunction = () => [
  ...buildPageMeta({
    title: `${study.name} — Case Study | ${profile.name}`,
    description: study.tagline,
    path: `/projects/${study.slug}`,
  }),
  {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: study.name,
      description: study.tagline,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      url: `${SITE_URL}/projects/${study.slug}`,
      author: { "@type": "Person", name: profile.name, url: SITE_URL },
      codeRepository: study.github,
    },
  },
];

export default function EnglishCenterCaseStudy() {
  return <CaseStudy study={study} />;
}
