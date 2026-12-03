# Local report revision — 3 December 2026

## Latest polish — city alignment and corrected hero sequence

Hero now uses one 12-second linear clock. Starts on cohort-logo lettering (0-30%); crossfades to plain (30-40%); synchronized wordmark/edition sheen sweeps (40-70%); immediately crossfades back (70-80%); cohort lettering remains through loop end. No post-sheen plain hold. This supersedes all earlier 14-second timing notes. Pause and reduced motion remain intact.

Wins City now uses a single responsive width/rail for heading, toolbar, explorer, timeline and project strip. Filters and view controls share one row where space allows; mobile wraps them. Project strip uses equal grid cells instead of uneven fixed-width scrolling boxes. Approved city artwork/hit regions unchanged.

Browser verified identical left position/1800px width for all four desktop city blocks, matching Timeline heading edges, 12 month controls and equal project cells. All three hero layers report the same 12-second duration. Last stylesheet remains record-library.css.


## Latest polish — synchronized plain-title sheen

Plain title now uses a transparent alpha mask (`public/concepts/logo-type-plain-mask.png`) and a moving gradient instead of a flat image. The plain wordmark and ANNUAL REPORT share `hero-sheen-sync`, 14-second duration, zero delay. Sheen sweeps while the plain phase is visible; collage transition remains unchanged. Pause/resume freezes both gradients plus the title crossfade. Reduced motion keeps a static plain title. Renderer regenerates the mask with the artwork.

Browser checked identical background positions/durations on both title lines and shared paused state. Production build passed. This is the follow-up polish to the released podcast/hero revision.


## Release update — two-step podcast selection and hero navigation

Supersedes the autoplay behavior described below. Playlist row click now selects a record and shows its sleeve/cover without creating an iframe. The large play button on the left starts playback. Switching rows removes the previous player and returns to cover mode. Browser verified Oro selection (zero iframe), explicit play (correct Mvhc7TYqq4k embed), then Legion selection (player removed).

