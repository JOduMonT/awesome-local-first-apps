# AGENTS.md

Guide for any AI coding agent working in this repository (open [AGENTS.md](https://agents.md) format).

## What this is

An awesome list of local-first apps. `software.yml` is the only source of truth. `README.md` is generated from it by `scripts/build-readme.mjs`; jodumont.com/en/local-first/ and /fr/local-first/ read the same file at build time.

## Rules

- Edit `software.yml`, then run `npm run build`. Never edit `README.md` by hand.
- Every gate needs a `proof` link to the project's own page, and every entry a `checked` date. Never mark a gate as passed without opening its proof page.
- A tool that fails a MUST gate (G1, G4, G5) goes in `not_listed` with a reason and proof link.
- Descriptions: one line, plain words, ending with a period. Give both `en` and `fr`; French uses "vous".
- Checks before a commit: `npm run check` (README matches software.yml) and `npx awesome-lint`.
- Commits to `main` are signed. Never turn signing off to get a push through.

## Review layers

1. Candidates: the public GitHub star list "🏠 Local-First" on github.com/JOduMonT.
2. Listed: `software.yml`, once a candidate passes the MUST gates.
3. Mirror: the public [AlternativeTo list](https://alternativeto.net/lists/50763/local-first-apps/) matches `listed` 1:1. Update it by hand in the same session as each change, and add each app's `alternativeto` link here. An app with no AlternativeTo page yet is submitted there first, then mirrored once approved.
