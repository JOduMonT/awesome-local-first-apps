# Awesome Local-First Apps [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> Apps that let you leave with your content and your people, that you can drive from code, and that are still maintained.

Every entry passes three MUST gates, each with a dated proof link: **G1 Portability** (full export in open formats), **G4 Programmable** (API, CLI or MCP with create, read, update and delete) and **G5 Alive** (a release or commit in the last 12 months). The full method is in [CRITERIA.md](CRITERIA.md). Curated by [JOduMonT](https://jodumont.com/en/local-first/).

<!-- Generated from software.yml by scripts/build-readme.mjs. Do not edit by hand. -->

## Contents

- [Notes and knowledge](#notes-and-knowledge)
- [Files and versions](#files-and-versions)
- [Books and documents](#books-and-documents)
- [Databases and tables](#databases-and-tables)
- [Passwords](#passwords)
- [Sync and network](#sync-and-network)
- [AI agents](#ai-agents)
- [Publishing and comments](#publishing-and-comments)
- [Legend](#legend)

## Notes and knowledge

- [Obsidian](https://obsidian.md) - Notes in plain Markdown files on your own disk, with links, a graph and plugins.
  - Replaces Notion, Evernote, OneNote
  - Proprietary, free for all uses
  - 🪟 🍎 🐧 🤖 📱 🧩 📚 🗣️
  - 🔌 API · CLI
  - [AlternativeTo](https://alternativeto.net/software/obsidian/about/)
  - checked 2026-12-31

## Files and versions

- [Git](https://git-scm.com) - Version control for any folder of files; every copy holds the full history.
  - GPL-2.0
  - 🔓 🪟 🍎 🐧 🧩 🪶 🗣️
  - 🔌 CLI
  - [AlternativeTo](https://alternativeto.net/software/git/about/)
  - checked 2026-12-31

## Books and documents

- [calibre](https://calibre-ebook.com) - E-book library manager that converts, edits and serves your books.
  - Replaces Kindle library, Apple Books, Adobe Digital Editions
  - GPL-3.0
  - 🔓 🪟 🍎 🐧 🧩 🗣️
  - 🔌 CLI
  - [AlternativeTo](https://alternativeto.net/software/calibre/about/)
  - checked 2026-12-31

## Databases and tables

- [NocoDB](https://nocodb.com) - Spreadsheet-style interface and REST API on top of your own SQL database.
  - Replaces Airtable, Smartsheet
  - Sustainable Use License (source available)
  - 🌐 📚 👥 🗣️
  - 🔌 API · MCP
  - ⚠️ G3a partial · ⚠️ G3b no
  - [AlternativeTo](https://alternativeto.net/software/nocodb/about/)
  - checked 2026-12-31

## Passwords

- [Bitwarden](https://bitwarden.com) - Password manager with a full export, a CLI and an official self-hosted server.
  - Replaces LastPass, 1Password, Dashlane
  - GPL-3.0 / AGPL-3.0 (some parts under the Bitwarden License)
  - 🔓 🪟 🍎 🐧 🤖 📱 📚 🔐 👥 🗣️
  - 🔌 API · CLI · MCP
  - ⚠️ G3b partial
  - [AlternativeTo](https://alternativeto.net/software/bitwarden--free-password-manager/about/)
  - checked 2026-12-31

## Sync and network

- [Syncthing](https://syncthing.net) - Syncs folders between your own devices, peer to peer, with no server.
  - Replaces Dropbox, Google Drive, OneDrive
  - MPL-2.0
  - 🔓 🪟 🍎 🐧 🪶 🗣️
  - 🔌 API · CLI
  - [AlternativeTo](https://alternativeto.net/software/syncthing/about/)
  - checked 2026-12-31
- [Tailscale](https://tailscale.com) - Private network between your devices, so a self-hosted server never faces the internet.
  - Replaces OpenVPN Access Server, Cisco AnyConnect
  - BSD-3-Clause (clients); the coordination server is a paid service
  - 🔓 🪟 🍎 🐧 🤖 📱 📚 👥
  - 🔌 API · CLI
  - ⚠️ G2 partial
  - [AlternativeTo](https://alternativeto.net/software/tailscale/about/)
  - checked 2026-12-31

## AI agents

- [OpenBot](https://openbot.run) - AI agents that work as a team on your own computer, with the AI plans you already pay for.
  - Replaces Manus, Devin
  - PolyForm Noncommercial 1.0.0 (source available)
  - 🪟 🍎 🐧 🤖 📱 🌐 🧩 📚 👥 🗣️
  - 🔌 MCP
  - ⚠️ G3a partial · ⚠️ G3b no
  - checked 2027-01-01

## Publishing and comments

- [Garrul](https://garrul.com) - Comments for static sites and blogs, running as one Worker in your own Cloudflare account.
  - Replaces Disqus
  - Apache-2.0
  - 🔓 🌐 📚 👥 🗣️
  - 🔌 API
  - ⚠️ G2 partial
  - checked 2027-01-01
- [pendpost](https://pendpost.com) - Social media planner where your AI agent drafts and schedules posts, and nothing publishes until you approve it.
  - Replaces Buffer, Hootsuite, Later
  - MIT
  - 🔓 🪟 🍎 🐧 🌐 📚 🗣️
  - 🔌 API · CLI · MCP
  - checked 2027-01-01

## Legend

- 🔓 Open source licence.
- 🪟 Windows · 🍎 macOS · 🐧 Linux · 🤖 Android · 📱 iOS · 🌐 Web or self-hosted server.
- 🧩 Plugins or themes and an active community · 📚 Docs ready for AI (llms.txt or Markdown) · 🪶 Light to self-host · 🔐 Two-step sign-in or passkeys · 🗣️ Multilingual interface · 👥 Built for a small team.
- 🔌 How you drive it from code, in the background: API, CLI or MCP (from the G4 proof).
- ⚠️ A SHOULD or COULD gate that is only partly met or not met: G2 Sovereignty (self-hosting), G3a Can build on it, G3b Can earn on it.

## Contributing

Edit `software.yml` with a proof link for each gate, run `npm run build`, and open a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md).
