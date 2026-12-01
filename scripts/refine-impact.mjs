import fs from 'node:fs';
const file='app/impact-data.json',d=JSON.parse(fs.readFileSync(file,'utf8'));
const latest={
 'Neutral Trade':'Neutral Autopilot reported $4.2M TVL on 2 October. The current platform includes managed quantitative vaults and an expanded marketplace.',
 'Omnipair':'The Solana mainnet product reported $10M cumulative volume, 79 markets and 550+ daily traders on 10 October.',
 'One Arena':'One Arena offers physical trading-card packs, collection tools and multiplayer games. Its September profile reported $2M sales and 10K+ games over its first three months, including possible pre-July activity.',
 'Oro':'Oro reported 10K+ GOLD holders on 11 September. It continues to develop tokenized-gold products.',
 'Rekt':'The rebuilt Rekt trading arcade launched on 13 November, combining leveraged trading, prediction markets and social competition.',
 'Stardotfun':'Star reported $284K committed by 134 participants in the DualMint PLAY raise, which closed on 8 October.',
 'Zynta':'Zynta provides stablecoin settlement and payment infrastructure. Its undated homepage reports $1B+ processed; that figure is kept out of the dated period totals.',
 'Lootgo':'LootGO operates a mobile exploration game with crypto rewards and partner campaigns.',
 'SendAI':'SendAI builds Suzi and the Solana Agent Kit. Undated Suzi usage counters are not treated as new period milestones.',
 'SagaPad':'SagaPad operates a launchpad for token sales and community fundraising.'
};
for(const t of d.teams){if(latest[t.name])t.latest.text=latest[t.name];if(t.name==='Titan Exchange')t.latest.source='https://x.com/Titan_Exchange/status/2095167528049971267';for(const w of t.wins){if(t.name==='Dabba'){w.publishedDate=null;w.datePrecision='snapshot_as_of'}if(w.source?.includes('x.com/')&&!w.sourceAccess&&w.evidence)w.sourceAccess='Original X permalink retained. The readable announcement was checked through the linked public coverage or mirror; the post timestamp was validated.';if(t.name==='One Arena'&&w.metrics.length&&!w.summary.includes('June'))w.summary+=' Its first three months may include June; these are not July–November-only counters.';if(t.name==='Solomon Labs'&&w.metrics.some(m=>m.metricType==='trading_volume'))w.sourceAccess=(w.sourceAccess||'')+' The trading-volume reporting interval is not explicit; retained as a cumulative snapshot, not October-only volume.';w.summary=w.summary?.replace(/\b(up|down|by|across|at|over|under|from|for)(?=[\d$])/gi,'$1 ').replace(/\bDual Mint\b/g,'DualMint').replace(/\bLoot GO\b/g,'LootGO').replace(/\bSaga Pad\b/g,'SagaPad').replace(/\bSend AI\b/g,'SendAI');}}
fs.writeFileSync(file,JSON.stringify(d,null,2)+'\n');
let app=fs.readFileSync('app/impact.js','utf8');
app=app.replace("(m.unit==='%'?'%':'')","(m.unit==='%'?'%':m.unit==='TEST_USDC'?' test USDC':'')");
app=app.replace("const label=primary?metricValue(primary):team.wins.length+' milestones';","const label=primary?metricValue(primary)+(primary.environment==='devnet'?' test':''):team.wins.length+' milestones';");
app=app.replace("{w.publishedDate!==w.date&&<small", "{w.publishedDate&&w.publishedDate!==w.date&&<small");
app=app.replace('Cumulative trading volumes use the latest dated snapshot per product. These snapshots can include activity before July and are not incremental Jul–Nov volume.','Cumulative trading volumes use the latest dated snapshot per product. They can include pre-July activity, and the same trade may appear in multiple product counters; the sum is not unique economic volume.');
app=app.replace('They are not added into one “impact value”. Latest cumulative balances replace earlier balances for the same product; overlapping time periods are not added twice.','They are not added into one “impact value”. Latest cumulative balances replace earlier balances for the same product; overlapping payment periods are not added twice. Trades can overlap between different product counters.');
app=app.replaceAll('{D.program.events.length} original STB posts','{D.program.originalPostInventory.length} original STB posts');
app=app.replaceAll('STB post inventory · {D.program.events.length} records','STB post inventory · {D.program.originalPostInventory.length} records');
app=app.replace('[...D.program.events].sort((a,b)=>b.date.localeCompare(a.date)).map(e=>','[...D.program.originalPostInventory].sort((a,b)=>b.date.localeCompare(a.date)).map(e=>');
app=app.replace('<article key={e.id}><time>{date(e.date)}</time><div><h4>{e.title}</h4>','<article key={e.postId||e.id}><time>{date(e.date)}</time><div><h4>{e.title||e.category}</h4>');
fs.writeFileSync('app/impact.js',app);
