# Continue here — Superteam Black Impact Report

Annual edition in progress, reviewed 3 December 2026. Framework: 1 January–31 December 2026; year-to-date draft. The earlier July–November research is preserved as part of this edition.

Live: https://superteam-black-impact-report.vercel.app/
Repo: https://github.com/leooblivi/superteam-black-impact-report (public)

## Event additions — 3 December 2026

Owner requested Hong Kong plus Abu Dhabi, then explicitly confirmed the December 2025 Abu Dhabi edition and deployment of all work. The event globe now contains 8 visible events across 7 cities, ordered December 2025–November 2026. Hong Kong uses its official Luma artwork. The owner subsequently corrected Abu Dhabi to **Superteam Demo Day, 13 December 2025**; its card now uses the supplied Superteam/SuperteamBLKN/Shek posts and authentic Demo Day stage photos, replacing the unrelated Consumer Day listing/artwork. Hong Kong is dated 10 February 2026 and added to the February annual timeline; Abu Dhabi is visibly labeled Breakpoint 2025 and kept outside 2026 timeline totals. Evidence: `research/hong-kong-consumer-day-abu-dhabi-demo-day.md`. Unchained stays hidden. No attendance figures were inferred from Luma registrations. More runway for builders now uses the supplied provider lockups on dark perk-card panels and an eight-provider logo grid in place of the vault illustration.

## Owner-supplied perks logos — 3 December 2026

Perk-card alignment: `.perk-provider-lockup` uses an explicit 110px grid with centered logo canvases (70px high, max 210px wide). Removed both legacy `article>div:first-of-type` rules that overrode centering because of selector specificity. Keep the class-based layout; positional selectors caused the owner-reported left drift. Portrait marks such as VulSight can use the taller canvas while wordmarks retain their proportions.

Imported 41 provider SVG exports from the owner's `Teams logo 16.13.52` folder into `public/logos/perks-figma/`. Source mapping and hashes: `research/perks-figma-exports.json`. Outlaw's loose white duplicate is excluded; Pando was removed entirely at the owner’s explicit request (provider/catalog/brand data and public SVG assets). The owner then supplied `Teams logo.zip`: 37 team logos are in `public/logos/teams-figma/`, mapped in `research/team-figma-exports.json`. `Group 83` visibly reads Unruggable; `Rectangle 32` is a blank black frame and is excluded. All Perps uses the owner's supplied Ursa lockup; Energy uses the supplied white vector. Decharge/Rekt have no new export and retain their existing source assets. `prepare-brand-sources.mjs` prioritizes both supplied sets; normalization preserves original artwork, removes the black Figma frame and trims padding. Shared brand components use these assets in perks, provider lanes, cohort, podcasts, project studio and monthly logo cards. Regenerate both hero collages/motion from the refreshed masks as well; do not reintroduce Pando through a stale generated image.

Regeneration: import with `node scripts/import-perks-logos.mjs <perks-export-folder>` and `node scripts/import-team-logos.mjs <teams-export-folder>`; `node scripts/prepare-brand-sources.mjs`; `python scripts/normalize-brand-vectors.py`; `node scripts/render-brand-masks.mjs`; `python scripts/render-logo-type.py`; `python scripts/render-logo-type-dense.py`; `python scripts/render-hero-motion.py`. FontTools/imageio-ffmpeg can be installed in ignored `.logo-work/python`; the motion renderer supports macOS/system fonts and bundled ffmpeg fallback.

## Latest layout update — 3 December 2026

Based on `0128344` (latest main), preserving the transparent logos, hero motion, project studio and event globe. Removed the “Explore project wins” hero action and 2026 navigation link. The standalone “The year in view” section is hidden; its logo board and 12-month rail now render in The wins city's Timeline view beside City and List. Period, activity-type and text filters cover the existing timeline; all currently visible entries, source links and detail popovers are retained. Unchained remains hidden as in the approved main revision; underlying annual evidence is unchanged. Empty months stay blank. `app/year-logo-board.js` is the active timeline, not the older `app/annual-review.js`.

## Typical perk model — 3 December 2026

