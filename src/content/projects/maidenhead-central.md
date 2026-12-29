---
title: Maidenhead Central
shortTitle: Maidenhead Central
summary: "A full-stack property-booking platform for a short-term lettings business, supporting property listings, booking requests, reservation management, and iCal synchronisation with external platforms. Real customers use it today, and I'm still adding to it."
cardText: "A property-booking platform that real customers use."
seoTitle: "Maidenhead Central: Next.js Booking Platform"
seoDescription: "A full-stack property-booking platform with authentication, booking requests, host tools, email notifications, and inbound iCal availability synchronisation."
year: "2024–Present"
type: "Full-Stack Web App"
role: "Sole Developer"
featured: true
order: 3
draft: false
accent: "#2f6fb8"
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
cover: ../../assets/projects/maidenhead-home-desktop.png
coverFit: cover
liveUrl: https://maidenheadcentral.com/
liveLabel: View site
repoUrl: https://github.com/gabrieldorosh/maidenhead_central
gallery:
  title: "On desktop and mobile"
  description: "Guests can browse and book on either, and owners can edit their homes."
  app: true
  shots:
    - label: Finding a home
      caption: "Each home shows its photos, size, minimum stay, price and current offers."
      image: ../../assets/projects/maidenhead-listing-desktop.png
      alt: "Desktop listing page for Stonefield Park, with photos, guest limit, bedrooms, bathrooms and nightly price"
      phone:
        image: ../../assets/projects/maidenhead-listing-mobile.png
        alt: "A house on High Town Road listed on a phone with its size, price and offers"
    - label: Booking calendar
      caption: "Booked dates are blocked, and the total updates with any discounts."
      image: ../../assets/projects/maidenhead-calendar-desktop.png
      alt: "Desktop booking calendar with 28 to 31 December selected and a price breakdown"
      phone:
        image: ../../assets/projects/maidenhead-calendar-mobile.png
        alt: "The same booking calendar and price breakdown on a phone"
      phoneSide: left
    - label: Editing a home
      caption: "Owners can change the price, guest limit, extra guest fee and other details."
      image: ../../assets/projects/maidenhead-edit-home-desktop.png
      alt: "Owner's desktop form for a home's price, minimum stay, guest limit, rooms and fees"
      phone:
        image: ../../assets/projects/maidenhead-edit-home-mobile.png
        alt: "The same form on a phone"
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

Real customers are using the platform. Accounts, property browsing, favourites, booking requests, reservations, host listings, calendar imports and email notifications all work.

The hardest part was keeping local availability consistent when an external calendar sent a cancellation or a partial update. Next, I want to add secure payments and outbound calendar updates, so an accepted direct booking also blocks the dates on other platforms.
