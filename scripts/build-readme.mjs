// Builds README.md and icons/README.md from software.yml. `node scripts/build-readme.mjs --check` fails if either is stale.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';

const MUST = ['g1_portability', 'g4_programmable', 'g5_alive'];
const SHORT = { g1_portability: 'G1', g2_sovereignty: 'G2', g3a_build: 'G3a', g3b_earn: 'G3b', g4_programmable: 'G4', g5_alive: 'G5' };
const PLATFORM = { windows: '🪟', macos: '🍎', linux: '🐧', android: '🤖', ios: '📱', web: '🌐' };
const BADGE = { ecosystem: '🧩', 'ai-docs': '📚', light: '🪶', '2fa': '🔐', multilingual: '🗣️', teams: '👥' };
const VIA = { api: 'API', cli: 'CLI', mcp: 'MCP' };
const STALE_DAYS = 365;

const data = parse(readFileSync(new URL('../software.yml', import.meta.url), 'utf8'));
const errors = [];

for (const app of data.listed) {
	for (const g of Object.keys(SHORT)) if (!app.gates?.[g]?.proof) errors.push(`${app.name}: ${g} has no proof link`);
	for (const g of MUST) if (app.gates?.[g]?.pass !== true) errors.push(`${app.name}: fails MUST gate ${SHORT[g]}; move it to not_listed`);
	if (!data.categories.some((c) => c.id === app.category)) errors.push(`${app.name}: unknown category ${app.category}`);
	for (const p of app.platforms ?? []) if (!PLATFORM[p]) errors.push(`${app.name}: unknown platform ${p}`);
	for (const b of app.badges ?? []) if (!BADGE[b]) errors.push(`${app.name}: unknown badge ${b}`);
	if (app.replaces !== undefined && !(Array.isArray(app.replaces) && app.replaces.every((r) => typeof r === 'string' && r.trim()))) errors.push(`${app.name}: replaces must be a list of product names`);
	for (const [name, note] of Object.entries(app.replaces_note ?? {})) if (!app.replaces?.includes(name) || !note?.en || !note?.fr) errors.push(`${app.name}: replaces_note ${name} needs en and fr, and must be in replaces`);
	if (app.icon !== undefined) errors.push(...checkIcon(app));
	for (const v of app.gates?.g4_programmable?.via ?? []) if (!VIA[v]) errors.push(`${app.name}: unknown G4 via ${v} (use api, cli or mcp)`);
}

for (const n of data.not_listed ?? []) if (!n.reason?.en || !n.reason?.fr || !n.proof || !n.checked) errors.push(`${n.name}: not_listed needs a reason (en and fr), a proof link and a checked date`);

// Icons: a square SVG or PNG in icons/, with the page it came from. SVGs must be plain drawings (no scripts,
// event handlers or outside links), because the site serves them as images from its own domain.
function checkIcon(app) {
	const { file, source, credit } = app.icon ?? {};
	if (typeof file !== 'string' || !/^icons\/[a-z0-9-]+\.(svg|png)$/.test(file)) return [`${app.name}: icon.file must look like icons/<name>.svg or .png`];
	if (typeof source !== 'string' || !source.startsWith('https://')) return [`${app.name}: icon.source must be the https page the icon came from`];
	if (credit !== undefined && (typeof credit !== 'string' || !credit.trim())) return [`${app.name}: icon.credit must be text`];
	const path = new URL(`../${file}`, import.meta.url);
	if (!existsSync(path)) return [`${app.name}: ${file} is missing`];
	const bytes = readFileSync(path);
	if (bytes.length > 64 * 1024) return [`${app.name}: ${file} is over 64 KB`];
	if (file.endsWith('.svg')) {
		const svg = bytes.toString('utf8');
		if (/<script|<foreignObject|@import|\son[a-z]+\s*=|href\s*=\s*["'](?!#)|url\(\s*["']?(?!#)/i.test(svg)) return [`${app.name}: ${file} has a script, an event handler or an outside link`];
	}
	return [];
}
if (errors.length) {
	console.error(errors.join('\n'));
	process.exit(1);
}

const anchor = (s) => s.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-');
const today = new Date();
const isStale = (d) => (today - new Date(d)) / 86400000 > STALE_DAYS;

function line(app) {
	const marks = [
		app.open_source ? '🔓' : '',
		...(app.platforms ?? []).map((p) => PLATFORM[p]),
		...(app.badges ?? []).map((b) => BADGE[b]),
	].filter(Boolean).join(' ');
	const limits = Object.entries(app.gates)
		.filter(([g, r]) => !MUST.includes(g) && r.pass !== true)
		.map(([g, r]) => `⚠️ ${SHORT[g]} ${r.pass === false ? 'no' : 'partial'}`);
	// One app per block: the name and description, then one fact per sub-line so it scans top to bottom.
	const replaces = app.replaces?.length ? `Replaces ${app.replaces.map((r) => (app.replaces_note?.[r] ? `${r} (${app.replaces_note[r].en})` : r)).join(', ')}` : '';
	const via = Object.keys(VIA).filter((v) => app.gates.g4_programmable.via?.includes(v));
	const code = via.length ? `🔌 ${via.map((v) => VIA[v]).join(' · ')}` : '';
	const details = [replaces, app.licence, marks, code, limits.join(' · '), app.alternativeto ? `[AlternativeTo](${app.alternativeto})` : '', `checked ${app.checked}${isStale(app.checked) ? ' (stale)' : ''}`];
	return [`- [${app.name}](${app.url}) - ${app.description.en}`, ...details.filter(Boolean).map((d) => `  - ${d}`)].join('\n');
}

const used = data.categories.filter((c) => data.listed.some((a) => a.category === c.id));
const out = [];
out.push('# Awesome Local-First Apps [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)', '');
out.push('> **Do I own my data?** Apps that let you leave with your content and your people, that your other tools can use, and that are still maintained.', '');
out.push('Every entry passes three MUST gates, each with a dated proof link: **G1 Portability** (full export in open formats), **G4 Interoperability** (API, CLI or MCP with create, read, update and delete) and **G5 Alive** (a release or commit in the last 12 months). The full method is in [CRITERIA.md](CRITERIA.md). Curated by [JOduMonT](https://jodumont.com/en/local-first/).', '');
out.push('<!-- Generated from software.yml by scripts/build-readme.mjs. Do not edit by hand. -->', '');
out.push('## Contents', '');
for (const c of used) out.push(`- [${c.en}](#${anchor(c.en)})`);
if (data.not_listed?.length) out.push('- [Not listed](#not-listed)');
out.push('- [Legend](#legend)', '');

for (const c of used) {
	out.push(`## ${c.en}`, '');
	for (const app of data.listed.filter((a) => a.category === c.id).sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }))) out.push(line(app));
	out.push('');
}

