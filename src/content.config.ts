import { promises as fs } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { defineCollection } from "astro:content";
import type { Loader } from "astro/loaders";
import { z } from "astro/zod";

const require = createRequire(import.meta.url);
const yaml = require("js-yaml") as typeof import("js-yaml");

const projectFiles = [
  "predictive-analysis.md",
  "maidenhead-central.md",
  "qr-code-generator.md",
  "sudoku-solver.md",
  "portfolio-design-build.md",
  "nikos-nook.md",
  "router-provisioning-tool.md",
  "zendesk-to-sage-extension.md",
  "nookcore.md",
] as const;

const storyFiles = [
  "living-in-japan.md",
  "riverside-walks.md",
  "canals-of-amsterdam.md",
] as const;

// Astro 7.1 currently has a Windows module-runner regression when the built-in
// glob loader evaluates picomatch. The explicit file list keeps Markdown
// authoring intact and is deterministic on both Windows and GitHub Actions.
const markdownFiles = (folder: string, fileNames: readonly string[]): Loader => ({
  name: `explicit-${folder}-markdown-loader`,
  async load({
    config,
    generateDigest,
    logger,
    parseData,
    renderMarkdown,
    store,
    watcher,
  }) {
    store.clear();

    for (const fileName of fileNames) {
      const fileUrl = new URL(`./content/${folder}/${fileName}`, import.meta.url);
      const absolutePath = fileURLToPath(fileUrl);
      const relativePath = `src/content/${folder}/${fileName}`;
      const source = await fs.readFile(fileUrl, "utf8");
      const frontmatterMatch = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);

      if (!frontmatterMatch) {
        logger.error(`${relativePath} is missing valid YAML frontmatter.`);
        continue;
      }

      const [, rawFrontmatter, body] = frontmatterMatch;
      const id = fileName.replace(/\.md$/, "");
      const rawData = yaml.load(rawFrontmatter);
      const data = await parseData({
        id,
        data: rawData,
        filePath: absolutePath,
      });
      const rendered = await renderMarkdown(body, { fileURL: fileUrl });

      store.set({
        id,
        data,
        body,
        rendered,
        digest: generateDigest(source),
        filePath: relativePath,
        assetImports: rendered.metadata?.imagePaths,
      });
      watcher?.add(absolutePath);
    }
  },
});

const projects = defineCollection({
  loader: markdownFiles("projects", projectFiles),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      shortTitle: z.string(),
      summary: z.string(),
      seoTitle: z.string().max(50).optional(),
      cardText: z.string().optional(),
      seoDescription: z.string().max(160).optional(),
      year: z.union([z.number().int(), z.string()]),
      type: z.string(),
      role: z.string(),
      featured: z.boolean(),
      order: z.number().int().nonnegative(),
      draft: z.boolean(),
      listed: z.boolean().default(true),
      accent: z.string(),
      technologies: z.array(z.string()),
      cover: image().optional(),
      coverFit: z.enum(["cover", "contain"]).default("cover"),
      coverAlt: z.string().optional(),
      liveUrl: z.url().optional(),
      liveLabel: z.string().optional(),
      repoUrl: z.url().optional(),
      documentUrl: z.string().optional(),
      documentLabel: z.string().optional(),
      gallery: z
        .object({
          title: z.string(),
          description: z.string(),
          // Screenshots of a working app rather than whole pages, which changes the crop and link wording.
          app: z.boolean().default(false),
          shots: z.array(
            z.object({
              label: z.string(),
              caption: z.string(),
              image: image(),
              alt: z.string(),
              phone: z.object({ image: image(), alt: z.string() }).optional(),
              phoneSide: z.enum(["left", "right"]).default("right"),
            }),
          ),
        })
        .optional(),
    }),
});

const stories = defineCollection({
  loader: markdownFiles("stories", storyFiles),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      intro: z.string().optional(),
      year: z.string(),
      order: z.number().int(),
      draft: z.boolean().default(false),
      cover: image(),
      coverAlt: z.string(),
      coverPosition: z.string().default("50% 50%"),
      banner: image(),
      bannerPosition: z.string().default("50% 50%"),
      chapters: z.array(
        z.object({
          id: z.string(),
          title: z.string(),
          date: z.string().optional(),
          text: z.string().default(""),
          // Latitude and longitude. Adds a pin to the map of Japan.
          coordinates: z.tuple([z.number(), z.number()]).optional(),
          mapLabel: z.string().optional(),
          mapLabelSide: z.enum(["left", "right"]).default("right"),
          photos: z
            .array(
              z.object({
                image: image(),
                alt: z.string(),
                caption: z.string(),
                wide: z.boolean().default(false),
              }),
            )
            .default([]),
        }),
      ),
    }),
});

export const collections = { projects, stories };
