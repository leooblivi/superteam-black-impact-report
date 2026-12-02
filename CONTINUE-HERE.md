# Continue here — Superteam Black Impact Report

Revision 10, GitHub handoff prepared 1 December 2026. Report covers 1 July–25 November 2026.

Live: https://superteam-black-impact-report.vercel.app/
Repo: https://github.com/leooblivi/superteam-black-impact-report (private)

## Run and validate

Node 24, pnpm 10.19.0. pnpm install --frozen-lockfile; pnpm dev (port 3000); node scripts/verify-impact.mjs; pnpm build. No environment variables required. Next.js exports out/. See DEPLOYMENT.md for the existing Vercel project; do not create another one.

## Current implementation

- app/impact.js assembles the report. Hero50+STBvideos/50+supportannouncements were supplied by the owner; curated inventories contain13videos/12perkupdates.
- app/impact-data.json:37teams,63datedwins,57metrics,59observed original STB posts. app/directories-data.json: mentors/catalog context.
- app/building-scene.js, app/city-buildings.json, app/city-panorama.js, app/revision-eight.css:31hand-traced city hit regions. Monochrome default; individual building color reveal on hover/focus; click opens team wins. Foreground masks prevent neighboring roofs coloring. Preserve all31mappings and approved artwork. Images1914x822, not native4K.
- app/tweet-wall.js, app/shoutouts-data.json, app/revision-nine.css:40unique public posts/replies in5continuously alternating columns. Hold/drag both axes, release resumes even while hovered. Flex-order cycling preserves nativeXiframes. ExplicitPause enables iframe interaction. X widgets can take time to load.
- app/report-extras.js: compact cohort grid,3Dmonthly chart,coverage charts,newperk updates(6default/12expanded). Monochrome enlarged logos. Sources navigation hidden, original evidence links retained.
- app/index-podcast.js, app/index-podcast-data.json, app/index-podcast.css: after Watch the work; Titan selected by default.8period interviews(Titan,watch.fun,Spout,Leaps,Joyride,HawkFi,NeutralTrade,OneArena/Rosentica),5earlier archive(Cesto,Archer,SendAI,Oro,Legion). Use actual YouTube publication dates, which differ from Notion scheduling/status dates. No pending recordings/shorts counted as additional episodes. Evidence: research/index-podcast-evidence.md.
- app/event-sections.js, app/event-photos.json, app/events-update.css: Chronological order: Miami (May retrospective outside the KPI window), Unchained Summit Vietnam (28–29 May), Conviction (14 August), Solana Summit Singapore (6 October), TOKEN2049 Singapore (7–8 October; four owner-supplied photos), Solana Summit India (2 November; Shek talk with native YouTube player), London (14 November; Solana Breakpoint 26). London14November150registered/100+attended(owner confirmed). Singapore6October7200+registrations/2048throughdoors/93countries across Summit+FrontierTraders, notSTB-only. Photographs color on hover. New event evidence and media provenance: research/events-update-evidence.md.
- app/layout.js stylesheet order matters. public/ contains fonts,logos,thumbnails,photos,cityvariants. OlderQ3files and art variants are rollback/reference; current page uses impact.js.

## Evidence rules and pending items

Preserve dated original links. Do not invent wins, logos, views, attendance or monetary totals. AllPerps official logo pending. Pando=PandoInfinity, perk paused. Trepa discontinued service; retain status. City includes31teams with verified wins, directory all37.

Funding,paymentvolume,cumulative trading counters,users andholders are distinct. Do not add them into one impact total. $1M+redeemed is cumulative as of24September. $2.368M is a modeled eligibility ceiling, not allocated/redeemed value. Research preserved in research/.

## Verified

Build and verify-impact pass. Browser QA covered cityhover/click, native tweet embeds anddrag/resume,perk6->12, podcast4->8/selection/nativeYouTubeplayer/teamdrawer/archive, mobile390px. Third-party media availability can vary.

Use branches/PRs. Keep current Vercel project/domain. Never commit environment credentials or browser/authentication state. Historical handoff remains in the local checkpoint ZIPs; this file supersedes older handoff instructions.


Git integration is now enabled: push to main to deploy through the existing Vercel project. Read DEPLOYMENT.md. The owner invited the requested collaborator; they must accept GitHub's invitation before cloning this private repo.
