import fs from 'node:fs';
let s=fs.readFileSync('app/impact.js','utf8');
if(s.includes('function CatalogCard')){const start=s.indexOf('function CatalogCard'),end=s.lastIndexOf('function Perks(){');s=s.slice(0,start)+s.slice(end);}
const card=`function CatalogCard(){const c=E.creditSubtotal;return <div className="catalog-card"><span className="eyebrow">Current catalog · {c.activeEntries} active perks</span><strong>Up to $64K</strong><h3>Listed credits / eligible team.</h3><p>Credit caps only. The full catalog has no published USD total.</p><Source href={c.source}>Notion perks vault</Source><details><summary>Calculation & eligibility</summary><ul>{c.included.map((p,i)=><li key={i}><Source href={p.source}>{p.provider}</Source> · {'$'}{full(p.amount)} — {p.basis}</li>)}</ul><p>{c.meaning}</p><p>Discounts, rebates, per-builder grants, plan valuations and separately applied-for startup credits are excluded. The old $13.037M workbook estimate assumed 50 allocations and is not a current Notion-published total.</p></details></div>}

`;
if(!s.includes('function CatalogCard'))s=s.replace('function Perks(){',()=>card+'function Perks(){');
s=s.replace('<div className="perks-layout"><div className="redemption-card">','<div className="perks-layout"><div className="perks-value-stack"><div className="redemption-card">');
s=s.replace('<span className="eyebrow">Reported 24 September</span>','<span className="eyebrow">Cumulative · 24 September 2026</span>');
s=s.replace('<p>Cumulative redemptions reported by STB. A July baseline is not available, so this is not a Jul–Nov-only total.</p>','');
s=s.replace('src="/materials/perks-vault.png" alt="" aria-hidden="true" loading="lazy"/></div><div className="perk-timeline">','src="/materials/perks-vault.png" alt="" aria-hidden="true" loading="lazy"/></div><CatalogCard/></div><div className="perk-timeline">');
s=s.replace("t.wins.length+' wins'","t.wins.length+(t.wins.length===1?' win':' wins')");
fs.writeFileSync('app/impact.js',s);
