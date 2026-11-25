import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('app/q3-data.json','utf8'));
assert.equal(d.teams.length,37);assert.equal(d.partners.length,37);
assert.equal(new Set(d.teams.map(t=>t.id)).size,37);
let count=0;
for(const t of d.teams){assert.ok(t.description&&t.profileSource,t.name);for(const w of t.wins){assert.ok(w.date>='2026-07-01'&&w.date<='2026-09-30',w.title);assert.ok(w.source.startsWith('https://'),w.title);assert.ok(w.summary.length<500,w.title);count++}if(t.logo)assert.ok(fs.existsSync('public'+t.logo),t.logo)}
for(const p of d.partners){assert.ok(p.logo,p.name);assert.ok(fs.existsSync('public'+p.logo),p.logo)}
for(const e of d.program.events){assert.ok(e.date>='2026-07-01'&&e.date<='2026-09-30',e.id);assert.ok(e.source.startsWith('https://x.com/SuperteamBlack/status/'),e.id);const id=e.source.split('/').at(-1);const timestamp=Number((BigInt(id)>>22n)+1288834974657n);assert.equal(new Date(timestamp).toISOString().slice(0,10),e.date,e.id)}
assert.equal(d.program.events.filter(e=>e.category==='Distribution').length,6);
assert.equal(d.program.events.filter(e=>e.category==='Partner support').length,4);
assert.equal(d.program.events.filter(e=>e.category==='Cohort').length,5);
assert.equal(d.teams.find(t=>t.name==='Trepa').status,'closed');
assert.equal(d.teams.find(t=>t.name==='All Perps').logo,null);
const data=JSON.stringify(d);for(const term of ['Founder TG','assigned','Shek - upsell','downloadUrl','X-Amz-Signature'])assert.ok(!data.includes(term),'Unexpected source data '+term);
console.log(JSON.stringify({teams:d.teams.length,teamLogos:d.teams.filter(t=>t.logo).length,partners:d.partners.length,partnerLogos:d.partners.filter(p=>p.logo).length,q3Milestones:count,programAnnouncements:d.program.events.length,allChecksPassed:true}));

