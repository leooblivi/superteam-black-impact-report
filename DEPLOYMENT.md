# Vercel deployment

Live production: https://superteam-black-impact-report.vercel.app/
GitHub: https://github.com/leooblivi/superteam-black-impact-report (public)

## Current workflow — 3 December 2026

The existing Vercel project is connected to the GitHub repository above. Production branch: main. Pushes to main trigger production builds; other branches receive previews. Do not create a duplicate project or publish the old Q3 baseline.

- Team: Leonardo / leonardonguyen16 (team_L9Xn5Xh6i7Mv44YxnGX5jQGF).
- Project: superteam-black-impact-report (prj_LtAViUNcyk4QBQ9SxdTqUFZZz9Xu).
- GitHub repository ID: 1479119921.
- Node: 24.x; package manager: pnpm 10.19.0.
- Install: pnpm install --frozen-lockfile.
- Build: pnpm build.
- Framework preset: Other (null), because this is a static Next.js export.
- Output: out/. Configuration is committed in vercel.json.
- No environment variables, database or secrets are required.
- GitHub collaborators can edit the source. Vercel dashboard access is separate; collaborators may need a linked Vercel identity or team access if Vercel requests authorization for their commits.

Verify a deployment reaches READY and check the public URL after pushing. The annual edition covers January–December 2026 and is a year-to-date draft reviewed 3 December. Preserve explicit coverage gaps and partial financial reporting intervals.

## Initial migration

Commit 4c529eec18a502ea34468b9013a4b8818b570e53 contains the full current report, public assets, research and handoff. First Git-sourced production build: dpl_4EjW4NQ5FG72Vt6pcGRdwzrZefBH.

Before Git integration, revision 10 was uploaded as 209 static files (dpl_FJuvPzf6SNx5jA8UVeXsKMSMruTL). That deployment remains a rollback reference. The previous manual upload workflow is superseded by Git deployments.

The old .openai/hosting.json belongs to a legacy Sites project and is not the active host. Local code runs via pnpm dev on port 3000; an earlier port 3002 server served the exported out/ directory. Rebuild before using a static local server.
