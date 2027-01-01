# Criteria

Every check is yes or no, and anyone can verify it from a public page. No scores.

## Gates

MUST = required to be listed. SHOULD = expected. COULD = a plus. SHOULD and COULD results show on each entry.

| # | Gate | Level | Passes when |
|---|---|---|---|
| G1 | **Portability** | MUST | Everything you built exports in full, in open formats (.md, .txt, .html, .json, .csv, .sqlite, .sql): your content **and your people** (contacts, subscribers, members). |
| G2 | **Sovereignty** | SHOULD | Self-hosting is at least supported, even if there is also a cloud version. Best: works offline and syncs with no server; a self-hosted server doesn't need to face the internet (LAN, VPN). |
| G3a | **Can build on it** | SHOULD | Open source, or a licence or plugin system that lets you build on top. |
| G3b | **Can earn on it** | COULD | The licence allows commercial use (MIT, Apache, GPL…). |
| G4 | **Interoperability** | MUST | Your other tools can use your data: at least one of API, CLI or MCP, with create, read, update and delete. Delete-then-recreate fails. |
| G5 | **Alive** | MUST | A release or commit in the last 12 months. |

Open source is a badge, not a gate, so closed-source apps that keep your data in open formats (like Obsidian) can be listed.

### The G1 test in one question

> If this tool closed tomorrow, could I leave with my content and my people?

- ✅ Substack passes this gate: its export gives every post (HTML and CSV) and the subscriber list with emails (CSV). It is still not listed, because it fails G4.
- ❌ A LinkedIn newsletter fails: you can see your subscribers, but there is no documented export and no email addresses.

## Not listed

A tool that fails a MUST gate goes in **Not listed**, with one line and a proof link. No proof, no rejection.

## Badges

Shown on each entry, never required.

| Badge | Meaning |
|---|---|
| 🔓 | Open source licence |
| 🪟 🍎 🐧 🤖 📱 🌐 | Windows, macOS, Linux, Android, iOS, web or self-hosted server |
| 🧩 | Plugins or themes, and an active community |
| 🔌 | Drive it from code, in the background: which of API, CLI and MCP it offers (from the G4 proof, `via`) |
| 📚 | Docs ready for AI: llms.txt or Markdown docs |
| 🪶 | Light: a self-hosted server runs on a small box |
| 🔐 | Two-step sign-in or passkeys, if it has accounts |
| 🗣️ | Multilingual: the interface ships in more than one language |
| 👥 | Built for a small team: roles and sharing |

## Evidence

- Every entry has a **checked** date, and each gate a proof link to the project's own page (repo, docs, releases, licence).
- An entry not re-checked for 12 months is marked **stale**.
- No affiliate links.
- Corrections come in as a pull request with a proof link.
