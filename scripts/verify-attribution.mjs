import fs from 'node:fs';
import assert from 'node:assert/strict';

const data=JSON.parse(fs.readFileSync('app/impact-data.json','utf8'));
const contributions=JSON.parse(fs.readFileSync('app/black-contributions.json','utf8'));
const wins=data.teams.flatMap(team=>team.wins.map(win=>({...win,teamId:team.id})));
const teams=new Set(data.teams.map(team=>team.id));
assert.deepEqual(Object.keys(contributions.wins).sort(),wins.map(win=>win.id).sort(),'Every milestone must have a contribution review, with no stale records');
const used=new Set();
for(const win of wins){
  const record=contributions.wins[win.id];
  assert.equal(record.teamId,win.teamId,'Contribution attached to the wrong company');
  assert.equal(new Set(record.actionIds).size,record.actionIds.length,'Repeated support action');
  assert.equal(record.status,record.actionIds.length?'documented':'needs_confirmation');
  for(const id of record.actionIds){
    const action=contributions.actions[id];
    assert.ok(action,`Unknown action ${id}`);
    assert.equal(action.teamId,win.teamId,'Cross-company attribution');
    used.add(id);
  }
}
for(const [id,action] of Object.entries(contributions.actions)){
  assert.equal(action.id,id);
  assert.ok(teams.has(action.teamId));
  assert.ok(used.has(id),'Orphan support action');
  assert.ok(action.text.trim());
  assert.ok(['team','milestone'].includes(action.scope),'Support scope must be explicit');
  assert.ok(['program_confirmation','public_source'].includes(action.basis));
  if(action.basis==='program_confirmation')assert.match(action.confirmedOn,/^\d{4}-\d{2}-\d{2}$/);
  else assert.ok(action.sources.length,'Public attribution needs evidence');
  for(const source of action.sources){
    assert.equal(new URL(source.url).protocol,'https:');
    assert.ok(source.label);
  }
  if(action.scope==='milestone')assert.equal(wins.filter(win=>contributions.wins[win.id].actionIds.includes(id)).length,1,'Milestone-specific support must not spread to other outcomes');
}
// Campaign and hiring confirmations are company-level context: the owner has
// not linked them to the monetary or product metrics in the existing wins.
assert.equal(contributions.actions['titan-seeker-support'].scope,'team');
assert.equal(contributions.actions['credible-hiring-support'].scope,'team');
assert.ok(!/X-Amz-|Security-Token|Bearer\s/i.test(JSON.stringify(contributions)),'Credentials in shipped attribution data');
const documented=wins.filter(win=>contributions.wins[win.id].actionIds.length).length;
console.log(JSON.stringify({verified:true,reviewed:wins.length,withDocumentedSupport:documented,needsConfirmation:wins.length-documented,actions:used.size}));
