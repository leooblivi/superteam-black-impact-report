# Superteam Black — Q3 2026

An English-language quarterly report for 1 July–30 September 2026. The interface retains the original monochrome typography, chrome illustration and local fonts while reducing the report to program results, team milestones, the cohort and partners.

## Run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm build` exports the static site to `out/`. Both `/` and `/q32026report/` display the report.

## Edit the report

The curated public content is in `app/q3-data.json`. Each team milestone has an event date, original announcement link, optional corroborating link, and any source-access qualification. Team profiles and current context are separate from quarterly milestones. The supporting research records are in `research/`.

`node scripts/verify-q3.mjs` checks roster coverage, quarterly dates, original STB post timestamps, asset presence, and exclusion of internal source columns or signed asset URLs.

## Coverage

- 37 profiles from the supplied public Notion roster, reviewed 25 November 2026.
- 28 dated Q3 milestones across 19 teams; missing evidence is stated rather than interpreted as no activity.
- 16 located official Superteam Black announcements: one cumulative perks milestone, four partner-support announcements, six media features and five cohort welcomes. This is a partial public timeline, not an exhaustive quarterly activity count.
- `$1M+ perks redeemed` is cumulative as of 24 September, not Q3-only redemption.
- 37 partner logos, including Pando Infinity confirmed by the report owner; 36 cohort logos from exact Notion attachments. All Perps remains pending the owner's logo.
- Trepa's discontinuation is recorded as a status update. Forward-looking plans, Q4 releases, cumulative metrics and single-day metrics are explicitly distinguished.

The original workbook's undated funding, catalog and mentor totals are not quarterly results. The original raw workbook/contact columns are not shipped in the new app.

## Validation

Production build and content/asset checks pass. Earlier browser inspection confirmed the initial Q3 desktop composition. Final browser interaction and responsive checks could not be repeated after the account change because local browser access was unavailable in the chat.

The Site in `.openai/hosting.json` belongs to the current account. The previous account's Site is preserved separately in the original checkout.
