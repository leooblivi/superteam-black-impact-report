# 2026 annual edition — source review, 3 December 2026

The requested reporting framework is 1 January–31 December 2026. This is a
year-to-date draft reviewed on 3 December, not a closed year-end statement.
Empty months mean missing documented entries, not zero actual activity.

## Source additions

The existing July–November research is preserved. Public Black timeline pagination
was followed back to the earliest accessible page on 23 April. Original X
permalinks and decoded status timestamps are retained in
`research/annual-additions.json`. The public mirror supplied readable post text
where X was inaccessible; it is not a new publisher of the original claims.
The latest observed original post remains 21 November. This does not establish
that no later activity occurred. The public launch statement is
https://x.com/SuperteamBlack/status/2047331847584231894.

Added 17 original April–June Black posts and 7 dated support announcements:
REAP, Meteora, v12, Deel, Humandone, Triton and Blueshift. Triton/Blueshift are
partner-authored announcements, excluded from Black's original-post count.
Availability is not treated as redemption or completed work. Dollar credit
offers are not included in financial outcome totals.

Four Frontier sessions, published by Superteam and explicitly hosted by Black,
are included as workshops: 28 April security, 29 April Poof, 29 April ZK
compression and 6 May office hours with Mert. Original links are in the additions
file. These are not counted as four Black-produced founder films.

The 5 earlier current-cohort Index interviews are now part of the same annual
lineup as the 8 July–October episodes. Original YouTube dates remain unchanged.
See `research/index-podcast-evidence.md`. February interviews predate Black's
public launch and provide company context. Current membership does not establish
membership or program involvement on their publication dates.

## Company outcomes and totals

Two additional Totalis milestones were verified:

- Company funding publication, 13 April: $500,000 from YC, settled in USDC.
  https://www.totalis.trade/blogs/yc-500k-usdc and its original X announcement
  https://x.com/totalistrading/status/2043812703408664865. The article includes a
  later November update; only its funding statement uses the April publication
  date. Black's fundraising contribution is unconfirmed.
- Product launch, 25 May: parlays across prediction markets, announced by YC at
  https://x.com/ycombinator/status/2058925304115286299 and corroborated by the
  company's YC page, https://www.ycombinator.com/companies/totalis. Anh/Shek's
  launch amplification is documented separately in the attribution data.

Verified company funding becomes $6.5M across 3 dated investments. This is not
claimed as funding raised through Black. Payment volume stays $762.8M across
the existing non-overlapping July–October intervals, explicitly labeled as such.
Trading figures remain cumulative product snapshots, not annual-only volume.

## Remaining evidence gaps

January–March company outcomes, broader H1 results, late November–December
activity, and many milestone-specific Black contributions still need evidence.
The owner said they will send additional sources when available. Do not fill
these gaps by projecting current totals, using scheduled events as delivered
work, or treating the confirmation date of a hire as its delivery date.

## Implementation and checks

`scripts/build-annual-data.mjs` merges curated additions into the current data
using stable identifiers, recomputes monthly counts and funding, and emits
`app/annual-data.json`. `build-impact-data.mjs` delegates to it for this edition.
The merge is idempotent; reruns do not duplicate wins, metrics, posts or perks.

Run `verify-impact.mjs`, `verify-attribution.mjs`, `verify-annual.mjs`, then
`export-attribution.mjs` and `pnpm build`. Validate 12-month controls, first-half
sources, source-gap messages, annual interviews and mobile overflow in browser.
