import fs from 'node:fs';
let url='https://www.nitter.gq/SuperteamBlack?cursor=DAAHCgABHX%2D1GEA%5F%5F9gLAAIAAAATMjEwMDk3MTQxNjY2OTc4NjU0MAgAAwAAAAIAAA';
const pages=[];
for(let page=3;page<=14;page++){
  try{const r=await fetch(url,{signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('HTTP '+r.status);const html=await r.text();const file=`research/stb-nitter-page${page}.html`;fs.writeFileSync(file,html);const ids=[...html.matchAll(/href="\/SuperteamBlack\/status\/(\d+)/gi)].map(x=>x[1]);const dates=ids.map(id=>new Date(Number((BigInt(id)>>22n)+1288834974657n)).toISOString().slice(0,10));const min=dates.filter((_,i)=>ids[i]!=='2047331847584231894').sort()[0];pages.push({url,file,originalStatusIds:[...new Set(ids)],oldestDate:min});console.log(JSON.stringify({page,posts:new Set(ids).size,oldestDate:min}));const next=html.match(/<div class="show-more"><a href="([^"]+)"/);if(!next||min<'2026-07-01')break;const nextUrl=new URL(next[1].replaceAll('&amp;','&'),'https://www.nitter.gq').href;if(nextUrl===url)break;url=nextUrl;}catch(e){pages.push({url,error:e.message});console.log(e.message);break}
}
fs.writeFileSync('research/stb-pagination.json',JSON.stringify(pages,null,2));

