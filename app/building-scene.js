'use client';
import {useId,useState} from 'react';
import geometry from './city-buildings.json';
import BrandLogo from './brand-logo';
import {getWinContribution} from './black-contribution';
const color='/artwork/cohort-neighborhood-v7-all-logos.png';
const mono='/artwork/cohort-neighborhood-v7-black.png';
export default function BuildingScene({teams,matches,choose,open,metricValue,metricName}){
 const uid=useId().replaceAll(':',''),[lit,setLit]=useState(null);
 const depth=t=>Math.max(...geometry.buildings[t.id].map(p=>p[1]));
 const mapped=teams.filter(t=>geometry.buildings[t.id]),extra=teams.filter(t=>!geometry.buildings[t.id]&&matches(t));
 const ordered=[...mapped].sort((a,b)=>depth(a)-depth(b));
 const available=teams.filter(matches),hover=available.find(t=>t.id===lit),highlight=hover?.filteredWins.find(w=>w.metrics.length)||hover?.filteredWins[0];
 const support=hover&&highlight?getWinContribution(hover.id,highlight.id).actions[0]:null;
 function reveal(team){setLit(team.id);choose(team)}
 function activate(team){setLit(null);open(team)}
 return <><div className="neighborhood-scene" onPointerLeave={()=>setLit(null)}>
  <svg viewBox={`0 0 ${geometry.width} ${geometry.height}`} aria-label="Superteam Black wins city. Hover or focus a building to reveal its color; activate it to open project wins." className="neighborhood-art">
   <defs><image id={uid+'-color'} href={color} width={geometry.width} height={geometry.height}/>{ordered.map(t=><mask key={t.id} id={uid+'-'+t.id} maskUnits="userSpaceOnUse" x="0" y="0" width={geometry.width} height={geometry.height} style={{maskType:'luminance'}}><polygon fill="white" points={geometry.buildings[t.id].map(p=>p.join(',')).join(' ')}/>{ordered.filter(front=>depth(front)>depth(t)).map(front=><polygon key={front.id} fill="black" points={geometry.buildings[front.id].map(p=>p.join(',')).join(' ')}/>)}</mask>)}</defs>
   <image href={mono} width={geometry.width} height={geometry.height}/>
   {mapped.map(t=><use key={t.id} href={'#'+uid+'-color'} mask={`url(#${uid}-${t.id})`} className={'building-color '+(lit===t.id&&matches(t)?'is-lit':'')} aria-hidden="true"/>) }
   {ordered.map(t=><g key={t.id} className={'building-control '+(lit===t.id?'is-lit':'')} role="button" tabIndex={matches(t)?0:-1} aria-hidden={!matches(t)} aria-label={`${t.name}. Open project results.`} onPointerEnter={()=>matches(t)&&reveal(t)} onPointerLeave={()=>setLit(null)} onFocus={e=>{if(e.currentTarget.matches(':focus-visible'))reveal(t)}} onBlur={()=>setLit(null)} onClick={()=>matches(t)&&activate(t)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate(t)}if(e.key==='Escape'){setLit(null);e.currentTarget.blur()}}} style={{pointerEvents:matches(t)?'auto':'none'}}><polygon className="building-hit" points={geometry.buildings[t.id].map(p=>p.join(',')).join(' ')}/><polygon className="building-edge" points={geometry.buildings[t.id].map(p=>p.join(',')).join(' ')}/></g>)}
  </svg>
  <span className="neighborhood-hint">Hover a building · Click for wins</span>
  {hover&&highlight&&<div className="building-preview" aria-hidden="true"><strong>{hover.name}</strong><span>{highlight.title}</span>{support?<div className="building-support"><small>How Black helped · {support.scope==='milestone'?'This milestone':'Team support'}</small><p>{support.text}</p></div>:highlight.metrics.filter(m=>m.useForHeadline!==false).slice(0,1).map(m=><b key={m.id}>{metricValue(m)}<small>{metricName(m)}</small></b>)}</div>}
 </div>
  {!!extra.length&&<div className="city-extra-teams" aria-label="More team wins">{extra.map(t=><button key={t.id} onClick={()=>choose(t)}><BrandLogo item={t} label={false}/><span>{t.name}</span></button>)}</div>}
 </>;
}