`app/perk-capacity-model.json`, `app/perk-capacity-math.mjs` and `app/perk-capacity.js` replace the hardcoded $2.368M credit-only card with the owner's typical model. Free credits/services/cashback total $83,700 per eligible team; owner-confirmed modeled savings are Zellic $10,000 plus Little Unusual $3,000. Total: $96,700 × a fixed 37-team baseline = $3,577,900. The baseline is intentionally separate from the current 39-team roster.

Use one Elfa builder/team, one Helius plan, qualifying Reap cashback, eligible Deel credits and the stated face values of Meteora/Primary Labs services. Humandone/EarlyEdge free audits remain listed without invented USD amounts. Alchemy uses exactly $25K; Triton, the extra Alchemy gas credit and Primary Labs' optional paid-advisory discount are outside the owner's selected model. Actual $1M+ redemptions remain a separate measure. Run `node scripts/verify-perk-capacity.mjs` after edits. The old credit subtotal is retained only as historical catalog research.

Logo source resolved: the owner supplied both Figma export bundles; see the current logo section above. Preserve the approved city artwork and 31 hit-region mappings.

## Run and validate

Node 24, pnpm 10.19.0. pnpm install --frozen-lockfile; pnpm dev (port 3000); node scripts/verify-impact.mjs; pnpm build. No environment variables required. Next.js exports out/. See DEPLOYMENT.md for the existing Vercel project; do not create another one.

## Annual edition

Display preference: do not show per-team win counts (no “1 win”, “2 wins”, numbered milestone headings or win-position counters). Show team names and concrete outcomes; report-wide aggregates remain visible.

- `app/annual-review.js`, `app/annual-data.json`, `app/annual-report.css`: 12-month overview with sourced entries, explicit gaps and an in-progress December. Hero, metadata, filters, footer, sources panel and charts use the annual scope.
- `research/annual-additions.json`: 17 April–June Black original posts, 7 early partner announcements, 4 Frontier workshops and 2 Totalis milestones. `research/annual-report-evidence.md` records source provenance and gaps. 2026 totals currently include 39 teams, 84 wins, 59 metrics, 76 observed original posts, 19 dated support updates and 13 Index interviews.
- `scripts/build-impact-data.mjs` delegates to `scripts/build-annual-data.mjs`, merging annual additions without reindexing existing win IDs. Update the additions JSON and rebuild; preserve all previously curated data. `scripts/verify-annual.mjs` checks month counts, cutoff dates and coverage labels.
- Verified company funding is $7M across 4 events, including Totalis’s $500K April YC investment and Unruggable’s $500K November strategic round. Black’s fundraising contribution is separate. Payment volume remains $762.8M over July–October; trading stays cumulative snapshots. Do not call these closed full-year totals.
- All 13 Index interviews are in the annual lineup. February appearances predate Black’s public launch and provide current-cohort company context. No archive exclusion for 2026 episodes.
- Confirmed Black contribution notes appear in city, team and annual timeline results; unconfirmed notes render nothing. 34 have documented support context; 50 remain unconfirmed in internal review. Credible hiring and Titan Seeker support remain team-level confirmations.
- User will send additional sources when available. January–March company outcomes, further H1 outcomes and late November–December remain incomplete. Missing public content stays blank: no “No dated entries yet”, “To confirm” or contribution-pending cards. User explicitly requested this professional presentation; retain review flags internally.
- The owner requested publication of the annual draft; deploy this implementation through main and verify the Vercel result. Existing localhost:3000 static preview serves `out/`; rebuild to refresh it.
- Verification passed: production build, impact/attribution/annual checks, idempotent annual merge, preservation of all 63 original wins and 57 original metrics. Browser QA covered 12-month overview, February context, January source gap, May events/workshops, April city filter, 13-episode expansion, sources dialog, May perks, annual contribution cards and 390px layout. Mobile hero artwork was moved below both actions; calendar and chart stay within viewport (chart scrolls internally).

## Earlier implementation reference

