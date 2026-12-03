import fs from 'node:fs';
import assert from 'node:assert/strict';
const d=JSON.parse(fs.readFileSync('app/impact-data.json','utf8'));
const e=JSON.parse(fs.readFileSync('app/directories-data.json','utf8'));
const annualAdditions=JSON.parse(fs.readFileSync('research/annual-additions.json','utf8'));
const inPeriod=s=>s>=d.start&&s<=(d.asOf||d.end);
assert.equal(d.teams.length,37+(annualAdditions.teams||[]).length);
assert.equal(new Set(d.teams.map(t=>t.id)).size,d.teams.length);
let wins=0;
for(const t of d.teams){assert.ok(t.logo||t.id==='all-perps'||t.logoStatus==='unavailable',`${t.name} logo`);if(t.logo)assert.ok(fs.existsSync('public'+t.logo),t.logo);for(const w of t.wins){wins++;assert.ok(inPeriod(w.date),w.id);assert.ok(w.source.startsWith('https://'),w.id);for(const m of w.metrics)assert.equal(m.asOf,w.date,`Metric attached to wrong dated win: ${m.id}`)}}
assert.equal(wins,63+annualAdditions.teamWins.length);
assert.equal(new Set(d.metrics.map(m=>m.id)).size,d.metrics.length);
for(const m of d.metrics){assert.ok(Number.isFinite(m.amount));assert.ok(inPeriod(m.asOf));assert.ok(m.source)}
assert.equal(d.rollups.find(r=>r.id==='capital').amount,7000000);
assert.equal(d.rollups.find(r=>r.id==='payments').amount,762800000);
for(const r of d.rollups){if(r.unit==='USD'){assert.equal(r.amount,r.metrics.reduce((n,m)=>n+m.amount,0));for(const m of r.metrics){assert.notEqual(m.environment,'devnet');assert.notEqual(m.unit,'TEST_USDC')}}}
const payments=d.rollups.find(r=>r.id==='payments').metrics;
for(const a of payments)for(const b of payments)if(a!==b&&a.teamId===b.teamId)assert.ok(a.periodEnd<b.periodStart||a.periodStart>b.periodEnd,'Overlapping payment periods');
assert.equal(d.program.originalPostInventory.length,76);
assert.equal(new Set(d.program.originalPostInventory.map(p=>p.postId||p.source)).size,76);
for(const p of d.program.originalPostInventory){assert.ok(inPeriod(p.date));const id=p.postId||p.source.match(/status\/(\d+)/)?.[1];if(id){const timestamp=Number((BigInt(id)>>22n)+1288834974657n);assert.equal(new Date(timestamp).toISOString().slice(0,10),p.date,'Post ID timestamp mismatch')}}
assert.equal(d.months.reduce((n,m)=>n+m.programPosts,0),76);
assert.equal(d.months.reduce((n,m)=>n+m.teamWins,0),wins);
for(const p of d.photos)assert.ok(fs.existsSync('public'+p.localPath),p.id);
for(const v of d.videos)assert.ok(fs.existsSync('public'+v.poster),v.id);
for(const p of d.partners)assert.ok(fs.existsSync('public'+p.logo),p.name);
for(const m of e.mentors)assert.ok(!m.portrait||fs.existsSync('public'+m.portrait),m.name+' portrait');
assert.ok(fs.existsSync('public'+e.artwork.path));
assert.ok(!/X-Amz-|Security-Token|Bearer\s/i.test(JSON.stringify(e)),'Signed credentials in shipped data');
console.log(JSON.stringify({verified:true,teams:d.teams.length,wins,metrics:d.metrics.length,posts:d.program.originalPostInventory.length,mentors:e.mentors.length,partners:d.partners.length}));

for(const path of ["/events/solana-summit-singapore.png","/events/singapore-photo-1.webp","/events/singapore-photo-2.webp"]) assert.ok(fs.existsSync("public"+path),path);