if (data.not_listed?.length) {
	out.push('## Not listed', '', 'Tools checked that fail a MUST gate.', '');
	for (const n of data.not_listed) out.push(`- [${n.name}](${n.url}) - ${n.reason.en}`, `  - [Proof](${n.proof})`, `  - checked ${n.checked}`);
	out.push('');
}

out.push('## Legend', '');
out.push('- 🔓 Open source licence.');
out.push('- 🪟 Windows · 🍎 macOS · 🐧 Linux · 🤖 Android · 📱 iOS · 🌐 Web or self-hosted server.');
out.push('- 🧩 Plugins or themes and an active community · 📚 Docs ready for AI (llms.txt or Markdown) · 🪶 Light to self-host · 🔐 Two-step sign-in or passkeys · 🗣️ Multilingual interface · 👥 Built for a small team.');
out.push('- 🔌 How you drive it from code, in the background: API, CLI or MCP (from the G4 proof).');
out.push('- ⚠️ A SHOULD or COULD gate that is only partly met or not met: G2 Sovereignty (self-hosting), G3a Can build on it, G3b Can earn on it.', '');
out.push('## Contributing', '', 'Edit `software.yml` with a proof link for each gate, run `npm run build`, and open a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md).', '');

// icons/README.md: where each icon came from, and the credit its licence asks for.
const withIcon = data.listed.filter((a) => a.icon).sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
const credits = [
	'# Icons',
	'',
	'Each app\'s official icon, used only to identify the app on [jodumont.com/en/local-first](https://jodumont.com/en/local-first/). The icons and names belong to their owners; listing one implies no endorsement.',
	'',
	'<!-- Generated from software.yml by scripts/build-readme.mjs. Do not edit by hand. -->',
	'',
	'| App | File | Source | Credit |',
	'|---|---|---|---|',
	...withIcon.map((a) => `| ${a.name} | [${a.icon.file.slice(6)}](${a.icon.file.slice(6)}) | [source](${a.icon.source}) | ${a.icon.credit ?? ''} |`),
	'',
].join('\n');

const files = [
	['README.md', out.join('\n')],
	['icons/README.md', credits],
];
let stale = false;
for (const [name, text] of files) {
	const path = new URL(`../${name}`, import.meta.url);
	if (process.argv.includes('--check')) {
		let current = '';
		try { current = readFileSync(path, 'utf8'); } catch {}
		if (current !== text) { console.error(`${name} is out of date: run \`npm run build\` and commit the result.`); stale = true; }
	} else writeFileSync(path, text);
}
if (stale) process.exit(1);
console.log(`README.md and icons/README.md ${process.argv.includes('--check') ? 'are up to date' : 'written'} (${data.listed.length} apps, ${withIcon.length} icons).`);
