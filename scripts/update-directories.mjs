import fs from 'node:fs';
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const D=read('app/impact-data.json');
const corrections=read('research/corrected-avatar-downloads.json');
const manifest=read('research/twitter-logo-manifest.json');
for(const c of corrections){const t=D.teams.find(t=>t.name===c.name);if(t){t.logo=c.localPath;t.logoSource=c.sourceUrl;t.twitter=c.sourceUrl;}const a=manifest.teams.find(a=>a.name===c.name);if(a)Object.assign(a,{imageSource:c.url,profileSource:c.sourceUrl,handle:c.handle,readableSource:c.readableSource,verification:c.verification});}
const arena=D.teams.find(t=>t.id==='one-arena');arena.logo='/logos/teams/one-arena.png';arena.logoShape='wordmark';
fs.writeFileSync('research/twitter-logo-manifest.json',JSON.stringify(manifest,null,2)+'\n');
const mentors=read('research/mentors-public.json');
const newPartners=fs.existsSync('research/new-partner-logos.json')?read('research/new-partner-logos.json'):[];
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'').replace('pandoutsourcing','pandofinity').replace('pandooutsourcing','pandofinity').replace('pandoinfinity','pandofinity');
const partners=mentors.perksCatalog.entries.map(p=>{const old=D.partners.find(x=>norm(x.name)===norm(p.name)),added=newPartners.find(x=>x.name===p.name);return {...old,id:old?.id||norm(p.name),name:p.name==='Pando Outsourcing'?'Pando Infinity':p.name,logo:old?.logo||added?.localPath,logoDark:old?.logoDark||!!added,source:p.source,status:p.status};});
D.partners=partners;
const E={mentorSource:mentors.mentorDirectory,mentorTotal:mentors.directoryNamedMentors,mentors:mentors.mentors.map(m=>({id:m.id,name:m.name,role:m.role,org:m.org,source:m.source,x:m.x,portrait:m.portraitLocal,expertise:m.expertise})),perksCatalog:mentors.perksCatalog,artwork:{path:'/artwork/cohort-city-pinterest.jpg',source:'https://www.pinterest.com/pin/351351208439504534/',credit:'Artwork via Pinterest',references:['https://www.pinterest.com/pin/618330223810680156/','https://www.pinterest.com/pin/731553533264558737/']}};
E.creditSubtotal=read('research/credit-subtotal.json');
if(fs.existsSync('research/city-art-v3.json')){const a=read('research/city-art-v3.json');E.artwork={path:a.asset,source:a.sourcePin,credit:'Pixtera Art reference, AI-extended panorama',promptRecord:'research/city-art-v3.json'};}
E.perksCatalog.entries=E.perksCatalog.entries.map(({name,source,status,type,category,summary})=>({name,source,status,type,category,summary}));
if(fs.existsSync('research/event-branding.json'))E.event=read('research/event-branding.json');
fs.writeFileSync('app/directories-data.json',JSON.stringify(E,null,2)+'\n');
fs.writeFileSync('app/impact-data.json',JSON.stringify(D,null,2)+'\n');
console.log('Updated verified logos, mentors, catalog and artwork attribution.');
