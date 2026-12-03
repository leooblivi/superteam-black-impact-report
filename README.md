# Superteam Black Impact Report

An interactive **2026 annual impact report**, currently a year-to-date draft reviewed **3 December 2026**. Next.js 15, React 19, static export; no database or environment secrets required.

Live: https://superteam-black-impact-report.vercel.app/

Repository: https://github.com/leooblivi/superteam-black-impact-report

## Local development

Use Node.js 24 and pnpm 10.19.0.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open http://127.0.0.1:3000. Validate and export:

```sh
node scripts/verify-impact.mjs
node scripts/verify-attribution.mjs
node scripts/verify-annual.mjs
pnpm build
```

Build output is out/. Routes /, /impact2026/ and /q32026report/ show the current report.

## Handoff

Read [CONTINUE-HERE.md](CONTINUE-HERE.md) for source files, design and evidence rules. [DEPLOYMENT.md](DEPLOYMENT.md) identifies the existing Vercel project. [Annual source review](research/annual-report-evidence.md) explains additions and remaining coverage gaps.

The annual draft contains 39 cohort teams, 84 dated milestones, 59 numeric measures, 76 observed original Black posts, 40 curated public mentions/replies, 19 dated support updates, 12 mentors, 7 event stories, 4 early Frontier workshops and 13 Index interviews. The month controls cover January–December. Social links were rechecked against the public Notion roster; original dated company announcements added 19 further milestones and two newly listed team profiles. Missing values stay visually blank; review flags remain in the research data.

Update `research/annual-additions.json`, run `node scripts/build-impact-data.mjs`, then regenerate the contribution review with `node scripts/export-attribution.mjs`. Stable identifiers keep the existing milestones and attribution intact. Financial cards state their actual coverage; payment volume still covers July–October, and trading counters remain cumulative snapshots.

The hero 50+ STB videos and 50+ support announcements are owner-supplied totals; the curated media inventories are not exhaustive. Keep funding, payment volume, cumulative trading counters and audiences as separate measures.

## Deploy

vercel.json runs pnpm build and serves out/. Keep the existing Vercel project and domain. The Git connection is enabled; main is the production branch; verify deployment status before treating a push as live. Use branches and pull requests for further work. Repository access and Vercel dashboard access are separate.
