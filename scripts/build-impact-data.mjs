import fs from 'node:fs';
// Annual updates preserve the curated dataset and stable milestone IDs.
if(fs.existsSync('research/annual-additions.json')){await import('./build-annual-data.mjs');process.exit(0);}
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const base=read('app/q3-data.json');
const roster=[...read('research/teams-a-jul-nov.json').teams,...read('research/teams-b-jul-nov.json').teams];
const avatars=read('research/twitter-logo-manifest.json').teams;
const program=read('research/stb-jul-nov.json');
const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const inPeriod=d=>d&&d>='2026-07-01'&&d<='2026-11-25';
const categorize=w=>{const s=(w.title+' '+w.summary).toLowerCase();if(/raised|capital raise|strategic round|fundrais/.test(s))return 'Funding';if(/volume|holders|users|active|revenue|tvl|liquidity|supply|settled|sales/.test(s))return 'Traction';if(/partner|integration|joined|seeker|monitoring/.test(s))return 'Partnership';if(/paper|research|published.*results/.test(s))return 'Research';return 'Product'};
function metric(m,t,w){const amount=Number(m.amount??m.value);if(!Number.isFinite(amount)||amount<0)return null;const periodType=m.periodLabel==='quarterly'?'quarterly':m.periodType||'as_of';return {...m,id:slug(t.id+'-'+(m.metricType||m.type)+'-'+(m.entity||t.name)+'-'+periodType+'-'+(m.periodStart||'')+'-'+(m.asOf||w?.eventDate||w?.date)),teamId:t.id,teamName:t.name,entity:m.entity||t.name,amount,metricType:m.metricType||m.type,unit:m.unit||'USD',periodType,asOf:m.asOf||w?.eventDate||w?.date,source:m.sourceUrl||m.source||w?.sourceUrl||w?.source,evidence:w?.corroboratingUrl||w?.evidenceUrl||w?.supportingUrl||null}}
const teams=base.teams.map(t=>{const r=roster.find(x=>(x.name||x.team)===t.name);const avatar=avatars.find(a=>a.name===t.name&&a.status==='downloaded');const input=r?.wins||r?.q3Wins||[];const records=input.filter(w=>inPeriod(w.eventDate||w.date)&&!['scheduled','unverified','outside_period','outside_quarter','status_change'].includes(w.status)&&w.kind!=='status_change');
const wins=records.map((w,i)=>{const d=w.eventDate||w.date,source=w.sourceUrl||w.source;const old=t.wins.find(x=>x.date===d&&x.source===source);const title=w.title.replaceAll(/(\d)(September|October|November|July|August)/g,'$1 $2');return {id:t.id+'-win-'+i,title,summary:w.summary||w.claim,date:d,publishedDate:w.publishedDate||d,source,evidence:w.supportingUrl||w.evidenceUrl||w.corroboratingUrl||old?.evidence||null,sourceAccess:w.sourceAccess||w.verification||old?.sourceAccess||null,category:w.category||categorize(w),metrics:(w.metrics||[]).map(m=>metric(m,t,w)).filter(Boolean),status:'documented',datePrecision:w.datePrecision||null}}).sort((a,b)=>b.date.localeCompare(a.date));
const allMetrics=[...(r?.metrics||[]).map(m=>metric(m,t)),...wins.flatMap(w=>w.metrics)].filter(m=>m&&inPeriod(m.asOf)&&m.source);
const metrics=[...new Map(allMetrics.map(m=>[m.id,m])).values()];
for(const w of wins){for(const m of metrics.filter(m=>m.asOf===w.date)){if(!w.metrics.some(x=>x.id===m.id))w.metrics.push(m)}}
return {...t,logo:avatar?.localPath||t.logo,logoSource:avatar?.profileSource||t.profileSource,logoFromTwitter:!!avatar,website:r?.website||t.website,twitter:r?.x||t.twitter,wins,metrics,reviewStatus:r?.extendedReview||r?.researchStatus||'reviewed',latest:{text:r?.latestContext||t.latest?.text,source:r?.latestContextSource||t.latest?.source},researchNotes:r?.notes||[],photos:r?.photos||[]}});
// Keep factual profile context; editorial warnings belong in methodology.
const cleanLatest={
 'Cesto':'One-click noncustodial baskets across crypto, tokenized equities and yield strategies.',
 'Solomon Labs':'USDv is publicly available on Solana with onchain monitoring by Blockaid.',
 'Titan Exchange':'Titan Pro is live with customizable layouts and conditional orders.',
 'Totalis':'The current product supports Hyperliquid HIP-4 prediction markets.',
 'Spout':'A stock-backed borrowing and lending product with a testnet beta and an announced strategic round.',
 'watch.fun':'Collectible watch drops and authenticated physical-asset distribution.',
 'Melee Markets':'Permissionless prediction markets with a public PMM litepaper and a test-money beta.'};
