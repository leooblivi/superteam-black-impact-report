import fs from 'node:fs';

const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const write=(file,value)=>fs.writeFileSync(file,JSON.stringify(value,null,2)+'\n');
const d=read('app/impact-data.json');
const a=read('research/annual-additions.json');
const p=read('app/index-podcast-data.json');
const unique=(rows,key)=>[...new Map(rows.map(row=>[key(row),row])).values()];
const inPeriod=date=>date>=a.start&&date<=a.asOf;
for(const team of a.teams||[])if(!d.teams.some(t=>t.id===team.id))d.teams.push(team);
d.teams.sort((x,y)=>x.name.localeCompare(y.name));
for(const team of d.teams){
  team.wins=unique([...team.wins,...a.teamWins.filter(w=>w.teamId===team.id)],w=>w.id).sort((x,y)=>y.date.localeCompare(x.date));
  team.metrics=unique([...team.metrics,...team.wins.flatMap(w=>w.metrics)],m=>m.id);
}
d.start=a.start;d.end=a.end;d.updated=a.asOf;d.asOf=a.asOf;
d.periodLabel='2026 · Year to date';d.reportStatus=a.status;
d.metrics=d.teams.flatMap(t=>t.metrics);
d.perks=unique([...d.perks,...a.perks],r=>r.source).sort((x,y)=>y.date.localeCompare(x.date));
d.program.originalPostInventory=unique([...d.program.originalPostInventory,...a.posts],r=>r.postId).sort((x,y)=>x.date.localeCompare(y.date));
d.program.events=unique([...d.program.events,...a.posts.map(r=>({...r,id:'annual-post-'+r.postId}))],r=>r.source);
d.program.start=a.start;d.program.end=a.end;
d.program.period='2026 year to date';d.program.reviewed=a.asOf;
d.program.coverage='Partial annual source review; missing records are not evidence of zero activity.';
d.program.coverageDates={...d.program.coverageDates,requestedStart:a.start,requestedEnd:a.asOf,earliestInWindow:d.program.originalPostInventory[0].date,latestInWindow:d.program.originalPostInventory.at(-1).date,paginationOldestCrossed:a.publicLaunchDate,fullAccessiblePaginationTraversed:true};
d.program.counts={...d.program.counts,observedOriginalPosts:d.program.originalPostInventory.length,curatedEvents:d.program.events.length};
d.program.supportAnnouncements=d.perks;
d.program.limitations=unique([...(d.program.limitations||[]).filter(s=>!s.includes('July1')&&!s.includes('Q3 alone')), ...a.sourceReview.notes],s=>s);
const latest=(rows,key)=>[...rows.reduce((map,m)=>{const k=key(m),old=map.get(k);if(!old||m.asOf>old.asOf||(m.asOf===old.asOf&&m.amount>old.amount))map.set(k,m);return map},new Map()).values()];
const capital=latest(d.metrics.filter(m=>m.metricType==='capital_raised'&&m.periodType==='event'&&!m.isEstimated),m=>m.deduplicationKey||m.dedupeGroup||m.teamId+':'+m.asOf);
const capitalRollup=d.rollups.find(r=>r.id==='capital');
Object.assign(capitalRollup,{title:'Verified cohort funding',amount:capital.reduce((sum,m)=>sum+m.amount,0),basis:'Disclosed 2026 company investments',scope:capital.length+' verified funding events · Black’s fundraising role is shown separately',metrics:capital});
Object.assign(d.rollups.find(r=>r.id==='payments'),{title:'Reported payment volume',basis:'Verified July–October reporting intervals'});
d.rollups.find(r=>r.id==='trading').scope=d.rollups.find(r=>r.id==='trading').scope.replace('not unique or Jul–Nov-only volume','cumulative snapshots, not 2026-only trading volume');
for(const episode of p.episodes)episode.inPeriod=inPeriod(episode.date);
write('app/index-podcast-data.json',p);
const months=Array.from({length:12},(_,i)=>{
  const id='2026-'+String(i+1).padStart(2,'0');
  const teamWins=d.teams.reduce((n,t)=>n+t.wins.filter(w=>w.date.startsWith(id)).length,0);
  return {id,label:new Date(2026,i,1).toLocaleDateString('en-GB',{month:'short'}),teamWins,programPosts:d.program.originalPostInventory.filter(r=>r.date.startsWith(id)).length,perkUpdates:d.perks.filter(r=>r.date.startsWith(id)).length,reviewStatus:i===11?'in_progress':i<3?'limited_sources':'partial_sources'};
});
d.months=months;d.program.inventoryByMonth=Object.fromEntries(months.map(m=>[m.id,m.programPosts]));
write('app/impact-data.json',d);
const entries=unique([
  ...d.program.events.filter(r=>!['Social','Ecosystem'].includes(r.category)).map(r=>({id:r.id,date:r.date,title:r.title||r.category,summary:r.claim,kind:'Black update',source:r.source})),
  ...d.teams.flatMap(t=>t.wins.map(w=>({id:w.id,date:w.date,title:t.name+' · '+w.title,summary:w.summary,kind:'Team milestone',source:w.source,teamId:t.id}))),
  ...p.episodes.map(e=>({id:e.videoId,date:e.date,title:d.teams.find(t=>t.id===e.teamId).name+' · The Index Podcast',summary:e.date<a.publicLaunchDate?'Current-cohort interview published before Black’s public launch; included as company context.':e.topic,kind:'Cohort interview',source:e.url})),
  ...a.workshops.map(w=>({...w,summary:w.claim,kind:'Workshop'})),
  ...a.events.map(e=>({...e,kind:'IRL event',summary:'Explore the event story and photos.'})),
  ...a.perks.filter(r=>r.author!=='SuperteamBlack').map(r=>({...r,title:r.partner+' joins the support network',summary:r.claim,kind:'Partner update'}))
],r=>r.source+'|'+r.kind+'|'+r.date).filter(r=>inPeriod(r.date)).sort((x,y)=>x.date.localeCompare(y.date)||x.title.localeCompare(y.title));
write('app/annual-data.json',{year:a.year,start:a.start,end:a.end,asOf:a.asOf,status:a.status,publicLaunchDate:a.publicLaunchDate,months,entries,events:a.events,workshops:a.workshops,coverageNote:'2026 year-to-date edition, reviewed 3 December. Financial cards retain their stated reporting intervals.'});
const c=read('app/black-contributions.json');
for(const win of a.teamWins){
  if(c.wins[win.id])continue;
  const actionIds=Object.values(c.actions).filter(action=>action.teamId===win.teamId&&action.scope==='team').map(action=>action.id);
  c.wins[win.id]={teamId:win.teamId,actionIds,status:actionIds.length?'documented':'needs_confirmation'};
}
c.actions['totalis-launch-amplification']={id:'totalis-launch-amplification',teamId:'totalis',category:'Launch amplification',text:'Black operators Anh and Shek publicly shared Totalis’s Solana launch.',basis:'public_source',scope:'milestone',sources:[{url:'https://x.com/SaigonButcher/status/2059059881702007013',label:'Anh’s launch post',date:'2026-05-25'},{url:'https://x.com/shek_dev/status/2059242527547633733',label:'Shek’s launch post',date:'2026-05-26'}]};
c.wins['totalis-annual-yc-investment']={teamId:'totalis',actionIds:[],status:'needs_confirmation',detailRequest:'Investment preceded Black’s public launch. Do not infer fundraising assistance.'};
c.wins['totalis-annual-solana-launch']={teamId:'totalis',actionIds:['totalis-launch-amplification'],status:'documented'};
write('app/black-contributions.json',c);
console.log(JSON.stringify({annual:true,months:months.length,wins:d.teams.reduce((n,t)=>n+t.wins.length,0),posts:d.program.originalPostInventory.length,perks:d.perks.length,podcasts:p.episodes.filter(e=>e.inPeriod).length,capital:capitalRollup.amount}));
