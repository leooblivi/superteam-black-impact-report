# Superteam Black Impact Report

An interactive report for **1 July–25 November 2026**. Next.js 15, React 19, static export; no database or environment secrets required.

Live: https://superteam-black-impact-report.vercel.app/

Private repository: https://github.com/leooblivi/superteam-black-impact-report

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
pnpm build
```

Build output is out/. Routes /, /impact2026/ and /q32026report/ show the current report.

## Handoff

Read [CONTINUE-HERE.md](CONTINUE-HERE.md) for source files, design and evidence rules. [DEPLOYMENT.md](DEPLOYMENT.md) identifies the existing Vercel project. Publishing the repository on 1 December 2026 does not extend the reporting window beyond 25 November.

The report contains 37 cohort teams, 63 dated milestones, 57 numeric measures, 40 curated public mentions/replies, 12 dated perk updates, 12 mentors, London/Singapore event sections, and The Index Podcast (8 period interviews plus 5 earlier interviews).

The hero 50+ STB videos and 50+ support announcements are owner-supplied totals; the curated media inventories are not exhaustive. Keep funding, payment volume, cumulative trading counters and audiences as separate measures.

## Deploy

vercel.json runs pnpm build and serves out/. Keep the existing Vercel project and domain. The Git connection is enabled; main is the production branch; verify deployment status before treating a push as live. Use branches and pull requests for further work. Repository access and Vercel dashboard access are separate.
