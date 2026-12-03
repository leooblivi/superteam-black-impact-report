import contributions from './black-contributions.json';
import {ExternalLink} from 'lucide-react';

export function getWinContribution(teamId,winId){
  const record=contributions.wins[winId];
  if(!record||record.teamId!==teamId)return {status:'needs_confirmation',actions:[]};
  return {...record,actions:record.actionIds.map(id=>contributions.actions[id])};
}

export default function BlackContribution({teamId,winId}){
  const {actions}=getWinContribution(teamId,winId);
  if(!actions.length)return null;
  return <aside className={'black-contribution'+(!actions.length?' contribution-pending':'')} aria-label="How Black helped">
    <div className="contribution-heading"><h5>How Black helped</h5>{!actions.length&&<span className="contribution-basis">To confirm</span>}</div>
    {actions.length?actions.map(action=><div className="contribution-action" key={action.id}>
      <div className="contribution-meta"><strong>{action.category}</strong><span>{action.scope==='milestone'?'For this milestone':'Support for the team'}</span></div>
      <p>{action.text}</p>
      <div className="contribution-evidence"><span className="contribution-basis">{action.basis==='program_confirmation'?'Program-confirmed':'Publicly documented'}</span>{action.sources.map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}<ExternalLink size={12}/></a>)}</div>
    </div>):<p>Black’s specific contribution to this milestone is awaiting confirmation.</p>}
  </aside>;
}
