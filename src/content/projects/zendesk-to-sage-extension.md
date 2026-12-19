---
title: SIM Order to Sage Chrome Extension
shortTitle: Zendesk to Sage Extension
summary: "A Chrome extension I built at Wireless Logic that reads SIM orders from Zendesk tickets, fills the required ticket fields, and enters the order into Sage X3, flagging anything invalid before a person checks and saves it."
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

- **Problem:** Each SIM order arrived as a Zendesk ticket and had to be retyped by hand into an ERP sales order in Sage X3: addresses, account numbers, product codes, quantities, and a delivery carrier.
- **Risk:** Retyping is slow, and small errors such as a wrong product code or country lead to delays later.
- **Confidentiality:** This is an internal tool, so this case study describes the approach in general terms and leaves out internal data and screenshots.

## What I built

- **Side panel:** A Chrome side panel reads the order from the open ticket automatically, shows every field for checking, and highlights required fields that are empty or too long for Sage.
- **Ticket fields:** It works out the billing account and the active and inactive SIM quantities, and fills them on the ticket without submitting it.
- **Order entry:** On a blank Sage sales order, one button fills the header, address, carrier, and every order line, then stops so a person checks and saves the order themselves.
- **Product key:** A shared lookup maps network, product, and solution to the right product code. New codes are saved as they're used and can be shared between colleagues.
- **Rules built in:** Carrier choice, country codes, and region-specific address formats are handled automatically, and can be overridden by hand.

## Engineering decisions

- **Human in the loop:** The extension never saves an order. It prepares everything and leaves the final check to a person.
- **Reliable input:** Sage ignores some programmatic changes, so the extension types with real keystrokes through the browser's debugger interface, then checks each field holds the right text before moving on.
- **Recovering from surprises:** Known warnings are acknowledged and logged automatically. A failed step is retried once, and anything unexpected pauses the fill and asks the user to retry, skip, continue, or stop.
- **Narrow permissions:** The extension only runs on the two company sites it needs.
- **Testing without live systems:** Local test pages, a mock Sage page, and sample tickets let me test parsing and filling without touching real orders.

## Outcome

- **Result:** Order entry went from retyping each field to checking a pre-filled order, with invalid data flagged before it reaches Sage.
- **Sharing:** Colleagues can install it from a packaged zip and pick up updates without needing GitHub access.
- **Learning:** Automating someone else's web interface means planning for timing, hidden fields, and pop-ups that the happy path never shows.
