---
title: NookCore
shortTitle: NookCore
summary: "A custom Java plugin for my Minecraft community, Niko's Nook, covering an in-game economy, player shops, plot rentals, weekly quests, and staff tools, backed by SQLite and around 600 automated tests."
seoDescription: "A custom Java Paper plugin with an economy, shops, plot rentals, weekly quests and staff tools, backed by SQLite and around 600 JUnit tests."
year: "2025–Present"
type: "Server plugin"
role: "Sole developer"
featured: false
order: 6
draft: false
accent: "#c98a3a"
technologies:
  - Java 25
  - Paper API
  - Maven
  - SQLite
  - JUnit 5
  - YAML
  - Git
cover: ../../assets/projects/nikos-nook-community.png
coverFit: cover
repoUrl: https://github.com/gabrieldorosh/NookCore
phoneScreens: []
---

## Context

- **Problem:** As [Niko's Nook](/projects/nikos-nook/) grew, a stack of separate third-party plugins became hard to keep consistent, secure, and easy for players to understand.
- **Goal:** Replace those features with one plugin built for this community, so the rules, permissions, and messages all work the same way.

## What it does

- **Economy:** Balances, transfers, transaction history, a leaderboard, and audited admin tools.
- **Player shops:** Players create shops, stock them, and trade, with trade rules and stock recovery if something goes wrong.
- **Plot rentals:** Players rent plots, invite friends, set permissions, and pay rent. Protection listeners stop anyone else building there.
- **Weekly quests:** A rotating set of quests handed out by an in-game character, with progress notices and rewards.
- **Staff tools:** A hidden staff mode, private staff chat linked to Discord, and scoped permissions so moderators get only the tools they need.

## Engineering decisions

- **Event-driven design:** Features hook into server events for protection, permissions, and command behaviour, with clear error messages when a player does something they can't.
- **Persistent data:** Economy, shops, and plots are stored in SQLite so they survive restarts and can be checked.
- **Separation of duties:** Admin economy commands are audited and kept separate from the moderator role.
- **Configuration over code:** Quests, vendor stock, and schedules live in YAML files, so content changes don't need a rebuild.
- **Release process:** Each release has install and test notes, and a player-facing announcement.

## Testing

- **Automated tests:** Around 600 JUnit tests cover the economy, shops, plots, quests, and command handling.
- **Before deployment:** Fixes are developed on Git, tested, and checked before they reach the live server.

## Outcome

- **In production:** NookCore ran on the live Niko's Nook server while it was active.
- **Learning:** Owning the whole system, from data storage to the messages players see, showed me how much reliability depends on handling edge cases and failures clearly.
