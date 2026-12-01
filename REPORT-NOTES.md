# Superteam Black impact report

Reporting window: **1 July–25 November 2026**. This Next.js project exports to `out/`, served locally at `http://127.0.0.1:3002/`. Rebuild with `pnpm build` after editing. `/q32026report/` remains an alias for the current report.

## Content and maintenance

The evidence dataset is `app/impact-data.json`; the current mentor/perk directories are `app/directories-data.json`. Presentation is in `app/impact.js`, `app/wins-city.js`, `app/impact.css` and `app/refinements.css`. The original Q3 implementation is retained in `app/quarterly.js` and `app/q3-data.json`.

Regenerate after intentional research updates using the following sequence:

```powershell
node scripts/build-impact-data.mjs
node scripts/refine-impact.mjs
node scripts/update-directories.mjs
node scripts/verify-impact.mjs
pnpm build
```

The directory updater applies verified avatar corrections, the clean One Arena wordmark, and current Notion partner entries. Source attachment URLs expire; assets must be downloaded locally. Do not ship signed URL credentials.

## Evidence boundaries

- 37 cohort profiles, 63 documented milestones and 57 numeric measures.
- 59 observed original STB posts, checked against post-ID timestamps. Reposts are separate. Deleted or inaccessible posts may be absent.
- $6M disclosed corporate fundraising: Credible $4M and Spout $2M. Project sales, proposed targets and third-party fundraising are excluded.
- $762.8M payment volume: Credible Q3 $533.2M plus October $229.6M. The July amount already included in Q3 is not added again.
- $2.3805B is a gross sum of latest cumulative trading counters across five products. It may include pre-July activity and overlapping trades, and is not unique economic volume or Jul–Nov-only flow.
- Users, holders, traders and DAU remain separate. Devnet/test USDC is excluded from real-money totals.
- $1M+ perks redeemed is cumulative as reported on 24 September. No July redemption baseline is available.
- The current Notion catalog has 42 providers, 41 active and Pando paused. Explicit team credit caps sum to **up to $64K per eligible team**, across AWS, Alchemy, Triton, Deel and Outlaw. The full catalog has no published USD aggregate; the old $13.037M workbook estimate assumes 50 allocations and is not presented as a current program result.
- Mentor availability means directory-listed access, not completed sessions or real-time calendar slots.
- The IRL gathering is **Superteam Black in London, 14 November**, during Breakpoint week. Official Luma art confirms the date. Photos were published on 15 November; this is distinct from the main conference.

## Visuals and interactions — revision 5

Active city: 31 real directory wordmarks fitted into measured sign interiors in an AI-generated charcoal/silver cyberpunk panorama. CSS scan line, transit lights, particles, sign glow and reduced-motion support. No nested city scroll or zoom. City/list toggle, filters, source links and evidence drawers remain. Background is 1896×830, NOT native 4K: both built-in Imagegen attempts requested 4096×1792 but returned this size. Method and prompt in research/city-art-v5.json. Three.js revision4 is preserved as unused rollback code.

The mention wall contains 15 unique dated X embeds; five independently scrollable columns move in alternating directions while hovered. Pause/play allows reading. Manual scrolling/touch/focus pauses the automatic movement. No category or username labels outside native tweets.

London: 150 registered and 100+ attended are organizer/user-confirmed figures supplied 26 November. Description follows official Luma; public counter alone does not distinguish these two measures. Singapore crowd photos come from official floor-9633 and floor-9586 gallery assets. Both event galleries reveal color on hover. Singapore final stats remain combined Summit + Frontier Traders totals, not Black-only attendance.

New perk announcements show 3 cards initially, with an expand/collapse button for all 12 and month filtering. Existing metric provenance and modeled perk ceiling caveats above remain valid.

Production build and evidence checks pass. Desktop Chrome visual QA passed for logo fit, Dabba win drawer, animated tweet columns, perk expansion, London facts, Singapore crowd gallery and color hover. Mobile visual QA not performed in revision5. Local server intentionally left running at http://127.0.0.1:3002/. No cloud deployment.

## Active city — revision 8

The approved asymmetric miniature district with31 baked-in project signs is now installed. Default artwork is the Superteam Black monochrome variant; SVG silhouette masks reveal the original color image on each building's hover or keyboard focus. Foreground silhouettes subtract overlapping masks, so a rear building does not color the building in front. Click/Enter/Space opens existing project wins. Pointer leave restores monochrome. Keyboard focus is distinguished from mouse focus restoration after closing drawers. The shared artwork is1914x822, not native4K. app/city-buildings.json maps all31 teams with wins once. Existing list, filters, evidence, logo strip remain. Raster logo details are Imagegen interpretations.

Production export and evidence checks pass. Desktop Chrome QA verified grayscale default, Credible/Melee reveal, occlusion, pointer-leave reset, correct Dabba drawer and grayscale after close. No mobile visual QA. Preview http://127.0.0.1:3002/#wins.

Revision9 deployed26November2026: 40posts/replies; continuous opposing draggable tweet wall;6default/12expandedperkcards; largerlogos;Sourcesnavigationhidden. Production https://superteam-black-impact-report.vercel.app/ verified at390px. See DEPLOYMENT.md.

26 November 2026: User supplied hero totals updated to50+STBvideos and50+supportannouncements. Curated public inventories remain13videos/12perkupdates; do not manufacture extra inventory records to match headline totals.

Revision10: The Index Podcast aftermedia,8period/5earliercohortinterviews,actualYouTubedates. See research/index-podcast-evidence.md. Native player, selection, team panel, mobile390px verified. Existing hero50+figures user supplied.
