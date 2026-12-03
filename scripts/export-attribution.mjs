import fs from 'node:fs';

const data=JSON.parse(fs.readFileSync('app/impact-data.json','utf8'));
const contributions=JSON.parse(fs.readFileSync('app/black-contributions.json','utf8'));
const rows=[['Team','Milestone ID','Date','Milestone','Current status','Black contribution','Scope','Basis','Evidence','Detail needed']];
for(const team of data.teams)for(const win of team.wins){
  const record=contributions.wins[win.id];
  const actions=record.actionIds.map(id=>contributions.actions[id]);
  rows.push([team.name,win.id,win.date,win.title,record.status,actions.map(a=>a.text).join(' | '),actions.map(a=>a.scope).join(' | '),actions.map(a=>a.basis).join(' | '),actions.flatMap(a=>a.sources.map(s=>s.url)).join(' | '),record.detailRequest||(actions.length?'Confirm any milestone-specific action, date, owner and evidence.':'What did Black specifically do to support this milestone?')]);
}
const csv=rows.map(row=>row.map(value=>'"'+String(value).replaceAll('"','""')+'"').join(',')).join('\n')+'\n';
fs.writeFileSync('research/win-attribution-review.csv',csv);
console.log(`Exported ${rows.length-1} milestones for contribution review.`);
