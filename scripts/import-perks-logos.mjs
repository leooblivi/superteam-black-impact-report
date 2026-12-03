// Import the owner's Figma exports without rewriting their SVG artwork.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const sourceDirectory=process.argv[2];
if(!sourceDirectory)throw new Error('Usage: node scripts/import-perks-logos.mjs <export-directory>');
const aliases={Birdeye:'birdeye-data-services',Exo:'exo-technologies','Li.fi':'lifi','ST Talent':'superteamtalent','CD Security':'cdsecurity','Magic block':'magicblock',TheSense:'the-sense'};
const data=JSON.parse(fs.readFileSync('app/impact-data.json'));
const directory='public/logos/perks-figma';
fs.mkdirSync(directory,{recursive:true});
const records=[];
for(const filename of fs.readdirSync(sourceDirectory).filter(f=>f.endsWith('.svg')).sort()){
 if(filename==='outlaw_full_white 1.svg')continue; // Same Outlaw mark, already in Outlaw.svg.
 const name=filename.slice(0,-4),id=aliases[name]||name.toLowerCase().replaceAll(' ','-');
 const provider=data.partners.find(p=>p.id===id);
 if(!provider)throw new Error(`Unmapped provider: ${filename}`);
 const svg=fs.readFileSync(path.join(sourceDirectory,filename));
 if(/<script\b|<foreignObject\b|(?:href|xlink:href)\s*=\s*["']https?:/i.test(svg.toString()))throw new Error(`Unexpected active/external content: ${filename}`);
 fs.writeFileSync(`${directory}/${id}.svg`,svg);
 records.push({id,name:provider.name,filename,source:`/logos/perks-figma/${id}.svg`,sha256:crypto.createHash('sha256').update(svg).digest('hex')});
}
if(records.length!==41||new Set(records.map(r=>r.id)).size!==41)throw new Error('Expected 41 unique provider exports');
fs.writeFileSync('research/perks-figma-exports.json',JSON.stringify({source:'Owner-supplied Figma exports, Teams logo',imported:'2026-12-03',excluded:['outlaw_full_white 1.svg (duplicate Outlaw)'],notSupplied:data.partners.filter(p=>!records.some(r=>r.id===p.id)).map(p=>({id:p.id,name:p.name})),providers:records},null,2)+'\n');
console.log(`Imported ${records.length} provider exports.`);
