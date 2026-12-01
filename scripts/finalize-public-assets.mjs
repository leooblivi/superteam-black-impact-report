import fs from 'node:fs';
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
for(const path of ['research/new-partner-logos.json','research/mentors-public.json']){
  const d=read(path);
  function sanitize(value){if(Array.isArray(value))return value.map(sanitize);if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).filter(([k,v])=>!(typeof v==='string'&&/X-Amz-|Security-Token/.test(v))).map(([k,v])=>[k,sanitize(v)]));return value;}
  if(!Array.isArray(d))d.status='complete_portraits_downloaded';
  fs.writeFileSync(path,JSON.stringify(sanitize(d),null,2)+'\n');
}
if(fs.existsSync('research/portrait-downloads-private.json'))fs.unlinkSync('research/portrait-downloads-private.json');
const q=read('app/impact-data.json');
const p=q.partners.find(p=>p.name==='Pando Infinity');if(p&&!p.logo){p.logo='/logos/partners/pando-outsourcing.svg';p.logoDark=false;}
fs.writeFileSync('app/impact-data.json',JSON.stringify(q,null,2)+'\n');
