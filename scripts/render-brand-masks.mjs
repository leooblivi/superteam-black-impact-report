import fs from 'node:fs';
import {Resvg} from '@resvg/resvg-js';
const brands=JSON.parse(fs.readFileSync('app/brand-assets.json'));
const group=process.argv.find(arg=>arg.startsWith('--group='))?.split('=')[1];
const id=process.argv.find(arg=>arg.startsWith('--id='))?.split('=')[1];
const selected=Object.values(brands).filter(b=>(!group||b.group===group)&&(!id||b.id===id));
fs.mkdirSync('.logo-work/masks',{recursive:true});
for(const b of selected){
 const png=new Resvg(fs.readFileSync('public'+b.light),{fitTo:{mode:'width',value:800}}).render().asPng();
 fs.writeFileSync(`.logo-work/masks/${b.id}.png`,png);
}
console.log(`Rendered ${selected.length} transparent vector masks for motion production.`);
