import fs from 'node:fs';
import path from 'node:path';
const roster=JSON.parse(fs.readFileSync('app/q3-data.json','utf8')).teams;
const results=[];let index=0;
fs.mkdirSync('public/logos/twitter',{recursive:true});
async function refresh(t){
  const handle=t.twitter?.split('/').filter(Boolean).at(-1)?.replace(/[,\s]+$/,'');
  if(!handle){results.push({name:t.name,status:'missing_account'});return}
  let url=null,source=null;
  for(const origin of ['https://twiscan.com/en/x/','https://www.nitter.gq/']){
    try{const u=origin+handle;const r=await fetch(u,{signal:AbortSignal.timeout(15000)});if(!r.ok)continue;const html=await r.text();const images=[...html.matchAll(/https:\/\/pbs\.twimg\.com\/profile_images\/[^\s"<>]+/g)].map(m=>m[0].replaceAll('&amp;','&'));url=images[0];if(url){source=u;break}}catch{}
  }
  if(!url){results.push({name:t.name,handle,status:'unresolved'});return}
  try{const r=await fetch(url,{signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('HTTP '+r.status);const b=Buffer.from(await r.arrayBuffer());const type=r.headers.get('content-type')||'';if(!type.startsWith('image/'))throw Error('Not image');const ext=type.includes('png')?'png':type.includes('webp')?'webp':'jpg';const localPath='/logos/twitter/'+t.id+'.'+ext;fs.writeFileSync('public'+localPath,b);results.push({name:t.name,handle,status:'downloaded',localPath,imageSource:url,profileSource:'https://x.com/'+handle,readableSource:source,checked:'2026-11-25',bytes:b.length});}catch(e){results.push({name:t.name,handle,status:'download_failed',error:e.message})}
  fs.writeFileSync('research/twitter-logo-manifest.json',JSON.stringify({checked:'2026-11-25',rendering:'Original profile images rendered in grayscale; original pixels retained.',teams:results},null,2));
}
await Promise.all(Array.from({length:4},async()=>{while(index<roster.length)await refresh(roster[index++])}));
fs.writeFileSync('research/twitter-logo-manifest.json',JSON.stringify({checked:'2026-11-25',rendering:'Original profile images rendered in grayscale; original pixels retained.',teams:results},null,2));
console.log(JSON.stringify({downloaded:results.filter(r=>r.status==='downloaded').length,total:results.length,unresolved:results.filter(r=>r.status!=='downloaded').map(r=>r.name)}));
