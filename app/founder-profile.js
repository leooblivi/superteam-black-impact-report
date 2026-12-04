const accelerators = [['YC', 3], ['Colosseum', 8], ['Solana Incubator', 5], ['Alliance', 1], ['Wintermute Construct', 1]];
const countries = [['India', 7], ['US', 7], ['Canada', 4], ['Singapore', 3]];

export default function FounderProfile() {
  return <section id="founders" className="founder-profile section">
    <div className="section-heading"><div><span className="eyebrow">The founders behind Black</span><h2>A magnet for<br/>high-signal founders.</h2></div><p>Funded companies come to Black for commercial relationships, specialized expertise, and distribution.</p></div>
    <div className="founder-profile-grid">
      <article><span className="eyebrow">Founder quality</span><strong>18 <small>teams</small></strong><h3>From leading accelerators.</h3><div className="founder-profile-breakdown" aria-label="Accelerator representation">{accelerators.map(([name, count]) => <span key={name}>{name}<b>{count}</b></span>)}</div><p>A portfolio median raise of $1.65M. The remaining companies have raised through traditional VCs, angels and MetaDAO / Metaplex.</p></article>
      <article><span className="eyebrow">Global reach</span><strong>17 <small>countries</small></strong><h3>Founders without borders.</h3><p>Founders across 17 countries, led by India, the US, Canada and Singapore.</p><div className="founder-profile-breakdown" aria-label="Leading founder countries">{countries.map(([name, count]) => <span key={name}>{name}<b>{count}</b></span>)}</div></article>
      <article><span className="eyebrow">Extended runway</span><strong>34 <small>partnerships</small></strong><h3>More runway to build.</h3><p>Over $1M in perks redeemed. Credits, specialized services and partner support help founders put more resources into building.</p><a className="founder-profile-link" href="#perks">Explore the support network ↗</a></article>
    </div>
  </section>;
}
