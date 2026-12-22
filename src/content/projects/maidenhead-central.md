---
title: Maidenhead Central
shortTitle: Maidenhead Central
summary: "A full-stack property-booking platform for a short-term lettings business, supporting property listings, booking requests, reservation management, and iCal synchronisation with external platforms. The public development build is still being refined."
seoDescription: "A full-stack property-booking platform with authentication, booking requests, host tools, email notifications, and inbound iCal availability synchronisation."
year: "2024–Present"
type: "Full-Stack Web App"
role: "Sole Developer"
featured: true
order: 2
draft: false
accent: "#6875d9"
technologies:
  - Next.js 13
  - React 18
  - TypeScript
  - Tailwind CSS
  - Prisma
  - MongoDB
  - NextAuth.js
  - Zustand
  - Cloudinary
  - Resend
  - node-ical
  - React Leaflet
cover: ../../assets/projects/project_one.png
coverFit: contain
liveUrl: https://maidenhead-central.vercel.app/
liveLabel: View development demo
repoUrl: https://github.com/gabrieldorosh/maidenhead_central
phoneScreens:
  - image: ../../assets/projects/maidenhead-home.jpeg
    label: "Home page"
    alt: Maidenhead Central mobile home page showing a property listing
    caption: "The home page shows available properties with photos and nightly prices."
  - image: ../../assets/projects/maidenhead-booking-calendar.jpeg
    label: "Interactive booking calendar"
    alt: Maidenhead Central mobile booking calendar with selected dates and pricing
    caption: "The booking calendar combines date selection, live pricing, and blocked availability."
  - image: ../../assets/projects/maidenhead-manage-property.jpeg
    label: "Host management"
    alt: Maidenhead Central mobile property-management form
    caption: "Each property has a host dashboard for editing listing details and availability."
---

## Context

I built Maidenhead Central for a short-term lettings business that wanted to deal directly with returning guests and rely less on third-party booking platforms and their fees.

Guests can browse and favourite properties, request bookings, manage their reservations and contact hosts. Hosts can create listings, manage availability and review requests. Payments and two-way calendar sync are still in development.

## Product decisions

The platform uses booking requests rather than instant payment. Hosts can review a request before accepting it, but a complete direct booking still needs payment to be added.

A scheduled import refreshes blocked dates from other platforms' iCal feeds, and hosts can also run a sync themselves or force a full reimport. Syncing only works inwards for now, so cancellations and accepted direct bookings still have to be checked by hand.

Guests and hosts can sign in with an email and password, Google or GitHub. Each property has its own minimum stay and guest limit. I designed both the guest and host pages for desktop and mobile, since people might use either while booking.

## Build

The application logic lives in Next.js API routes, with Prisma handling typed access to MongoDB. NextAuth.js sessions protect accounts, listings and reservations, and only a property's owner can carry out host actions on it.

Zustand manages shared interface state, Cloudinary stores the listing photos, React Leaflet draws the property maps, and Resend sends the booking emails.

`node-ical` reads feeds from Airbnb, Booking.com, Vrbo and other ICS sources so that imported reservations block the right dates. An authenticated scheduled task keeps those calendars up to date, and conflict checks stop overlapping requests from being created.

## Outcome

I have tested the deployed site and its integrations. Accounts, property browsing, favourites, booking requests, reservations, host listings, calendar imports and email notifications all work.

The hardest part was keeping local availability consistent when an external calendar sent a cancellation or a partial update. Next, I want to add secure payments and outbound calendar updates, so an accepted direct booking also blocks the dates on other platforms.
