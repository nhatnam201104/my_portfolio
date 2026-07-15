import { featuredProjects } from "~/data/projects";
import { SITE_URL } from "~/data/profile";

export function loader() {
  const paths = ["/", ...featuredProjects.map((project) => project.caseStudyPath)];

  const urls = paths
    .map(
      (path) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <changefreq>monthly</changefreq>
  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml" },
  });
}
