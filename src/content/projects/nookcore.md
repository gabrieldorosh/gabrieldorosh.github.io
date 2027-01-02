---
title: NookCore
shortTitle: NookCore
summary: "A custom Java plugin for my Minecraft community, Niko's Nook, covering an in-game economy, player shops, plot rentals, weekly quests, and staff tools, backed by SQLite and around 600 automated tests."
cardText: "A Minecraft server plugin with shops, quests and around 600 automated tests."
seoTitle: "NookCore: Java Plugin for Minecraft Paper"
seoDescription: "A custom Java Paper plugin with an economy, shops, plot rentals, weekly quests and staff tools, backed by SQLite and around 600 JUnit tests."
year: "2025–Present"
type: "Server plugin"
role: "Sole developer"
featured: false
order: 4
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
cover: ../../assets/projects/nikos-nook-christmas.png
coverFit: cover
repoUrl: https://github.com/gabrieldorosh/NookCore
---

## Context

As [Niko's Nook](/projects/nikos-nook/) grew past 200 members, its collection of third-party plugins became hard to keep consistent and secure, and players found it confusing. I wrote NookCore to replace those features with one plugin, so the rules, permissions and messages all work the same way.

## What it does

NookCore adds an in-game economy with balances, transfers, transaction history and a leaderboard. Players can create shops, stock them and trade with each other, and stock can be recovered if something goes wrong.

They can also rent plots, invite friends to them and choose who has permission to build. An in-game character hands out a changing set of weekly quests with rewards.

Moderators get a hidden staff mode and a private staff chat linked to Discord, with permissions limited to the tools they need.

## Engineering decisions

Features listen for server events to handle protection, permissions and commands, and players get a clear error message when they try something they can't do.

The economy, shops and plots are stored in SQLite, so they survive restarts and can be checked. Admin economy commands are logged and kept separate from the moderator role. Quests, shop stock and schedules live in YAML files, so I can change them without rebuilding the plugin.

## Testing

Around 600 JUnit tests cover the economy, shops, plots, quests and commands. I test fixes before they go onto the live server, and each release has install and test notes along with an announcement for players.

## Outcome

NookCore runs on the Niko's Nook server, although the server itself is quiet now. Looking after everything from the stored data to the messages players see taught me how much reliability depends on handling edge cases and failures properly.