- app/impact.js assembles the report. Hero50+STBvideos/50+supportannouncements were supplied by the owner; curated inventories contain13videos/12perkupdates.
- app/impact-data.json:37teams,63datedwins,57metrics,59observed original STB posts. app/directories-data.json: mentors/catalog context.
- app/building-scene.js, app/city-buildings.json, app/city-panorama.js, app/revision-eight.css:31hand-traced city hit regions. Monochrome default; individual building color reveal on hover/focus; click opens team wins. Foreground masks prevent neighboring roofs coloring. Preserve all31mappings and approved artwork. Images1914x822, not native4K.
- app/tweet-wall.js, app/shoutouts-data.json, app/revision-nine.css:40unique public posts/replies in5continuously alternating columns. Hold/drag both axes, release resumes even while hovered. Flex-order cycling preserves nativeXiframes. ExplicitPause enables iframe interaction. X widgets can take time to load.
- app/report-extras.js: compact cohort grid,3Dmonthly chart,coverage charts,newperk updates(6default/12expanded). Monochrome enlarged logos. Sources navigation hidden, original evidence links retained.
- app/index-podcast.js, app/index-podcast-data.json, app/index-podcast.css: after Watch the work; Titan selected by default.8period interviews(Titan,watch.fun,Spout,Leaps,Joyride,HawkFi,NeutralTrade,OneArena/Rosentica),5earlier archive(Cesto,Archer,SendAI,Oro,Legion). Use actual YouTube publication dates, which differ from Notion scheduling/status dates. No pending recordings/shorts counted as additional episodes. Evidence: research/index-podcast-evidence.md.
- app/event-sections.js, app/event-photos.json, app/events-update.css: Chronological order: Miami (May retrospective outside the KPI window), Unchained Summit Vietnam (28–29 May), Conviction (14 August), Solana Summit Singapore (6 October), TOKEN2049 Singapore (7–8 October; four owner-supplied photos), Solana Summit India (2 November; Shek talk with native YouTube player), London (14 November; Solana Breakpoint 26). London14November150registered/100+attended(owner confirmed). Singapore6October7200+registrations/2048throughdoors/93countries across Summit+FrontierTraders, notSTB-only. Photographs color on hover. New event evidence and media provenance: research/events-update-evidence.md.
- app/layout.js stylesheet order matters. public/ contains fonts,logos,thumbnails,photos,cityvariants. OlderQ3files and art variants are rollback/reference; current page uses impact.js.

## Evidence rules and pending items

Contribution draft (3 December 2026): `app/black-contributions.json` and
`app/black-contribution.js` add “How Black helped” to every city/team milestone.
Owner-confirmed launch support, Titan's Seeker campaign and Credible's hire are
labeled Program-confirmed, scoped to the team. Public amplification has source
links. Never turn team context into causal credit for all financial/product wins.
Spout fundraising details and other unconfirmed contributions remain pending.
See `research/attribution-evidence.md` and `research/win-attribution-review.csv`.
Validate with `node scripts/verify-attribution.mjs`; regenerate the review CSV with
`node scripts/export-attribution.mjs` after changing the attribution JSON.
Before annual expansion: 63 milestones reviewed, 28 had documented support context,
35 awaited contribution confirmation, 15 distinct support actions. See the annual section for current counts. Production build,
impact verification and attribution verification passed. Browser QA covered
Credible in city and all three drawer milestones, Titan, Rekt, Spout public links,
pending Arbital attribution, Escape to close, and 390px mobile wrapping. Local
built preview runs at http://localhost:3000/; annual publication is requested; verify the production commit before reporting it live.

Preserve dated original links. Do not invent wins, logos, views, attendance or monetary totals. All Perps uses the owner-supplied lockup. Trepa discontinued service; retain status. City includes31teams with verified wins, directory all37.

Funding,paymentvolume,cumulative trading counters,users andholders are distinct. Do not add them into one impact total. $1M+redeemed is cumulative as of24September. $2.368M is a modeled eligibility ceiling, not allocated/redeemed value. Research preserved in research/.

## Verified

Build and verify-impact pass. Browser QA covered cityhover/click, native tweet embeds anddrag/resume,perk6->12, podcast4->8/selection/nativeYouTubeplayer/teamdrawer/archive, mobile390px. Third-party media availability can vary.

Use branches/PRs. Keep current Vercel project/domain. Never commit environment credentials or browser/authentication state. Historical handoff remains in the local checkpoint ZIPs; this file supersedes older handoff instructions.


Git integration is enabled: main deploys through the existing Vercel project. Read DEPLOYMENT.md. The repository is public and the existing sunnyteehee credentials have write access; do not change identities to publish.
