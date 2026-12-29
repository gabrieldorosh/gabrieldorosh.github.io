---
title: Router Provisioning Console
shortTitle: Router Provisioning Tool
summary: "At Wireless Logic, I built a Python tool with a web interface that configures batches of routers in parallel, from firmware to customer config to printed configuration sheets. It cut the end-to-end time for ten routers from 53 minutes to about 15."
cardText: "Sets up routers in batches. Ten now take about 15 minutes, down from 53."
seoTitle: "Router Provisioning Console in Python"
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

Preparing routers for customer orders used to be a manual job, one router at a time. You had to log in to each one, update its firmware, apply the customer's configuration, reset its password, and then write up a configuration sheet by hand. A batch of ten took about 53 minutes, and most of that was waiting or retyping the same settings.

I wanted one person to be able to prepare a whole batch at once, with less chance of a mistake. It's an internal tool, so I've kept this general and left out internal systems, customer data and screenshots.

## What I built

It's a Flask app that runs on the bench PC. Staff scan the router labels and run a check, then one button starts the whole batch. The check only reads from the routers. It confirms each router's identity, compares firmware versions and tests the firmware file, and only routers that pass can be started.

Each router runs as its own job, so many can update, take their configuration and have their passwords restored at the same time. A second group can start while the first is still going. Batches survive a restart, and failed routers can be retried on their own. If a router's network address changes after a restore, the tool finds it again by its device identifier.

At the end it reads each router's live settings and makes a branded PDF for each one, a combined PDF for printing, and a spreadsheet.

## Engineering decisions

I wasn't sure how long to wait after a firmware update, so I added an experiment mode that tries different waits. Waits of 60 seconds or more always worked, while shorter ones needed a second pass about half the time. I set the default from that.

Restoring a configuration can bring back an expired HTTPS certificate, so the tool checks the certificate each router is serving and issues a new one when needed.

Passwords, customer backups and scans stay in local settings files that are never committed, and the tests use made-up serial numbers. New firmware is only downloaded when someone asks for it, only from the manufacturer's site, and it's checked against the published checksum. Colleagues can update the tool from a link in the app without losing their settings.

## Testing

Around 600 unit tests cover scan parsing, batch state, timeouts, cancellation, password handling, firmware selection and record keeping. I used AI coding tools to work faster, and checked every change with tests and a review before it reached the bench.

## Outcome

Ten routers now take about 15 minutes from start to finish, down from 53. The team uses the tool for its day-to-day router preparation. Building it for colleagues taught me to plan for interruptions, mistakes and restarts.
