---
title: SIM Order to Sage Chrome Extension
shortTitle: Zendesk to Sage Extension
summary: "A Chrome extension I built at Wireless Logic that reads SIM orders from Zendesk tickets, fills the required ticket fields, and enters the order into Sage X3, flagging anything invalid before a person checks and saves it."
cardText: "Reads SIM orders from Zendesk tickets and enters them into Sage X3."
seoTitle: "Zendesk to Sage X3 Chrome Extension"
seoDescription: "A Manifest V3 Chrome extension that reads SIM orders from Zendesk, validates them, and fills Sage X3 sales orders for review before saving."
year: "2026–Present"
type: "Internal workplace tool"
role: "Sole developer"
featured: false
order: 4
draft: false
accent: "#3fae7a"
technologies:
  - JavaScript
  - Chrome Extensions (Manifest V3)
  - Chrome DevTools Protocol
  - HTML
  - CSS
phoneScreens: []
---

## Context

Each SIM order arrived as a Zendesk ticket and had to be retyped into a sales order in Sage X3, including addresses, account numbers, product codes, quantities and the delivery carrier. That was slow, and a small error such as a wrong product code or country could cause delays later.

It's an internal tool, so I've kept this general and left out internal data and screenshots.

## What I built

A side panel in Chrome reads the order from the open ticket and shows every field for checking. It highlights required fields that are empty or too long for Sage. It also works out the billing account and the active and inactive SIM quantities, then fills them in on the ticket without submitting it.

On a blank Sage sales order, one button fills in the header, address, carrier and every order line. It then stops so that a person can check the order and save it.

A shared lookup matches the network, product and solution to the right product code. New codes are saved as they're used and can be shared between colleagues. The extension also handles carrier choice, country codes and regional address formats, and any of these can be changed by hand.

## Engineering decisions

The extension never saves an order itself. A person always does the final check.

Sage ignores some changes made by scripts, so the extension types with real keystrokes through the browser's debugger interface and checks that each field holds the right text before moving on. It accepts and logs known warnings automatically. If a step fails it tries once more, and anything unexpected pauses the process and asks the user whether to retry, skip, continue or stop.

It can only run on the two company sites it needs. I tested it with local pages, a mock Sage page and sample tickets, so I never had to touch real orders.

## Outcome

Entering an order now means checking one that's already filled in, and invalid data is flagged before it reaches Sage. Colleagues can install the extension from a zip file and get updates without needing GitHub access.

The hardest part of automating someone else's web interface was dealing with timing, hidden fields and unexpected pop-ups.
