import { getCollection } from "astro:content";
import { siteConfig } from "../config/site";

// Drafts and unlisted projects are left out, so publishing something adds it here by itself.
export async function GET() {
  const projects = (await getCollection("projects", ({ data }) => !data.draft && data.listed)).sort(
    (a, b) => a.data.order - b.data.order,
  );
  const stories = await getCollection("stories", ({ data }) => !data.draft);
  const paths = [
    "/",
    "/about/",
    "/cv/",
    "/projects/",
    ...projects.map(({ id }) => `/projects/${id}/`),
    "/projects/predictive-analysis/report/",
    ...stories.map(({ id }) => `/stories/${id}/`),
    "/privacy/",
  ];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, siteConfig.url).href}</loc></url>`);

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
