import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const data=read('app/impact-data.json'),annual=read('app/annual-data.json'),podcast=read('app/index-podcast-data.json'),additions=read('research/annual-additions.json');
assert.equal(data.start,'2026-01-01');assert.equal(data.end,'2026-12-31');
assert.equal(data.asOf,'2026-12-03');assert.equal(annual.asOf,data.asOf);
assert.equal(data.reportStatus,'year_to_date_draft','Do not label the current year as a closed annual total');
assert.deepEqual(data.months.map(m=>m.id),Array.from({length:12},(_,i)=>`2026-${String(i+1).padStart(2,'0')}`));
assert.deepEqual(annual.months,data.months);
for(const month of data.months){
  assert.equal(month.teamWins,data.teams.reduce((n,t)=>n+t.wins.filter(w=>w.date.startsWith(month.id)).length,0));
  assert.equal(month.programPosts,data.program.originalPostInventory.filter(p=>p.date.startsWith(month.id)).length);
  assert.equal(month.perkUpdates,data.perks.filter(p=>p.date.startsWith(month.id)).length);
  assert.ok(month.reviewStatus,'Source gaps must be represented');
}
assert.equal(data.months.at(-1).reviewStatus,'in_progress');
for(const entry of annual.entries){
  assert.ok(entry.date>=data.start&&entry.date<=data.asOf,'Future or out-of-year annual record');
  assert.ok(entry.source.startsWith('https://'),'Annual entry needs evidence');
}
assert.equal(new Set(annual.entries.map(e=>e.source+'|'+e.kind+'|'+e.date)).size,annual.entries.length,'Duplicate annual entry');
const wins=data.teams.flatMap(t=>t.wins.map(w=>({...w,teamId:t.id})));
assert.equal(new Set(wins.map(w=>w.teamId+'|'+w.source+'|'+w.date)).size,wins.length,'Duplicate team outcome from the same dated source');
assert.deepEqual(annual.entries.filter(e=>e.kind==='Team milestone').map(e=>e.id).sort(),wins.map(w=>w.id).sort(),'Every win must appear exactly once in the annual timeline');
assert.ok(annual.entries.some(e=>e.kind==='Black update'&&e.date==='2026-04-23'));
assert.equal(annual.events.length,8);assert.equal(annual.workshops.length,4);
assert.ok(annual.events.some(e=>e.id==='miami'&&e.date.startsWith('2026-05')));
assert.equal(podcast.episodes.filter(e=>e.inPeriod).length,13);
assert.equal(podcast.episodes.filter(e=>e.date<'2026-07-01'&&e.inPeriod).length,5,'H1 cohort conversations belong in the annual edition');
assert.equal(data.perks.filter(p=>p.date<'2026-07-01').length,7);
assert.equal(data.teams.flatMap(t=>t.wins).filter(w=>w.date<'2026-07-01').length,additions.teamWins.filter(w=>w.date<'2026-07-01').length);
const payments=data.rollups.find(r=>r.id==='payments');
assert.ok(payments.basis.includes('July–October'),'Partial-year payment coverage must remain explicit');
assert.ok(!/X-Amz-|Security-Token|Bearer\s/i.test(JSON.stringify(annual)));
console.log(JSON.stringify({verified:true,months:12,annualEntries:annual.entries.length,earlyPartnerAnnouncements:7,earlyTeamMilestones:additions.teamWins.filter(w=>w.date<'2026-07-01').length,interviews:13,yearEndClosed:false}));