Hero removed the secondary 2026 / Annual Impact Report duration line. Added four section links: Listen to The Index (#podcast), Explore perks (#perks), Our events (#irl), Founder stories (#media). All targets verified. Alternating plain/collage title stays.

Merged upstream 3560a08 timeline work: Wins City Timeline now shares month/search/activity filters. Preserved upstream files rather than replacing them with the earlier independent Updates month state. Duplicate team-name removal and provider contrast fix remain.

User requested production release of this complete revision. Git integration on main deploys the existing project/domain. Backup: parent backups/podcast-hero-release-dec3.zip. Do not treat earlier local-only wording as the current release status; verify latest main SHA/deployment when continuing.


## Latest update — alternating logo typography and vinyl podcast library

Local changes after production 0128344; NOT pushed/deployed. Includes the pending city/header/provider revisions below.

- User approved the dense logo-type hero concept, then requested alternating it over the actual title. `app/hero-logo-title.js` now overlays exactly aligned plain and collage images (2560x850), crossfading every 14s. Both raster layers use identical Archivo 900 letterforms. No silhouette/outline is drawn in the collage. Visible ANNUAL REPORT stays below, with accessible full h1 text. Pause/resume control and reduced-motion static plain version included. Existing hero network video stays at right.
- `scripts/render-logo-type-dense.py`: alpha-aware packing places all 79 verified cohort/provider identities in 618 placements. Logos nest into transparent areas; mixed orientation and size follows contours. Outputs under `public/concepts/`; original first draft retained for history. Dense standalone review: /concepts/hero-logo-type.html. Main title uses logo-type-plain.png and logo-type-dense-artwork.png. Python renderer needs Pillow/numpy; Archivo heavy font and masks from earlier brand pipeline. Original font preparation uses fontTools/brotli; workspace-only brotli install is in ignored .logo-work/python.
- Rebuilt `app/index-podcast.js` as a vinyl library. All 13 episodes render in a fixed-height native vertical scroll playlist on the right, no expand button, no count/category/year labels. Each row is a CSS vinyl disc with the real logo, team name, duration and play control. Left idle artwork is a poster sleeve plus large grooved record; clicking starts the existing privacy-enhanced YouTube player. Clicking any playlist entry selects and requests autoplay immediately, replacing iframe key/video id. Team and original YouTube links remain compact beneath the player.
- `app/record-library.css` is LAST stylesheet, after brand-edition.css; includes record design and hero crossfade/layout. Mobile stacks player and scroll list; reduced motion disables disc/equalizer/title animations.
- Browser verified loaded hero images, alternate opacity states, pause/resume, proper title width (54% desktop / full mobile CSS), all 13 tracks in DOM, native playlist overflow (545px viewport vs 1131px content), scrolling to final watch.fun entry and correct _gtKrFj0yS0 embed. Desktop visual pass. Playback still depends on YouTube availability/browser autoplay permission; visible native controls and original YouTube link remain. No fresh mobile visual pass for this revision.


## Latest update — consolidated city and logo fixes

Local changes after production commit 0128344; not yet pushed/deployed.

- Removed Wins and 2026 from desktop/mobile header links, and removed hero Explore project wins CTA.
- Removed the standalone annual section. All monthly cards remain in the new Updates view within Wins City (City / List / Updates). Embedded YearLogoBoard retains 12 month controls, 5 initial cards, expand-to-all, source links and hover details. October verified 30 cards after expansion. These entries include perks, interviews, workshops and events; they are not relabeled as team wins.
- Removed the redundant team name beside the existing wordmark in city support preview. Enlarged the wordmark; accessible label/title retain identity.
- Fixed provider marquee: both linked and unlinked providers use ivory ink on the dark lane, rather than almost invisible dark ink.
- Existing city art, evidence data, attribution and hero film unchanged.


## Latest update — transparent brand system and hero film

This revision supersedes the logo and hero descriptions below. Local only; no push or deployment.

- Shared `app/brand-logo.js` now renders transparent monochrome logo masks with inherited ink. Removed nested image backgrounds, frames and padding in timeline, cohort directory, perk cards/providers, podcast shortcuts, city preview/strip, modal header and support connection. `app/brand-edition.css` is the LAST stylesheet.
- 80 existing brand assets normalized (37 cohort projects, 42 perk providers, Black). Original assets remain untouched. `public/logos/normalized/` contains light/dark SVG wrappers with tight bounds; original vector sources remain embedded as vectors. All Perps and Energy Substantiation still lack verified source logos and display names rather than invented artwork.
- Official Unruggable replacement fetched from https://www.unruggable.io/logo.svg and retained at `public/logos/official/unruggable.svg`. Corrected an existing Altitude .png that actually contains JPEG data, and removed Jurassic's source background in normalization.
- Year cards now blend logos directly into the whole card, including Neutral/Titan/Legion. Month selectors show one relevant wordmark each. No changes to the approved baked city artwork or its color masks.
- `app/hero-motion.js` replaces the static hero mark. Actual 16-second 1200x1100, 30fps silent H264 loop: cohort -> perks -> support network. `public/motion/black-network.mp4` is 2,015,217 bytes; JPEG poster fallback. White matte multiplies into report paper. Autoplay/muted/inline, pause control, visibility/intersection pause and reduced-motion support. Old hero-mark.js remains unused for rollback.
- Regenerate from repository root: `node scripts/prepare-brand-sources.mjs`, `python scripts/normalize-brand-vectors.py`, `node scripts/render-brand-masks.mjs`, `python scripts/render-hero-motion.py`. Requires Python PIL/numpy, ffmpeg and dev dependency @resvg/resvg-js. `.logo-work/` is ignored scratch output.

Validation: production build passed; all three data/attribution checks passed; exported-route link audit passed; 80/80 rendered logo masks nonempty; ffprobe confirms 16s H264 1200x1100. Desktop browser confirmed transparent October cards, loaded light logo masks and hero autoplay/pause/resume. Mobile viewport override did not take effect in the connected browser, so do not claim a fresh mobile visual pass for this revision. Responsive CSS is present. Local Next dev server port 3003, exec session 90340.

Checkpoint: parent `backups/brand-motion-dec3.zip`. Preview: http://127.0.0.1:3003/.


## Latest update — compact 3D studio

This is the current UI revision and supersedes the reading-edition layout described below. Local only; no GitHub push or deployment.

- City now has a compact support panel beside the approved city artwork (`city-explorer`, `city-support-preview`). The long story below the city is removed. Building hover selects the support preview; click opens a centered project studio. All 31 color-reveal masks remain intact. Unsupported milestones use a neutral Project milestone heading. The selected/filtered milestone is passed into the studio, rather than resetting to an unrelated result.
- Project wins open a centered modal (`project-studio-panel`) bounded by the viewport. The artwork/metrics and support/outcome share a compact two-column layout, stacking on mobile. Verified at 390×844 CSS pixels: full card fits, no horizontal overflow or unused scroll area.
- `win-sculpture.js` replaces the approximate SVG objects with actual Three.js geometry, rounded boxes, cylinders, tubes and torus forms. Uses an orthographic camera, environment reflections, soft shadows, coherent object assemblies and local official logo textures. Sector-specific sculptures cover payments/routes, gaming arcade, capital, vaults, integrations, research, liquidity and launches. Canvas loads only near the viewport, responds subtly to pointer movement, respects reduced motion, pauses rendering offscreen and disposes resources on unmount. The old `win-illustration.js` remains as a reference and supplies only the scene selection helper; its SVG is no longer rendered.
- Hidden information popovers now use display:none, preventing them from enlarging a modal's scroll area. Their placement respects the nearest panel boundary as well as the viewport.
- Watch the work has thumbnail titles with gradient contrast and play controls; no title row below. Selecting a card starts native MP4 playback. If the remote MP4 fails, the same compact cover links to the original X post (does not expand a full tweet inside the grid).
- Podcast removes the repeated episode title below the thumbnail. The team shortcut, duration and YouTube icon link remain.
- `year-logo-board.js` is the active timeline. Month buttons show clusters of the relevant logos; monthly updates use a logo bento board with a featured sourced metric where available. Logos resolve from existing team/partner assets and explicit entry IDs/names. Black's own logo is the fallback for its own updates/workshops, not a guessed project logo. Dates/full descriptions remain on hover/tap. Five entries initially; expand to all for the month.
- Last stylesheet is now `app/studio-edition.css`, after `reading-edition.css`. Current entry imports the new timeline directly.

Validation: production build, all three data/attribution checks, exported-route link audit, desktop/mobile browser checks. Tested city-to-studio selection, real WebGL renders, payments/funding/arcade, zero default panel scroll overflow, hover/click details, month selection and loaded logos, thumbnail-to-player/fallback behavior and absence of repeated podcast title. Chrome Grammarly adds an unrelated body-attribute hydration warning.

Newest checkpoint: parent `backups/studio-edition-dec3.zip`. Preview remains http://127.0.0.1:3003/.

## Latest update — reading edition

Supersedes the UI descriptions below where they differ. Still local only, no push/deployment.

- `win-story.js` is shared by the city selection and project drawer. “How Black helped” is the primary ivory spotlight, with animated Black-to-project identity connection. `win-illustration.js` provides nine monochrome animated isometric scenes for payments, gaming, assets, capital, partnerships, research, liquidity, launches and trading routes. Each includes the selected project's logo. Illustrations are decorative, not quantitative charts. Actual result amounts remain sourced; duplicate metric types are removed from the main card.
- Clicking a building opens a visual milestone navigator rather than a long text timeline. Default milestone has confirmed support where available. Scope badges distinguish team support from milestone support; full context and original evidence are accessible via information controls. Unsupported outcomes do not gain fabricated support notes.
- `reading-details.js` provides hover/focus previews, click-to-pin on mobile, Escape/close/outside dismissal and viewport-aware positioning. Dates, descriptions and secondary evidence move into these controls across cards, timeline and events.
- The annual timeline now uses `year-in-view.js`: compact monthly counts and linked headlines, with dated context on hover/tap. `annual-review.js` is retained as a prior implementation and is not imported by the active report.
- More runway now shows **$1.2M+ redeemed** and **Up to $120K+ credit capacity for each team**, as explicitly supplied by the owner. Removed the displayed September date and the stale $2.368M / $64K scenario. Owner confirmations are recorded in `research/owner-confirmations-dec3.json`; historical research is preserved, not retroactively rewritten.
- All rendered Notion links are suppressed. `publicHref` rejects Notion domains. Project links use known website/X fields; all 12 mentor links use their existing X fields. Partner logos link to existing public announcement URLs where available; otherwise identical logo tiles have no hyperlink. No replacement domains/handles were invented.
- Removed hero/footer reviewed dates, the visible Sources footer trigger, long explanatory copy and redundant source/date labels. Perk announcement cards retain six visible by default, expand to 19, and put dates/full terms in information popovers. Original X embeds retain their native presentation.
- Latest stylesheet is `app/reading-edition.css`, imported after `local-refinement.css`. Do not reorder these sheets.

Validation: production build; all three existing data checks; desktop and 390px browser QA. Audited all 12 timeline months, 19 perk updates, 12 mentor destinations and project drawer links: zero rendered Notion hyperlinks; no reviewed/3 December copy on the page. Checked visual milestone selection, gaming/payment/partnership scenes, mobile information popovers and no horizontal overflow. Existing city artwork/color masks, continuous X wall, podcasts and globe are preserved.

Latest checkpoint: parent `backups/reading-edition-dec3.zip`. Earlier checkpoints below are preserved.

Pulled `main` from `leooblivi/superteam-black-impact-report` to `a40a05d`. The repository is public. This revision is local only; no commit, push or Vercel deployment was requested or performed.

## Preview

Working folder: `q3-2026-current-account`. Local preview: http://127.0.0.1:3003/ (port 3002 was not reachable from Chrome). Start with `pnpm exec next dev --hostname 127.0.0.1 --port 3003`. No environment variables required. Existing Vercel project remains unchanged.

## Changes

- Hero: owner-supplied **$1.2M+ perks redeemed** replaces the 84-milestone stat. This is a current owner confirmation, not a new public-source claim. The dated September $1M+ announcement remains intact. The official monogram becomes animated monochrome SVG artwork (`hero-mark.js`), replacing the chrome knot.
- Wins city: defaults to 34 milestones with documented support context across 15 teams. Switch to all milestones to see all 84 outcomes. Support appears in building previews and beside the outcome. Team-level hiring/launch support remains explicitly distinguished from milestone-specific support; it does not claim Black caused a team's financial outcome. All artwork and 31 reveal masks preserved.
- Numbers section and its navigation link are no longer rendered. Underlying verified metrics and ledgers are retained.
- All 13 podcast thumbnails use original YouTube max-resolution images (1280×720). Default Titan is now HD. Episode titles link directly to YouTube; redundant dates/topics/CTAs were removed from visible cards. Publisher attribution remains The Index.
- Watch the work: compact cards, linked titles; redundant dates and source/video labels removed. Native MP4 playback and X fallback preserved.
- Ecosystem heading changed to “What the ecosystem is saying about us?”; alternating tweet animation untouched.
- Mentors: “Access to the Solana ecosystem.” Dense four-column/two-column mobile portrait grid; names/titles over photos.
- Events: `event-explorer.js` + lazy-loaded Three.js `event-globe.js` replace the long event sections. Six events, five true geographic locations; Singapore shares a pin for Summit and TOKEN2049. Drag, rotation buttons, reset, hover/focus preview, click selection, accessible event buttons, photo galleries, grayscale-to-color hover and original source links. Unchained is hidden both here and in the visible annual timeline. Existing event evidence remains in JSON.
- Globe uses public-domain Natural Earth 110m land geometry at `public/maps/land-110m.json`; fetched from the maintainer's repository. Browser does not call an external map service. Map and Three.js load when the section approaches the viewport; renderer/resources clean up on unmount.
- Last stylesheet is `app/local-refinement.css`; preserve import order.

## Evidence retained

Annual year-to-date, reviewed 3 December 2026. 39 cohort teams, 84 outcomes, 59 metrics, 76 observed original posts, 12 mentors. 34 outcomes have support context, 50 do not; no unsupported attribution invented. London 150 registered / 100+ attended is owner-confirmed. Singapore 7,200+ registrations / 2,048 through the doors / 93 countries covers Summit + Frontier Traders co-hosted totals. Financial measures remain distinct. All Perps logo pending.

## Validation

`verify-impact.mjs`, `verify-attribution.mjs`, `verify-annual.mjs` pass. Production build and browser verification on desktop and 390px mobile. Checked linked media cards, HD Titan thumbnail, event switching, geographic pins, globe controls, mentor overlays, no horizontal overflow, numbers and Unchained absent from rendered report. MetaMask extension errors in Chrome are unrelated to the report.

Backups live in the parent `backups` folder: `before-local-redesign-dec3.zip` (pulled HEAD), `local-redesign-dec3.zip` (this local revision). Do not run Git push or deploy without the user's next request.
