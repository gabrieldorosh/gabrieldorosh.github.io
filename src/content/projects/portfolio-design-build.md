---
title: Portfolio Design & Build
shortTitle: This Portfolio
summary: "A rebuild of my original portfolio in Astro, with Markdown-backed case studies, responsive project layouts, accessible navigation, and dedicated CV and dissertation pages."
seoDescription: "An Astro portfolio redesign with structured project case studies, responsive layouts, accessible interactions, and content managed through Markdown."
year: "2025–2026"
type: "Portfolio website"
role: "Designer and developer"
featured: false
order: 7
draft: false
accent: "#6675d9"
technologies:
  - Astro 7
  - TypeScript
  - JavaScript
  - CSS
  - Markdown
  - Astro Content Collections
  - GitHub Pages
cover: ../../assets/projects/portfolio-original-projects-desktop.png
coverFit: contain
liveUrl: https://gabrieldorosh.com/
repoUrl: https://github.com/gabrieldorosh/gabrieldorosh.github.io
phoneScreens: []
---

## Brief

My original site had a mountain hero and plenty of personality, but long images could take over the page. The old project cards had little room to explain anything, so each project now has its own case study.

The first screen should tell you who I am and what I build. I also wanted to keep the things that made the site feel like mine: the mountain photo, the travel pictures, the personal links and the hidden Gaming page.

## Pages

Home introduces me and a few projects, Work lists all of them, About is the personal side, and the CV has its own page. The CV and degree report can both be previewed on the site before you download them. Each case study links to the next one.

## Visual design

Headings use Poppins and body text uses Inter. The background is a warm paper colour with dark text, and each project has its own accent colour.

Images have a maximum height, and mobile screenshots sit inside phone mockups so they don't take over the page. The polaroids come from the original site.

## Responsive layouts

On desktop, the Work page is a compact list with a preview that follows you as you scroll. Tablets get alternating rows, and phones get one card per project.

The desktop header shows the main links and social profiles, and the mobile menu has the same links in a layout that's easier to tap. The photos and polaroids are cropped to fit so they don't run off the screen.

## Interaction and accessibility

On desktop, my name appears in the header once you scroll past the home hero. On mobile it's always there. The Gaming link turns orange on hover on desktop, and on mobile you can find it with a long press.

The mobile menu keeps keyboard focus inside it while it's open, and Escape closes it. The site also has a skip link, visible focus states, ordered headings and descriptive alt text. Animations are turned off for anyone who has asked their device for reduced motion.

## What changed along the way

An early version of the redesign dropped the mountain background, and the site lost too much of its identity, so I put it back. I also made the page titles, spacing and images smaller so you reach the content sooner, fixed the polaroid rotation, and made the link to the next case study more compact.

## Outcome

The site now has Home, Work, About and CV pages, a page for my dissertation, and a case study for each project. Project details and text live in Markdown through Astro Content Collections, so adding another project is mostly a matter of writing it.
