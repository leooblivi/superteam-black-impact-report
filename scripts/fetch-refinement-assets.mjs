import fs from 'node:fs/promises';
const data=JSON.parse(await fs.readFile('app/index-podcast-data.json','utf8'));
await fs.mkdir('public/maps',{recursive:true});
await Promise.all([
 (async()=>{const r=await fetch('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson');if(!r.ok)throw Error('Map '+r.status);const g=await r.json();await fs.writeFile('public/maps/land-110m.json',JSON.stringify({type:g.type,features:g.features.map(f=>({type:f.type,geometry:f.geometry}))}));console.log('Natural Earth land downloaded');})(),
 ...data.episodes.map(async e=>{for(const size of ['maxresdefault','sddefault']){const r=await fetch(`https://i.ytimg.com/vi/${e.videoId}/${size}.jpg`);if(r.ok){await fs.writeFile('public'+e.poster,new Uint8Array(await r.arrayBuffer()));console.log(e.teamId,size);return;}}console.log(e.teamId,'kept existing thumbnail');})
]);
