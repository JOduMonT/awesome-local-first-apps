# Contributing

Thanks for helping. Suggestions and corrections are welcome.

## Suggest an app

1. Check it against the gates in [CRITERIA.md](CRITERIA.md). It must pass the three MUST gates: G1 Portability, G4 Interoperability and G5 Alive.
2. Add it to `software.yml` under `listed`, with a proof link for every gate, the date you checked it, and its [AlternativeTo](https://alternativeto.net) page. Optional: `replaces`, the well-known products people leave for it (for example `[Notion, Evernote]`), and `replaces_note` when it covers only part of one (for example, newsletter only).
3. Optional: its official icon. Save the square SVG (or PNG) from the app's own site or brand page in `icons/`, then add `icon: { file: icons/<name>.svg, source: "<page you took it from>" }`, plus `credit` when the licence asks for one. No redrawn or third-party icons.
4. Run `npm install` once, then `npm run build` to regenerate `README.md` and `icons/README.md`.
5. Open a pull request with the changed files.

Not sure it passes? Open an issue with a link to the app, and we'll check it together.

## Correct an entry

Change the entry in `software.yml`, add the proof link, update `checked`, run `npm run build`, and open a pull request.

## Rules

- Proof links point to the project's own pages, not to reviews or blog posts.
- No affiliate or tracking links.
- Edit `software.yml`, never `README.md`: the README is generated, and the check fails if they differ.
- Commits to `main` must be signed.
