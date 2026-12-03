'use client';
import {useState} from 'react';
import {ExternalLink,Plus,Minus} from 'lucide-react';
import annual from './annual-data.json';
import BlackContribution from './black-contribution';

const day=date=>new Date(date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
export default function AnnualReview(){
  const [month,setMonth]=useState('2026-04'),[expanded,setExpanded]=useState(false);
  const items=annual.entries.filter(e=>e.date.startsWith(month));
  const label=new Date(month+'-01T12:00:00Z').toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'});
  return <section className="section annual-review" id="year">
    <div className="section-heading"><div><span className="eyebrow">2026 · The year in view</span><h2>From the first hello<br/>to a global network.</h2></div><p>A year of building, supporting and showing up. Explore the milestones, founder conversations and gatherings month by month.</p></div>
    <div className="annual-months" role="group" aria-label="Explore 2026 by month">{annual.months.map(m=>{
      const count=annual.entries.filter(e=>e.date.startsWith(m.id)).length;
      return <button key={m.id} aria-pressed={month===m.id} onClick={()=>{setMonth(m.id);setExpanded(false)}} className={month===m.id?'selected':''} aria-controls="annual-month-results"><strong>{m.label}</strong><span>{count?`${count} dated entries`:'No dated entries yet'}</span>{m.id==='2026-12'&&<small>In progress · through 3 Dec</small>}</button>;
    })}</div>
    <div className="annual-month-heading"><h3>{label}</h3><span>{items.length} documented entries</span></div>
    <div id="annual-month-results" className="annual-entries" aria-live="polite">{items.length?(expanded?items:items.slice(0,6)).map(e=><article key={e.id+'-'+e.kind}><time dateTime={e.date}>{day(e.date)}</time><div><span className="eyebrow">{e.kind}</span><h4>{e.title}</h4>{e.summary&&<p>{e.summary}</p>}{e.kind==='Team milestone'&&<BlackContribution teamId={e.teamId} winId={e.id}/>}<a href={e.href||e.source} target={e.href?undefined:'_blank'} rel={e.href?undefined:'noreferrer'}>{e.href?'Explore event':'Original source'}<ExternalLink size={13}/></a></div></article>):<p className="annual-empty">Evidence for this month is still being documented. An empty month does not mean no activity took place.</p>}</div>
    {items.length>6&&<button className="annual-expand button secondary" aria-expanded={expanded} aria-controls="annual-month-results" onClick={()=>setExpanded(!expanded)}>{expanded?<Minus size={16}/>:<Plus size={16}/>} {expanded?'Show fewer entries':`View all ${items.length} entries`}</button>}
    <p className="annual-coverage">{annual.coverageNote} Cohort interviews before 23 April provide company context and precede Black’s public launch.</p>
  </section>;
}
