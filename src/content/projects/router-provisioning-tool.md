---
title: Router Provisioning Console
shortTitle: Router Provisioning Tool
summary: "At Wireless Logic, I built a Python tool with a web interface that configures batches of routers in parallel, from firmware to customer config to printed configuration sheets. It cut the end-to-end time for ten routers from 53 minutes to about 15."
seoDescription: "A Python and Flask tool that provisions routers in parallel and generates configuration sheets, cutting setup time for ten routers by about 72%."
year: "2026–Present"
type: "Internal workplace tool"
role: "Sole developer"
featured: true
order: 2
draft: false
accent: "#3f8fc4"
technologies:
  - Python
  - Flask
  - REST APIs
  - SSH (Paramiko)
  - openpyxl
  - HTML
  - CSS
  - JavaScript
  - unittest
phoneScreens: []
---

## Context

- **Problem:** Preparing routers for customer orders was a manual, one-at-a-time job: log in to each router, update its firmware, apply the customer's configuration, reset its password, and then write up a configuration sheet by hand.
- **Cost:** Preparing a batch of ten routers took about 53 minutes, and most of that time was spent waiting or retyping the same settings.
- **Goal:** Let one person prepare a whole batch at once, safely, while making mistakes harder to make.
- **Confidentiality:** This is an internal tool, so this case study describes the approach in general terms and leaves out internal systems, customer data, and screenshots.

## What I built

- **Web console:** A Flask app running on the bench PC. Staff scan the router labels and run a read-only check, then one button runs the whole batch.
- **Two-step safety:** The check step only reads: it confirms each router's identity, compares firmware, and tests the firmware file. The start step only acts on routers that passed that check.
- **Parallel runs:** Each router runs as its own job, so a batch can update firmware, apply a configuration, and restore passwords across many devices at once. A second group can start while the first is still running.
- **Configuration sheets:** The tool reads each router's live settings and produces a branded PDF per router, plus one combined PDF for printing and a spreadsheet.
- **Recovery:** Batches survive a restart, failed routers can be retried on their own, and a router that changed network address after a restore is found again by its device identifier.

## Engineering decisions

- **Measuring, not guessing:** The tool includes an experiment mode that tries a different wait after each firmware update. Waits of 60 seconds or more were always clean, while shorter waits needed a second pass about half the time, so the default is set from that data.
- **Edge cases from real use:** A restored configuration can bring back an expired HTTPS certificate. The tool checks the certificate each router actually serves and issues a new one when it needs to.
- **Secrets stay out of code:** Passwords, customer backups, and scans live in local settings files that are never committed. The tests use invented serials and identifiers.
- **Safe firmware downloads:** New firmware only downloads when someone asks for it, comes only from the manufacturer's site, and is checked against the published checksum.
- **Easy updates:** Colleagues update the tool from a link in the app without losing their local settings.

## Testing

- **Automated tests:** Around 600 unit tests cover scan parsing, batch state, timeouts, cancellation, password handling, firmware selection, and record keeping.
- **AI-assisted development:** I used AI coding tools to move faster, and relied on tests and review to check every change before it reached the bench.

## Outcome

- **Result:** The end-to-end time for ten routers fell from 53 minutes to about 15, a reduction of roughly 72%.
- **Adoption:** The tool is used by the team for day-to-day router preparation.
- **Learning:** Building for colleagues meant designing for interruptions, mistakes, and restarts, not just the happy path.
