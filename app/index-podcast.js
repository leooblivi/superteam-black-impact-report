'use client';

import {useState} from 'react';
import {ArrowUpRight,Play,Plus,Minus,Headphones} from 'lucide-react';
import D from './impact-data.json';
import P from './index-podcast-data.json';

const teamById = new Map(D.teams.map(team => [team.id, team]));
const current = P.episodes.filter(episode => episode.inPeriod).sort((a,b)=>a.date.localeCompare(b.date));
const earlier = P.episodes.filter(episode => !episode.inPeriod);
const displayDate = value => new Date(value+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});

function EpisodeButton({episode,selected,onSelect}) {
  const team = teamById.get(episode.teamId);
  return <button className={'index-episode'+(selected?' selected':'')} onClick={()=>onSelect(episode)} aria-pressed={selected} aria-label={`Select ${team.name} podcast`}>
    <span className="index-episode-image"><img src={episode.poster} alt="" loading="lazy"/><span>{episode.duration}</span></span>
    <span className="index-episode-copy"><strong>{team.name}</strong><span>{episode.topic}</span><time dateTime={episode.date}>{displayDate(episode.date)}</time></span>
    <Play size={14} aria-hidden="true"/>
  </button>;
}

export default function IndexPodcast({openTeam}) {
  const [selected,setSelected] = useState(current.find(episode=>episode.teamId==='titan-exchange')||current[0]);
  const [playing,setPlaying] = useState(false);
  const [expanded,setExpanded] = useState(false);
  const team = teamById.get(selected.teamId);
  function selectEpisode(episode) {setSelected(episode);setPlaying(false);}
  return <section id="podcast" className="index-podcast"><div className="section">
    <div className="section-heading"><div><span className="eyebrow"><Headphones size={13} aria-hidden="true"/>Cohort conversations</span><h2>The Index Podcast.</h2></div><a className="index-playlist" href={P.playlistUrl} target="_blank" rel="noreferrer">Watch on YouTube<ArrowUpRight size={16}/></a></div>
    <div className="index-podcast-layout">
      <div className="index-feature">
        <div className="index-screen">{playing?<iframe key={selected.videoId} src={`https://www.youtube-nocookie.com/embed/${selected.videoId}?autoplay=1&rel=0`} title={`The Index Podcast — ${team.name}: ${selected.title}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>:<button className="index-play" onClick={()=>setPlaying(true)} aria-label={`Play ${team.name} on The Index Podcast`}><img src={selected.poster} alt={`${team.name} on The Index Podcast`} loading="lazy"/><span className="index-play-circle"><Play size={30} fill="currentColor"/></span><span className="index-runtime">{selected.duration}</span></button>}</div>
        <div className="index-feature-meta"><button onClick={()=>openTeam(team)} className="index-team"><img src={team.logo} alt="" loading="lazy"/>{team.name}<ArrowUpRight size={13}/></button><span>{selected.date<'2026-04-23'?'Before Black’s public launch':'Full conversation'} · {displayDate(selected.date)}</span></div>
        <h3>{selected.title}</h3><p>{selected.guest}</p>
        <a className="index-original" href={selected.url} target="_blank" rel="noreferrer">Open episode on YouTube<ArrowUpRight size={14}/></a>
      </div>
      <div className="index-lineup"><p className="annual-podcast-note">2026 interviews featuring current cohort teams. Appearances before Black’s 23 April public launch provide company context; The Index is the publisher.</p><div className="index-lineup-heading"><span>{current.length} cohort interviews</span><span>Jan–Dec 2026</span></div><div className="index-episode-grid">{(expanded?current:current.slice(0,4)).map(episode=><EpisodeButton key={episode.videoId} episode={episode} selected={selected.videoId===episode.videoId} onSelect={selectEpisode}/>)}</div><button className="index-expand" onClick={()=>setExpanded(value=>!value)} aria-expanded={expanded}>{expanded?'Show fewer episodes':`View all ${current.length} episodes`}{expanded?<Minus size={15}/>:<Plus size={15}/>}</button></div>
    </div>
    {!!earlier.length&&<details className="index-archive"><summary>Earlier cohort conversations · {earlier.length}<Plus size={15}/></summary><div className="index-episode-grid">{earlier.map(episode=><a key={episode.videoId} className="index-archive-link" href={episode.url} target="_blank" rel="noreferrer"><span>{teamById.get(episode.teamId).name}<small>{episode.topic}</small></span><time dateTime={episode.date}>{displayDate(episode.date)}</time><ArrowUpRight size={15}/></a>)}</div></details>}
  </div></section>;
}
