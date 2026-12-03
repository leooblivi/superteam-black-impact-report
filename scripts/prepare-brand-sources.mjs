import fs from 'node:fs';
import path from 'node:path';
import {Resvg} from '@resvg/resvg-js';

const D=JSON.parse(fs.readFileSync('app/impact-data.json')),Q=JSON.parse(fs.readFileSync('app/q3-data.json'));
fs.mkdirSync('.logo-work',{recursive:true});
const brands=[{id:'superteam-black',name:'Superteam Black',group:'support',logo:'/brand/superteam-black-mark.svg'},...D.teams.map(t=>({...t,id:'team-'+t.id,entityId:t.id,group:'cohort',logo:Q.teams.find(q=>q.id===t.id)?.logo||t.logo})),...D.partners.map(p=>({...p,id:'partner-'+p.id,entityId:p.id,group:'perks'}))];
const unruggable=brands.find(b=>b.id==='team-unruggable');if(unruggable&&fs.existsSync('public/logos/official/unruggable.svg')){unruggable.logo='/logos/official/unruggable.svg';unruggable.officialSource='https://www.unruggable.io/logo.svg';}
const exportsPath='research/perks-figma-exports.json';
if(fs.existsSync(exportsPath))for(const p of JSON.parse(fs.readFileSync(exportsPath)).providers){const b=brands.find(b=>b.id==='partner-'+p.id);if(b)b.logo=p.source;}
const teamsPath='research/team-figma-exports.json';
if(fs.existsSync(teamsPath))for(const t of JSON.parse(fs.readFileSync(teamsPath)).teams){const b=brands.find(b=>b.id==='team-'+t.id);if(b)b.logo=t.source;}
for(const b of brands){
 if(!b.logo||!fs.existsSync('public'+b.logo))continue;
 b.source=b.logo;
 const source='public'+b.logo;
 if(path.extname(source).toLowerCase()==='.svg'){
  const png=new Resvg(fs.readFileSync(source),{fitTo:{mode:'width',value:1400},resourcesDir:path.dirname(path.resolve(source))}).render().asPng();
  b.analysisPath='.logo-work/'+b.id+'-source.png';fs.writeFileSync(b.analysisPath,png);
 }else b.analysisPath=source;
}
fs.writeFileSync('.logo-work/sources.json',JSON.stringify(brands,null,2));
console.log(`Prepared ${brands.filter(b=>b.analysisPath).length} official brand assets; ${brands.filter(b=>!b.analysisPath).length} remain unverified.`);
