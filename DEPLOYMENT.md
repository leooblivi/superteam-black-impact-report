# Vercel deployment — 26 November 2026

Public production URL: https://superteam-black-impact-report.vercel.app/

- Team: Leonardo / leonardonguyen16 (`team_L9Xn5Xh6i7Mv44YxnGX5jQGF`).
- Project: superteam-black-impact-report (`prj_LtAViUNcyk4QBQ9SxdTqUFZZz9Xu`).
- Deployment: `dpl_nwyyDBp8TMeypRZBxH7UgB4Zaf87`, READY / production.
- Immutable URL: https://superteam-black-impact-report-in9xb9rr2-leonardonguyen16.vercel.app/
- Deployed the existing Next.js static export in `out/`: 196 files, 75,833,007 bytes, using the connected Vercel API. Framework setting is Other / null; there is no remote build, no Git integration, and no uploaded research/source files.
- New report project is public (no Vercel authentication). Other projects were untouched.
- Source includes uncommitted revision 9 work; no single commit represents this deployment. Preserve source checkpoint before editing.
- Verified the public URL loads without login, hero and wins city at 390px viewport, and perks expand from 6 to 12 cards and collapse again. Viewport reset after QA.
- Data verification passes: 37 teams, 63 wins, 57 metrics, 40 unique dated mentions, 31 city buildings.

For updates, rebuild locally, upload each static output file by SHA1 through Vercel upload_file, then create_deployment for this exact team/project with target production and framework null. Do not redeploy the Git baseline or create another project. The Vercel CLI is installed through npx but is logged out; connected Vercel tools are authenticated. Credentials were never extracted.

Local preview currently uses a Node static server on 127.0.0.1:3002 (Python preview stalled and was stopped). Local file changes need a fresh `pnpm build` to update `out/`.

Latest production: dpl_9jGhiDKeQyiB54AC3AYHMSSiJQTD — user supplied hero totals50+STBvideos/50+supportannouncements. URL unchanged.

Revision10 production: dpl_FJuvPzf6SNx5jA8UVeXsKMSMruTL,209staticfiles. The Index Podcast13matchedinterviews(8period/5archive). Public URL unchanged; anchor#podcast.
