# Superteam Black Impact Report

An interactive report for **1 July–25 November 2026**. Next.js15, React19, static export; no database or environment secrets required.

Live: https://superteam-black-impact-report.vercel.app/

Private repository: https://github.com/leooblivi/superteam-black-impact-report

## Local development

Use Node.js24 and pnpm10.19.0.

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

Read [CONTINUE-HERE.md](CONTINUE-HERE.md) for source files, design and evidence rules. [DEPLOYMENT.md](DEPLOYMENT.md) identifies the existing Vercel project. Publishing the repository on1December2026 does not extend the reporting window beyond25November.

The report contains37cohort teams,63dated milestones,57numeric measures,40curated public mentions/replies,12dated perk updates,12mentors, London/Singapore event sections, and The Index Podcast (8period interviews plus5earlier interviews).

The hero50+STBvideos and50+supportannouncements are owner-supplied totals; the curated media inventories are not exhaustive. Keep funding, payment volume, cumulative trading counters and audiences as separate measures.

## Deploy

vercel.json runs pnpm build and serves out/. Keep the existing Vercel project and domain. Once the Git connection is enabled, main is the production branch; verify deployment status before treating a push as live. Use branches and pull requests for further work. Repository access and Vercel dashboard access are separate.
