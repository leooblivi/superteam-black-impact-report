import fs from 'node:fs';
import assert from 'node:assert/strict';
import {calculatePerkCapacity} from '../app/perk-capacity-math.mjs';
const model = JSON.parse(fs.readFileSync('app/perk-capacity-model.json','utf8'));
assert.equal(new Set([...model.free,...model.discounts].map(p=>p.provider)).size,15,'Do not duplicate providers across model groups');
for(const item of [...model.free,...model.discounts]) {
  assert.ok(item.amount===null || Number.isSafeInteger(item.amount)&&item.amount>=0,item.provider);
  assert.ok(item.source.startsWith('https://app.notion.com/'),item.provider);
}
assert.deepEqual(calculatePerkCapacity(model), {free:83700,discounts:13000,perTeam:96700,total:3577900});
const oneTeam = calculatePerkCapacity({...model,teamCount:1});
assert.equal(oneTeam.total,96700,'Savings are already calculated; do not multiply them by a discount rate again');
const twoBuilders = calculatePerkCapacity({...model,buildersPerTeam:2});
assert.equal(twoBuilders.perTeam-oneTeam.perTeam,500,'Only Elfa scales with the builder count');
assert.equal(twoBuilders.total,97200*37);
assert.ok(!/X-Amz-|Security-Token|Bearer\s/i.test(JSON.stringify(model)));
console.log('Verified typical perk model: $83,700 + $13,000 = $96,700/team; 37-team capacity $3,577,900.');
