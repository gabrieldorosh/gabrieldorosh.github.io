// Checks the built site in dist/. Run `npm run build` first, then `npm run check`.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = "dist";
const site = "https://gabrieldorosh.com";
const problems = [];
const report = (page, message) => problems.push(`${page}  ${message}`);

const decode = (text) =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
const attribute = (tag, name) => {
  const match = tag.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)')`));
  return match ? decode(match[1] ?? match[2]) : undefined;
};
const fileFor = (pathname) => {
  const path = join(root, decodeURIComponent(pathname));
  return existsSync(path) && statSync(path).isDirectory() ? join(path, "index.html") : path;
};

const pages = new Map();
for (const entry of readdirSync(root, { recursive: true })) {
  if (!entry.endsWith(".html")) continue;
  const file = join(root, entry);
  const html = readFileSync(file, "utf8");
  const tags = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, "").match(/<[a-z][^>]*>/gi) ?? [];
  pages.set(file, { html, tags, ids: new Set(tags.map((tag) => attribute(tag, "id")).filter(Boolean)) });
}

const seen = { title: new Map(), description: new Map() };
const indexable = new Set();

for (const [file, { html, tags }] of pages) {
  const path = `/${relative(root, file).replaceAll("\\", "/").replace(/index\.html$/, "")}`;
  const meta = (key, value) => {
    const tag = tags.find((tag) => tag.startsWith("<meta") && attribute(tag, key) === value);
    return tag && attribute(tag, "content");
  };

  // Links, images and anchors that lead nowhere.
  for (const tag of tags) {
    const srcset = attribute(tag, "srcset");
    const urls = [
      attribute(tag, "href"),
      attribute(tag, "src"),
      ...(srcset && !srcset.startsWith("data:") ? srcset.split(/,\s+/).map((part) => part.trim().split(" ")[0]) : []),
    ];
    for (const url of urls.filter(Boolean)) {
      const target = new URL(url, site + path);
      if (target.origin !== site) continue;
      const targetFile = fileFor(target.pathname);
      if (!existsSync(targetFile)) report(path, `broken link: ${url}`);
      else if (target.hash && pages.has(targetFile) && !pages.get(targetFile).ids.has(target.hash.slice(1))) {
        report(path, `missing anchor: ${url}`);
      }
    }
    if (tag.startsWith("<img") && !/\salt(=|\s|>|\/)/.test(tag)) report(path, `image without alt text: ${tag.slice(0, 90)}`);
  }

  const isRedirect = /http-equiv="refresh"/.test(html);
  if (isRedirect || meta("name", "robots")?.includes("noindex")) continue;
  indexable.add(site + path);

  // What a search result shows.
  const values = { title: decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ""), description: meta("name", "description") ?? "" };
  const limits = { title: 70, description: 160 };
  for (const [kind, value] of Object.entries(values)) {
    if (!value) report(path, `no ${kind}`);
    if (value.length > limits[kind]) report(path, `${kind} is ${value.length} characters, over ${limits[kind]}`);
    if (seen[kind].has(value)) report(path, `same ${kind} as ${seen[kind].get(value)}`);
    seen[kind].set(value, path);
  }
  const headings = tags.filter((tag) => /^<h1[\s>]/.test(tag)).length;
  if (headings !== 1) report(path, `${headings} main headings`);
  const canonical = tags.find((tag) => attribute(tag, "rel") === "canonical");
  if (!canonical || attribute(canonical, "href") !== site + path) report(path, "canonical address is missing or wrong");
  const image = meta("property", "og:image");
  if (!image || !existsSync(fileFor(new URL(image).pathname))) report(path, "sharing image is missing");

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const graph = JSON.parse(json)["@graph"];
      for (const item of graph) if (!item["@type"]) report(path, "structured data without a type");
      for (const [url] of json.matchAll(/https:\/\/gabrieldorosh\.com[^"#]*/g)) {
        if (!existsSync(fileFor(new URL(url).pathname))) report(path, `structured data links to a missing page: ${url}`);
      }
    } catch (error) {
      report(path, `invalid structured data: ${error.message}`);
    }
  }
}

const sitemap = new Set([...readFileSync(join(root, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url));
for (const url of sitemap) if (!indexable.has(url)) report("/sitemap.xml", `lists a page that is missing or hidden from search: ${url}`);
for (const url of indexable) if (!sitemap.has(url)) report("/sitemap.xml", `leaves out ${url}`);

if (problems.length > 0) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem${problems.length === 1 ? "" : "s"} found.`);
  process.exit(1);
}
console.log(`${pages.size} files checked, ${indexable.size} of them open to search engines. No problems found.`);
