import { siteConfig } from "../config/site";
import { getListedProjects, getLiveStories } from "../utils/content";

// Drafts and unlisted projects are left out, so publishing something adds it here by itself.
export async function GET() {
  const projects = await getListedProjects();
  const stories = await getLiveStories();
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
