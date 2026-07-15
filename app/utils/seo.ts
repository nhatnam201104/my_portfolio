import type { MetaDescriptor } from "@remix-run/node";

import { SITE_URL } from "~/data/profile";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
}

/**
 * Builds the standard meta set (title, description, Open Graph, canonical)
 * for a route. Keeps SEO tags consistent across pages.
 */
export function buildPageMeta({
  title,
  description,
  path,
}: PageMetaInput): MetaDescriptor[] {
  const url = `${SITE_URL}${path}`;

  return [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    // TODO: Confirm project detail — replace with a real social preview image.
    { property: "og:image", content: `${SITE_URL}/og-image.png` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { tagName: "link", rel: "canonical", href: url },
  ];
}
