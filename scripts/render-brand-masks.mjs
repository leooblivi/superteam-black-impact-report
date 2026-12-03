import fs from 'node:fs';
import {Resvg} from '@resvg/resvg-js';
const brands=JSON.parse(fs.readFileSync('app/brand-assets.json'));
fs.mkdirSync('.logo-work/masks',{recursive:true});
for(const b of Object.values(brands)){
 const png=new Resvg(fs.readFileSync('public'+b.light),{fitTo:{mode:'width',value:800}}).render().asPng();
 fs.writeFileSync(`.logo-work/masks/${b.id}.png`,png);
}
console.log(`Rendered ${Object.keys(brands).length} transparent vector masks for motion production.`);
