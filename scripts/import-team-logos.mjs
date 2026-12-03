// Map the owner's named Figma exports onto stable report team IDs.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const directory=process.argv[2];
if(!directory)throw new Error('Usage: node scripts/import-team-logos.mjs <export-directory>');
const aliases={Archer:'archer-exchange',Credible:'credible-finance',CFL:'crypto-fantasy-league-cfl',Flint:'flint-superis-labs',Hawkfi:'hawkfi',Joyride:'joyride-exchange','Jurassic Fi':'jurassic',Leaps:'leaps-finance',Melee:'melee-markets','Neutral Trade':'neutral-trade',OneArena:'one-arena',Solomon:'solomon-labs',Titan:'titan-exchange','Group 83':'unruggable','All Perps/supplied Ursa lockup':'all-perps','Energy Substantiation/white vector':'energy-substantiation'};
const data=JSON.parse(fs.readFileSync('app/impact-data.json'));
fs.mkdirSync('public/logos/teams-figma',{recursive:true});
const providers=[];
for(const filename of fs.readdirSync(directory,{recursive:true}).filter(f=>f.endsWith('.svg')).sort()){
 if(filename==='Rectangle 32.svg')continue; // Blank Figma background, not a logo.
 const name=filename.slice(0,-4),id=aliases[name]||name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
 const team=data.teams.find(t=>t.id===id);
 if(!team)throw new Error(`Unmapped team: ${filename}`);
 const svg=fs.readFileSync(path.join(directory,filename));
 if(/<script\b|<foreignObject\b|(?:href|xlink:href)\s*=\s*["']https?:/i.test(svg.toString()))throw new Error(`Unexpected active/external content: ${filename}`);
 const source=`/logos/teams-figma/${id}.svg`;
 fs.writeFileSync('public'+source,svg);
 providers.push({id,name:team.name,filename,source,sha256:crypto.createHash('sha256').update(svg).digest('hex')});
}
if(providers.length!==37||new Set(providers.map(r=>r.id)).size!==37)throw new Error('Expected 37 unique team exports');
fs.writeFileSync('research/team-figma-exports.json',JSON.stringify({source:'Owner-supplied Teams logo.zip',imported:'2026-12-03',excluded:['Rectangle 32.svg (blank background)'],notSupplied:data.teams.filter(t=>!providers.some(r=>r.id===t.id)).map(t=>({id:t.id,name:t.name})),teams:providers},null,2)+'\n');
console.log(`Imported ${providers.length} team exports; retained existing logos for Decharge and Rekt.`);
