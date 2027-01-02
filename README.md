# Gabriel Dorosh Portfolio

Source for [gabrieldorosh.com](https://gabrieldorosh.com), built with Astro and deployed to GitHub Pages.

## Quick start

Use Node.js 24 LTS and npm, matching the publishing workflow. The minimum supported Node.js version is 22.19.

```powershell
npm ci
npm run dev -- --background
```

Astro prints the local address when the server starts. These commands manage the background server:

```powershell
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

To test on a phone connected to the same Wi-Fi, expose the development server on your local network:

```powershell
npm run dev -- --host 0.0.0.0
```

Open the **Network** address Astro prints on your phone, using the port shown (normally `4321`). If Windows asks, allow Node.js through the firewall on private networks. Keep the terminal running while testing.

Before publishing, create and inspect a production build:

```powershell
npm run build
npm run preview
```

For a phone preview of the production build, use `npm run preview -- --host 0.0.0.0`.

## Everyday editing

Most changes only require editing one Astro or Markdown file.

| What you want to change | Where to edit it |
| --- | --- |
| Name, default description, email, social links, or CV path | `src/config/site.ts` |
| Home-page headline, introduction, buttons, or personal section | `src/pages/index.astro` |
| Home-page travel cards | `src/pages/index.astro` and `src/assets/travel/` |
| Handwriting on the banner polaroid | `portraitCaption` in `src/pages/index.astro` |
| Handwriting on the CV polaroid | `polaroidCaption` in `src/pages/cv.astro` |
| Which projects and stories appear on Home | `showcase` in `src/pages/index.astro` |
| Travel stories: words, places, and photos | `src/content/stories/*.md` |
| About-page biography and travel stories | `src/pages/about.astro` |
| Work-page heading and sorting | `src/pages/projects/index.astro` |
| Project title, summary, technologies, links, and case-study copy | `src/content/projects/*.md` |
| CV-page introduction, preview images, or polaroid | `src/pages/cv.astro` |
| Navigation | `src/components/Header.astro` |
| Footer wording and links | `src/components/Footer.astro` |
| Visit counter and private stats | `src/components/Analytics.astro` and `analytics` in `src/config/site.ts` |
| Privacy page | `src/pages/privacy.astro` |
| Shared page metadata | `src/layouts/BaseLayout.astro` |
| Colours, spacing, text sizes (`--text-…`), and responsive rules | `src/styles/global.css` |
| Tape, photo backgrounds, project and story cards, and story pages | `src/styles/stories.css` |
| Hidden Gaming page | `src/pages/gaming.astro` |
| Predictive-analysis report page | `src/pages/projects/predictive-analysis/report.astro` |

Save a source file while the development server is running and Astro will refresh the page. Keep wording direct and factual; the strongest copy on this site names the project, decision, result, or limitation instead of relying on broad claims.

## Editing a project

Each case study is a Markdown file in `src/content/projects/`. The YAML block between the first two `---` lines controls how the project appears around the site; everything below it is the case-study body.

Useful fields:

- `title`, `shortTitle`, `summary`, and `seoDescription` control the visible and search-preview copy.
- `cardText` is an optional shorter line for the cards on Home and Work. Without it they show `summary`. The `technologies` appear below it, separated by commas.
- `year`, `type`, `role`, and `technologies` describe the work. The year shows beside the title on Home and Work, and under it on the case study.
- `cover` sets the main image. The router and Zendesk wording, and the QR and Maidenhead Central pictures, on Home and Work are set in `src/components/ProjectArt.astro` instead.
- `coverFit` can be `cover` or `contain`.
- `order` controls the order on Work and in next-project links. Put the strongest projects first.
- `featured: true` lets the project appear under a story. Home is set by `showcase` in `src/pages/index.astro`.
- **Newest first** on Work sorts by the year a project started in `year`, then by the year it ended, with "Present" ahead of finished projects.
- `listed: false` keeps the direct URL working, removes the project from Home, Work, and next-project links, and adds `noindex`. It leaves the sitemap by itself.
- `draft: true` prevents the route from being built at all.
- `coverAlt` describes the cover for people who can't see it.
- `gallery` adds screenshots below the case study, each with an optional phone capture. Add `app: true` when they show a working app rather than whole pages.
- `liveUrl`, `repoUrl`, and `documentUrl` are optional.

The case-study body uses ordinary Markdown:

```md
## Section heading

Short paragraphs in the first person. Save bullets for real lists, such as scores.
```

The dissertation's workflow and results chart are outside Markdown, in `src/components/Workflow.astro` and `src/components/PredictiveEvidence.astro`. The next case study link is `src/components/NextProject.astro`.

### Adding a project

1. Put its images in `src/assets/projects/`.
2. Copy an existing file in `src/content/projects/` and rename it to the new URL slug.
3. Add that filename to `projectFiles` in `src/content.config.ts`. Project discovery is intentionally explicit.
4. Give it a unique `order` and update its links and metadata.
5. Add a legacy redirect in `astro.config.mjs` only if an old URL needs to keep working.
6. Run `npm run build` and `npm run check`.

When deleting a project, also remove its filename from `projectFiles`. Check `astro.config.mjs` for redirects that would otherwise point to a missing page.

## Editing a story

Each story is a Markdown file in `src/content/stories/`, made of chapters. A chapter has a `title`, a `date`, `text` with a blank line between paragraphs, and as many `photos` as you like. Put photos in `src/assets/travel/`.

- One photo sits beside the text as a taped polaroid.
- Two or more photos fill rows below the text without being cropped.
- `wide: true` gives a photo the full width.
- `cover` is the picture on cards, and `banner` is the photo behind the title.

Give a chapter `coordinates` (latitude, longitude) to pin it on the map beside the story. The map only covers Japan so far, and appears once two chapters have pins. `mapLabel` changes the wording on the pin, and `mapLabelSide` moves it to the left.

`draft: true` keeps a story off the site and hides every link to it on Home and About. While every story is a draft, Home shows projects only, without the buttons. The sitemap picks up a story when it goes live.

To add a story, copy an existing file, add its filename to `storyFiles` in `src/content.config.ts`, and add it to `showcase` in `src/pages/index.astro`. Photos on About link to stories through `href` in `src/pages/about.astro`.

## Updating the CV

The editable source is `cv/gabriel-dorosh-cv.tex`. The website uses the compiled PDF and two PNG previews, so all three files must stay in sync.

1. Edit `cv/gabriel-dorosh-cv.tex`.
2. Compile it with Overleaf, Tectonic, TeX Live, or another LaTeX setup.
3. Replace `public/downloads/gabriel-dorosh-cv.pdf`.
4. Export each page at roughly 144 DPI and replace:
   - `src/assets/cv/gabriel-dorosh-cv-page-1.png`
   - `src/assets/cv/gabriel-dorosh-cv-page-2.png`
5. Keep the current 1191×1684 preview dimensions where practical. If the dimensions or page count change, update the image elements, introductory copy, and accessibility labels in `src/pages/cv.astro`.
6. Confirm the public PDF contains no phone number or other private information.
7. Run `npm run build`, then test both **Open PDF** and **Download PDF**.

The degree report works similarly: its PDF is in `public/downloads/`, its preview images are in `src/assets/report/`, and `src/pages/projects/predictive-analysis/report.astro` defines their order.

## Images and public files

- Put images that Astro should optimise in `src/assets/` and import or reference them from source.
- Put files that must keep an exact filename in `public/`, including PDFs, favicons, `CNAME`, and `og.png`.
- `src/assets/unused/` is deliberately ignored by Git. It contains private working photographs that are not needed by the deployed site.
- Update image alt text whenever an image changes.

## Search engines

- `src/pages/sitemap.xml.ts` builds the sitemap from the project and story files. Drafts and `listed: false` projects are left out. Only a new standalone page has to be added by hand.
- `seoTitle` and `seoDescription` in a project file set its title and description in search results, without changing the page.
- `src/utils/structured-data.ts` holds the facts search engines read about you, such as your employer and university. Update it if those change.
- `npm run check` tests the last build for broken links, missing or overlong titles and descriptions, invalid structured data, and drafts that have slipped into the sitemap.

Changing the domain requires updates to `astro.config.mjs`, `src/config/site.ts`, `public/CNAME`, `public/robots.txt`, and the canonical URLs in the legacy HTML redirects under `public/`.

## Visit counter and stats

The site uses [GoatCounter](https://www.goatcounter.com). The private dashboard is at `https://<code>.goatcounter.com`, where `<code>` is `goatcounterCode` in `src/config/site.ts`. Setting that to an empty string turns everything off.

- Only pages on `gabrieldorosh.com` are counted, so local previews are not.
- The footer number is the `visit` event, which counts one person once in about eight hours. It needs **Allow adding visitor counts on your website** switched on in GoatCounter's settings, stays hidden until there is a number to show, and can be up to four hours behind.
- PDF, email and external link clicks appear on the dashboard as events such as `download-gabriel-dorosh-cv.pdf` and `link-github.com/gabrieldorosh`.
- To leave out your own visits, use the button on `/privacy/` in each browser you use.
- `public/goatcounter.v5.js` is GoatCounter's own script, unmodified (ISC licence).

## Deploying to GitHub Pages

Deployment is defined in `.github/workflows/deploy.yml` and runs when `main` is pushed.

For the first deployment:

1. Commit the source files, `package.json`, `package-lock.json`, and `.github/workflows/deploy.yml` as the replacement repository contents.
2. In GitHub, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Push `main`.
4. Open the repository's **Actions** tab and wait for **Deploy to GitHub Pages** to finish.
5. Confirm the custom domain is `gabrieldorosh.com` and HTTPS is enabled.

`.github/workflows/clean-pr-descriptions.yml` removes the "Generated by Claude Code" footer that Claude's cloud sessions add to pull requests. Run it from the **Actions** tab to clean every pull request at once.

Do not commit generated or private working files:

- `node_modules/`
- `dist/`
- `.astro/`
- `tmp/`
- `.env` or `.env.production`
- `src/assets/unused/`
- local editor or tooling configuration

## Pre-deployment checklist

1. Run `npm run build` and resolve every error.
2. Check Home, Work, About, CV, every listed case study, and the degree report on desktop and mobile.
3. Check the real site in iOS Safari when changing borders, image crops, fixed navigation, or touch interactions.
4. Open every PDF and test every download button.
5. Run `npm run check` after the build, and review the project `listed`/`draft` fields.
6. Test email and social links, and search the repository for old usernames or contact details.
7. Make sure no placeholder copy, commented-out experiments, private photographs, or temporary files are included in the commit.
8. Push `main`, watch the deployment action, then check the live custom domain in a private browser window.
