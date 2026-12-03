import fs from 'node:fs';
let s=fs.readFileSync('app/impact.js','utf8');
if(s.includes('function CatalogCard')){const start=s.indexOf('function CatalogCard'),end=s.lastIndexOf('function Perks(){');s=s.slice(0,start)+s.slice(end);}
const card=`function CatalogCard(){return <PerkCapacity/>}\n\n`;
if(!s.includes("import PerkCapacity from './perk-capacity';"))s=s.replace("import E from './directories-data.json';","import E from './directories-data.json';\nimport PerkCapacity from './perk-capacity';");
if(!s.includes('function CatalogCard'))s=s.replace('function Perks(){',()=>card+'function Perks(){');
s=s.replace('<div className="perks-layout"><div className="redemption-card">','<div className="perks-layout"><div className="perks-value-stack"><div className="redemption-card">');
s=s.replace('<span className="eyebrow">Reported 24 September</span>','<span className="eyebrow">Cumulative · 24 September 2026</span>');
s=s.replace('<p>Cumulative redemptions reported by STB. A July baseline is not available, so this is not a Jul–Nov-only total.</p>','');
s=s.replace('src="/materials/perks-vault.png" alt="" aria-hidden="true" loading="lazy"/></div><div className="perk-timeline">','src="/materials/perks-vault.png" alt="" aria-hidden="true" loading="lazy"/></div><CatalogCard/></div><div className="perk-timeline">');
s=s.replace("t.wins.length+' wins'","t.wins.length+(t.wins.length===1?' win':' wins')");
fs.writeFileSync('app/impact.js',s);
