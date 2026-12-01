import fs from 'node:fs';
import path from 'node:path';
const d=JSON.parse(fs.readFileSync('research/stb-jul-nov.json','utf8'));
const output={photos:[],videos:[]};
const tasks=[...d.photos.map(p=>({...p,kind:'photos',downloadUrl:p.imageUrl})),...d.videos.map(v=>({...v,kind:'videos',downloadUrl:v.posterUrl}))];let i=0;
async function download(t){try{const r=await fetch(t.downloadUrl,{signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('HTTP '+r.status);const type=r.headers.get('content-type')||'';if(!type.startsWith('image/'))throw Error('Not an image');const b=Buffer.from(await r.arrayBuffer());const ext=type.includes('webp')?'webp':type.includes('png')?'png':'jpg';const localPath='/media/'+t.kind+'/'+t.id.replace(/[^a-z0-9-]/gi,'-')+'.'+ext;fs.mkdirSync(path.dirname('public'+localPath),{recursive:true});fs.writeFileSync('public'+localPath,b);output[t.kind].push({id:t.id,localPath,source:t.source,imageSource:t.downloadUrl,bytes:b.length,status:'downloaded'});}catch(e){output[t.kind].push({id:t.id,status:'failed',error:e.message});console.log(t.id+': '+e.message)}}
await Promise.all(Array.from({length:4},async()=>{while(i<tasks.length)await download(tasks[i++])}));
fs.writeFileSync('research/report-media-manifest.json',JSON.stringify(output,null,2)+'\n');
console.log(JSON.stringify({photos:output.photos.filter(p=>p.status==='downloaded').length,videoPosters:output.videos.filter(p=>p.status==='downloaded').length,failed:[...output.photos,...output.videos].filter(p=>p.status!=='downloaded').length}));
