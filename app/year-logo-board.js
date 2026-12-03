'use client';
import {useState} from 'react';
import {ArrowUpRight,Plus,Minus} from 'lucide-react';
import annual from './annual-data.json';
import D from './impact-data.json';
import Q from './q3-data.json';
import ReadingDetails,{publicHref} from './reading-details';
import BrandLogo from './brand-logo';

const entries=annual.entries.filter(e=>e.href!=='#event-unchained'&&!/unchained/i.test(e.title));
const brands=[...D.teams,...D.partners].sort((a,b)=>b.name.length-a.name.length);
const kindLabels={'Team milestone':'Milestone','Cohort interview':'The Index','Black update':'Black','Partner update':'New perk','Workshop':'Workshop','IRL event':'In real life'};
function identity(entry){const text=(entry.title+' '+(entry.partner||'')).toLowerCase(),brand=D.teams.find(t=>t.id===entry.teamId)||brands.find(b=>text.includes(b.name.toLowerCase()));if(brand)return {...brand,logo:Q.teams.find(t=>t.id===brand.id)?.logo||brand.logo};return {name:'Superteam Black',logo:'/brand/superteam-black-mark.svg',light:true};}
const records=entries.map(e=>({...e,brand:identity(e)}));
const day=date=>new Date(date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const amount=m=>(m.unit==='USD'?'$':'')+new Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1}).format(m.amount)+(['>','>='].includes(m.operator)?'+':'');

function EntryTile({entry,featured=false}){
 const href=publicHref(entry.href,entry.source),win=D.teams.find(t=>t.id===entry.teamId)?.wins.find(w=>w.id===entry.id),metric=win?.metrics.find(m=>m.useForHeadline!==false),title=entry.title.replace(entry.brand.name+' · ','');
 return <article className={'year-logo-tile'+(featured?' featured':'')}>
  <ReadingDetails label="Timeline entry details"><time>{day(entry.date)}</time><strong>{entry.title}</strong><p>{entry.summary}</p><small>{entry.kind}</small></ReadingDetails>
  <a className="year-tile-main" href={href||undefined} target={entry.href?undefined:'_blank'} rel={entry.href?undefined:'noreferrer'}>
   <span className={'year-tile-brand'+(entry.brand.light?' light':'')}><BrandLogo item={entry.brand}/></span>
   {featured&&metric&&<span className="year-tile-number"><b>{amount(metric)}</b><small>{metric.metricType.replaceAll('_',' ')}</small></span>}
   <span className="year-tile-copy"><span>{kindLabels[entry.kind]||entry.kind}</span><h4>{title}</h4><ArrowUpRight size={17}/></span>
  </a>
 </article>;
}

export default function YearLogoBoard({month,onMonthChange,query,kind}){
 const [expanded,setExpanded]=useState(false),items=records.filter(e=>(month==='all'||e.date.startsWith(month))&&(kind==='All activity'||e.kind===kind)&&`${e.title} ${e.summary||''}`.toLowerCase().includes(query.toLowerCase()));
 const label=month==='all'?'2026 timeline':new Date(month+'-01T12:00:00Z').toLocaleDateString('en-GB',{month:'long',timeZone:'UTC'});
 return <div className="year-logo-board city-timeline city-updates-board">
  <div className="year-month-rail" role="group" aria-label="Explore 2026 by month">{annual.months.map(m=>{const updates=records.filter(e=>e.date.startsWith(m.id)),logos=[...new Map(updates.map(e=>[e.brand.logo,e.brand])).values()].slice(0,1);return <button key={m.id} aria-pressed={month===m.id} className={month===m.id?'selected':''} onClick={()=>{onMonthChange(m.id);setExpanded(false)}} aria-controls="annual-month-results"><span className="year-month-top"><strong>{m.label}</strong><small>{updates.length||'—'}</small></span><span className="year-month-logos" aria-hidden="true">{logos.length?logos.map(b=><span className={b.light?'light':''} key={b.logo}><BrandLogo item={b} label={false}/></span>):<i/>}</span></button>})}</div>
  <div className="year-board-heading"><h3>{label}</h3>{month!=='all'&&<span>{String(annual.months.findIndex(m=>m.id===month)+1).padStart(2,'0')} / 12</span>}</div>
  <div id="annual-month-results" className="year-logo-entries" aria-live="polite">{(expanded?items:items.slice(0,5)).map((e,i)=><EntryTile key={month+'-'+e.id+'-'+e.kind} entry={e} featured={i===0}/>)}</div>
  {items.length>5&&<button className="button secondary year-board-expand" aria-expanded={expanded} aria-controls="annual-month-results" onClick={()=>setExpanded(v=>!v)}>{expanded?<Minus size={15}/>:<Plus size={15}/>} {expanded?'Show less':`All ${items.length} updates`}</button>}
 </div>;
}