for(const t of teams)if(cleanLatest[t.name])t.latest.text=cleanLatest[t.name];
const allMetrics=teams.flatMap(t=>t.metrics);
const latestBy=(rows,key)=>[...rows.reduce((map,m)=>{const k=key(m),p=map.get(k);if(!p||m.asOf>p.asOf||(m.asOf===p.asOf&&m.amount>p.amount))map.set(k,m);return map},new Map()).values()];
const capital=latestBy(allMetrics.filter(m=>m.metricType==='capital_raised'&&m.periodType==='event'&&!m.isEstimated),m=>m.deduplicationKey||m.dedupeGroup||m.teamId+':'+m.asOf);
const trading=latestBy(allMetrics.filter(m=>m.metricType==='trading_volume'&&m.periodType==='cumulative'&&m.useForHeadline!==false&&m.environment!=='devnet'&&!m.excludeFromRealMoneyVolume&&m.unit==='USD'),m=>m.dedupeGroup||m.deduplicationKey||m.entity);
// Explicit, non-overlapping dated payment periods. Cumulative balances and July-only duplicate are excluded.
const payments=allMetrics.filter(m=>m.metricType==='payment_volume'&&['monthly','quarterly'].includes(m.periodType)&&m.periodStart&&m.periodEnd).sort((a,b)=>a.periodStart.localeCompare(b.periodStart)||b.periodEnd.localeCompare(a.periodEnd));
const paymentPeriods=[];for(const m of payments){if(!paymentPeriods.some(p=>p.teamId===m.teamId&&p.periodStart<=m.periodEnd&&p.periodEnd>=m.periodStart))paymentPeriods.push(m)}
const users=latestBy(allMetrics.filter(m=>['daily_active_users','users','registered_users','traders','token_holders'].includes(m.metricType)&&m.environment!=='devnet'),m=>m.teamId+':'+m.metricType).sort((a,b)=>b.amount-a.amount);
const rollups=[
 {id:'capital',title:'Capital raised',amount:capital.reduce((s,m)=>s+m.amount,0),unit:'USD',basis:'Disclosed corporate rounds in this period',scope:capital.length+' funding events · project token sales excluded',metrics:capital},
 {id:'payments',title:'Payment volume',amount:paymentPeriods.reduce((s,m)=>s+m.amount,0),unit:'USD',basis:'Non-overlapping reported payment periods',scope:paymentPeriods.map(m=>m.teamName+' '+m.periodStart.slice(5,7)+'–'+m.periodEnd.slice(5,7)).join(' · '),metrics:paymentPeriods},
 {id:'trading',title:'Trading volume snapshots',amount:trading.reduce((s,m)=>s+m.amount,0),unit:'USD',basis:'Gross sum of latest cumulative product counters',scope:'Across '+trading.length+' products · trades may overlap · not unique or Jul–Nov-only volume',metrics:trading},
 {id:'audience',title:'Users & holders',amount:users.length,unit:'measures',basis:'Separate measures, shown without summing people',scope:'DAU, registered users and holders are distinct',metrics:users}
];
const downloadManifest=fs.existsSync('research/report-media-manifest.json')?read('research/report-media-manifest.json'):{};
const photos=(program.photos||[]).map(p=>({...p,localPath:downloadManifest.photos?.find(x=>x.id===p.id)?.localPath||null}));
const videos=(program.videos||[]).map(v=>({...v,poster:downloadManifest.videos?.find(x=>x.id===v.id)?.localPath||v.posterUrl}));
const events=program.events.filter(e=>inPeriod(e.date));
const perks=(program.supportAnnouncements||[]).map(p=>{const e=events.find(e=>e.source===p.source);return {...e,...p,id:e?.id||slug(p.partner+'-'+p.date),title:e?.title||p.partner+' support',claim:p.benefit,entities:e?.entities||[p.partner]}});
const inventory=(program.originalPostInventory||events).filter(e=>inPeriod(e.date));
const months=Array.from({length:5},(_,i)=>{const id='2026-'+String(i+7).padStart(2,'0');return {id,label:['Jul','Aug','Sep','Oct','Nov'][i],teamWins:teams.reduce((s,t)=>s+t.wins.filter(w=>w.date.startsWith(id)).length,0),programPosts:inventory.filter(e=>e.date.startsWith(id)).length}});
const data={start:'2026-07-01',end:'2026-11-25',updated:'2026-11-25',periodLabel:'1 July–25 November 2026',rosterSource:base.rosterSource,teams,partners:base.partners,program:{...program,events},perks,videos,photos,metrics:allMetrics,rollups,months};
fs.writeFileSync('app/impact-data.json',JSON.stringify(data,null,2)+'\n');
console.log(JSON.stringify({teams:teams.length,teamsWithWins:teams.filter(t=>t.wins.length).length,wins:teams.reduce((s,t)=>s+t.wins.length,0),metrics:allMetrics.length,program:events.length,videos:videos.length,photos:photos.length,twitterLogos:teams.filter(t=>t.logoFromTwitter).length,rollups:rollups.map(r=>({id:r.id,amount:r.amount,measures:r.metrics.length}))}));