const mentions=JSON.parse(fs.readFileSync('app/shoutouts-data.json','utf8'));
assert.equal(new Set(mentions.map(p=>p.source)).size,mentions.length,'Duplicate mention source');
for(const p of mentions){assert.ok(inPeriod(p.date),p.source);const id=p.source.match(/status\/(\d+)/)?.[1];assert.ok(id,p.source);assert.equal(new Date(Number((BigInt(id)>>22n)+1288834974657n)).toISOString().slice(0,10),p.date,p.source);}
for(const path of ['/events/singapore-crowd-1.webp','/events/singapore-crowd-2.webp','/artwork/cohort-city-v5.png']) assert.ok(fs.existsSync('public'+path),path);
console.log('Verified '+mentions.length+' unique dated mention links and revision 5 assets.');

const buildings=JSON.parse(fs.readFileSync('app/city-buildings.json','utf8'));
assert.equal(Object.keys(buildings.buildings).length,31,'Preserve all approved city regions');
for(const id of Object.keys(buildings.buildings))assert.ok(d.teams.some(t=>t.id===id&&t.wins.length),'Mapped team must have verified wins');
for(const [id,polygon] of Object.entries(buildings.buildings)){assert.ok(polygon.length>=3,id);for(const [x,y] of polygon)assert.ok(x>=0&&y>=0&&x<=buildings.width&&y<=buildings.height,id+' silhouette outside artwork');}
for(const p of ['/artwork/cohort-neighborhood-v7-black.png','/artwork/cohort-neighborhood-v7-all-logos.png'])assert.ok(fs.existsSync('public'+p),p);
console.log('Verified31 building-to-project mappings and reveal artwork assets.');

const podcast=JSON.parse(fs.readFileSync('app/index-podcast-data.json','utf8'));
assert.equal(new Set(podcast.episodes.map(p=>p.videoId)).size,podcast.episodes.length,'Duplicate podcast video');
for(const p of podcast.episodes){assert.ok(d.teams.some(t=>t.id===p.teamId),'Podcast must match cohort: '+p.teamId);assert.match(p.videoId,/^[\w-]{11}$/);assert.equal(new URL(p.url).searchParams.get('v'),p.videoId);assert.equal(p.inPeriod,inPeriod(p.date),'Podcast date scope: '+p.teamId);assert.ok(fs.existsSync('public'+p.poster),p.poster);}
console.log('Verified '+podcast.episodes.filter(p=>p.inPeriod).length+' period podcast interviews and '+podcast.episodes.filter(p=>!p.inPeriod).length+' earlier interviews.');

// Publisher reposts must never inflate the unique film library.
const {mergeMedia,mediaKey}=await import('../app/media-records.mjs');
const social=JSON.parse(fs.readFileSync('app/social-media-data.json','utf8'));
const library=mergeMedia(d.videos,social.videos);
assert.equal(new Set(library.map(mediaKey)).size,library.length);
assert.equal(mergeMedia([d.videos[0]],[{...d.videos[0],id:'repost',source:'https://x.com/test/status/1'}]).length,1);
assert.ok(mergeMedia([d.videos[0]],[{...d.videos[0],source:'https://x.com/test/status/1'}])[0].relatedSources.includes('https://x.com/test/status/1'));
for(const video of social.videos){
 assert.ok(inPeriod(video.date));
 assert.equal(new Date(Number((BigInt(video.postId)>>22n)+1288834974657n)).toISOString().slice(0,10),video.date);
 assert.ok(fs.existsSync('public'+video.poster));
 assert.equal(new URL(video.playbackUrl).hostname,'video.twimg.com');
 assert.ok(video.channel==='creator'||video.channel==='team'||video.channel==='black'||video.channel==='ecosystem');
 for(const id of video.teamIds)assert.ok(d.teams.some(t=>t.id===id));
}
assert.ok(library.every((v,i)=>!i||library[i-1].date>=v.date));
console.log('Verified '+library.length+' unique films with publisher credits and local posters.');
