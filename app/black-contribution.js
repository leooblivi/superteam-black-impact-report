import contributions from './black-contributions.json';
import {ExternalLink} from 'lucide-react';
import ReadingDetails,{publicHref} from './reading-details';

export function getWinContribution(teamId,winId){
  const record=contributions.wins[winId];
  if(!record||record.teamId!==teamId)return {status:'needs_confirmation',actions:[]};
  return {...record,actions:record.actionIds.map(id=>contributions.actions[id])};
}

export default function BlackContribution({teamId,winId}){
  const {actions}=getWinContribution(teamId,winId);
  if(!actions.length)return null;
  return <aside className="black-contribution" aria-label="How Black helped">
    <div className="contribution-heading"><h5>How Black helped.</h5></div>
    {actions.map(action=><div className="contribution-action" key={action.id}>
      <div className="contribution-meta"><strong>{action.category}</strong><ReadingDetails label={action.category+' context'}><p>{action.text}</p><p>{action.scope==='milestone'?'Support for this milestone.':'Support for the team; the outcome is reported separately.'}</p><small>{action.basis==='program_confirmation'?'Program-confirmed':'Publicly documented'}</small>{action.sources.filter(s=>publicHref(s.url)).map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}<ExternalLink size={12}/></a>)}</ReadingDetails></div>
      {action.basis!=='program_confirmation'&&<p className="contribution-summary">{action.text}</p>}
      <span className="contribution-scope">{action.scope==='milestone'?'Milestone support':'Team support'}</span>
    </div>)}
  </aside>;
}
