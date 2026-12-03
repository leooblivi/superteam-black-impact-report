import model from './perk-capacity-model.json';
import {calculatePerkCapacity} from './perk-capacity-math.mjs';

const usd = value => '$' + new Intl.NumberFormat('en-US').format(value);
const compact = value => '$' + new Intl.NumberFormat('en-US', {notation:'compact', maximumFractionDigits:3}).format(value);
const totals = calculatePerkCapacity(model);

function BenefitGroup({title, entries, total}) {
  return <section className="capacity-benefit-group" aria-label={title}>
    <h4>{title}<span>~{usd(total)} / team</span></h4>
    <ul>{entries.map(entry => <li key={entry.provider}>
      <div><a href={entry.source} target="_blank" rel="noreferrer">{entry.provider}</a><strong>{entry.amount === null ? 'Complimentary' : (entry.approximate ? '~' : '') + usd(entry.amount)}</strong></div>
      <p>{entry.basis}</p>
    </li>)}</ul>
  </section>;
}

export default function PerkCapacity() {
  return <div className="catalog-card capacity-model">
    <span className="eyebrow">Modeled perk capacity · {model.teamCount} teams</span>
    <strong>Up to ~{compact(totals.total)}</strong>
    <h3>The typical team model.</h3>
    <p>~{usd(totals.perTeam)} per eligible team × {model.teamCount} teams. Free credits, services and calculated discount savings.</p>
    <dl className="capacity-summary"><div><dt>Free benefits</dt><dd>~{usd(totals.free)}</dd></div><div><dt>Calculated discounts</dt><dd>{usd(totals.discounts)}</dd></div></dl>
    <details><summary>Calculation &amp; included benefits</summary>
      <BenefitGroup title="Free" entries={model.free} total={totals.free}/>
      <BenefitGroup title="Calculated discount" entries={model.discounts} total={totals.discounts}/>
      <p className="capacity-equation">({usd(totals.free)} + {usd(totals.discounts)}) × {model.teamCount} = {usd(totals.total)}</p>
      <p>One builder per team for Elfa; one Helius plan. Cashback, credits and services depend on eligibility and use. Complimentary audits and mentorship without a stated USD value are included above without an assigned dollar amount.</p>
      <p>Zellic and Little Unusual use the program’s modeled savings per team. This is potential perk value, separate from actual redemptions.</p>
      <a className="source" href={model.source} target="_blank" rel="noreferrer">View the perks vault</a>
    </details>
  </div>;
}
