'use client';
import {useState} from 'react';
import {ArrowUpRight,Plus,Minus,Rocket,Headphones,Handshake,CalendarDays,Layers} from 'lucide-react';
import annual from './annual-data.json';
import ReadingDetails,{publicHref} from './reading-details';

const entries=annual.entries.filter(e=>e.href!=='#event-unchained'&&!/unchained/i.test(e.title));
const day=date=>new Date(date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const icons={'Team milestone':Rocket,'Podcast':Headphones,'Event':CalendarDays,'Partner update':Handshake};
export default function YearInView(){
 const [month,setMonth]=useState('2026-04'),[expanded,setExpanded]=useState(false),items=entries.filter(e=>e.date.startsWith(month));
 const label=new Date(month+'-01T12:00:00Z').toLocaleDateString('en-GB',{month:'long',timeZone:'UTC'});
 return <section className="section annual-review reading-year" id="year"><div className="section-heading"><div><span className="eyebrow">2026</span><h2>The year in view.</h2></div><ReadingDetails label="About this timeline"><p>Monthly totals count documented milestones, conversations and events. Empty months do not imply no activity.</p><p>Black launched publicly on 23 April. Earlier cohort interviews provide company context.</p></ReadingDetails></div>
  <div className="annual-months" role="group" aria-label="Explore 2026 by month">{annual.months.map(m=>{const count=entries.filter(e=>e.date.startsWith(m.id)).length;return <button key={m.id} aria-pressed={month===m.id} onClick={()=>{setMonth(m.id);setExpanded(false)}} className={month===m.id?'selected':''} aria-controls="annual-month-results"><strong>{m.label}</strong>{count>0&&<span className="month-entry-count">{count}</span>}</button>})}</div>
  <div className="annual-month-heading"><h3>{label}</h3></div>
  <div id="annual-month-results" className="annual-entries" aria-live="polite">{(expanded?items:items.slice(0,6)).map(e=>{const Icon=icons[e.kind]||Layers,href=publicHref(e.href,e.source);return <article key={e.id+'-'+e.kind}><span className="annual-entry-icon" aria-hidden="true"><Icon size={21}/></span><div><h4>{href?<a href={href} target={e.href?undefined:'_blank'} rel={e.href?undefined:'noreferrer'}>{e.title}<ArrowUpRight size={14}/></a>:e.title}</h4></div><ReadingDetails label="Timeline entry details"><time>{day(e.date)}</time><strong>{e.title}</strong><p>{e.summary}</p><small>{e.kind}</small></ReadingDetails></article>})}</div>
  {items.length>6&&<button className="annual-expand button secondary" aria-expanded={expanded} aria-controls="annual-month-results" onClick={()=>setExpanded(v=>!v)}>{expanded?<Minus size={16}/>:<Plus size={16}/>} {expanded?'Show less':`All ${items.length} updates`}</button>}
 </section>;
}
