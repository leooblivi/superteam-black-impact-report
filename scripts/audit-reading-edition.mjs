import fs from 'node:fs';
import assert from 'node:assert/strict';

for(const route of ['','impact2026','q32026report']){
 const candidates=route?[`out/${route}.html`,`out/${route}/index.html`]:['out/index.html'];
 const path=candidates.find(p=>fs.existsSync(p));
 assert.ok(path,`Missing exported report route ${route||'/'}`);
 const html=fs.readFileSync(path,'utf8'),hrefs=[...html.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(hrefs.filter(h=>/notion\.(com|so|site)/i.test(h)).length,0,`Notion hyperlink in ${path}`);
 assert.ok(!/Evidence reviewed|Reviewed 3 December/.test(html),`Review date copy in ${path}`);
 assert.ok(html.includes('$1M+'),'Cumulative redemption headline missing');
 assert.ok(html.includes('$12M'),'Available perks total missing');
 assert.ok(html.includes('Median Raise')&&html.includes('$1.65M'),'Median raise headline missing');
 console.log(JSON.stringify({route:route||'/',notionHyperlinks:0,reviewedCopy:false,redemption:'$1M+',availablePerks:'$12M',medianRaise:'$1.65M'}));
}
