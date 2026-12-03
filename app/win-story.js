'use client';
import {ArrowUpRight} from 'lucide-react';
import BlackContribution,{getWinContribution} from './black-contribution';
import WinSculpture from './win-sculpture';
import BrandLogo from './brand-logo';
import ReadingDetails,{publicHref} from './reading-details';

const day=value=>new Date(value+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
export default function WinStory({team,win,metricValue,metricName}){
 const support=getWinContribution(team.id,win.id).actions,metrics=win.metrics.filter(m=>m.useForHeadline!==false).filter((m,i,list)=>list.findIndex(other=>other.metricType===m.metricType)===i),href=publicHref(win.source,team.twitter,team.website);
 return <div className={'win-story win-studio'+(support.length?' has-support':' outcome-only')} key={team.id+win.id}>
  <div className="studio-visual"><div className="studio-visual-header"><span>{win.category}</span><ReadingDetails label="Milestone details"><time dateTime={win.date}>{day(win.date)}</time><p>{win.summary}</p>{href&&<a href={href} target="_blank" rel="noreferrer">Original announcement<ArrowUpRight size={13}/></a>}</ReadingDetails></div><WinSculpture team={team} win={win}/>{metrics.length>0&&<div className="studio-metrics">{metrics.slice(0,2).map(m=><div key={m.id}><strong>{metricValue(m)}</strong><span>{metricName(m)}<ReadingDetails label={metricName(m)+' details'}><p>{m.periodType.replaceAll('_',' ')} · {day(m.asOf||win.date)}</p>{m.periodStart&&<p>{day(m.periodStart)} – {day(m.periodEnd)}</p>}</ReadingDetails></span></div>)}</div>}</div>
  <div className="studio-editorial">{support.length>0&&<div className="studio-help"><div className="studio-connection" aria-hidden="true"><BrandLogo item="superteam-black" label={false}/><i/><BrandLogo item={team} label={false}/></div><BlackContribution teamId={team.id} winId={win.id}/></div>}<div className="studio-outcome"><span className="eyebrow">Team milestone</span><a className="win-result-title" href={href||undefined} target={href?'_blank':undefined} rel={href?'noreferrer':undefined}><h4>{win.title}</h4>{href&&<ArrowUpRight size={19}/>}</a></div></div>
 </div>;
}
