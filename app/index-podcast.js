"use client";
import {useState} from 'react';
import {ArrowUpRight,Play} from 'lucide-react';
import D from './impact-data.json';
import P from './index-podcast-data.json';
import BrandLogo from './brand-logo';
const teamById=new Map(D.teams.map(team=>[team.id,team]));
const episodes=P.episodes.filter(e=>e.inPeriod).sort((a,b)=>a.date.localeCompare(b.date));
function Record({team,small=false}){return <span className={'podcast-record'+(small?' small':'')} aria-hidden="true"><span className="record-grooves"/><span className="record-label"><BrandLogo item={team} label={false}/></span><span className="record-spindle"/></span>}
export default function IndexPodcast({openTeam}){
 const [selected,setSelected]=useState(episodes.find(e=>e.teamId==='titan-exchange')||episodes[0]),[playing,setPlaying]=useState(false);const team=teamById.get(selected.teamId);
 function selectEpisode(episode){setSelected(episode);setPlaying(false)}
 return <section id="podcast" className="index-podcast record-library"><div className="section">
 <div className="section-heading"><h2>The Index Podcast.</h2><a className="index-playlist" href={P.playlistUrl} target="_blank" rel="noreferrer">Playlist<ArrowUpRight size={16}/></a></div>
 <div className="index-podcast-layout record-library-layout"><div className="index-feature">
 <div className="index-screen record-deck">{playing?<iframe key={selected.videoId} src={`https://www.youtube-nocookie.com/embed/${selected.videoId}?autoplay=1&rel=0`} title={`The Index Podcast — ${team.name}: ${selected.title}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>:<button className="record-deck-play" onClick={()=>setPlaying(true)} aria-label={`Play ${team.name} on The Index Podcast`}><span className="deck-record"><Record team={team}/></span><span className="record-sleeve"><img src={selected.poster} alt=""/><span className="sleeve-shine"/></span><span className="record-deck-control"><Play size={22} fill="currentColor"/></span></button>}</div>
 <div className="index-feature-meta"><button onClick={()=>openTeam(team)} className="index-team" title={`View ${team.name} project`}>{team.name}<ArrowUpRight size={13}/></button><a href={selected.url} target="_blank" rel="noreferrer" aria-label={`Open ${selected.title} on YouTube`}><ArrowUpRight size={17}/></a></div></div>
 <div className="record-playlist" role="region" aria-label="Podcast playlist — scroll to browse all episodes" tabIndex={0}>{episodes.map((episode,i)=>{const project=teamById.get(episode.teamId),active=selected.videoId===episode.videoId;return <button key={episode.videoId} className={'record-track'+(active?' selected':'')+(active&&playing?' is-playing':'')} onClick={()=>selectEpisode(episode)} aria-pressed={active} aria-label={`Select ${project.name} podcast`} title={episode.title}><span className="track-number" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><Record team={project} small/><span className="track-name">{project.name}</span><span className="track-duration">{episode.duration}</span><span className="track-play" aria-hidden="true">{active&&playing?<span className="record-equalizer"><i/><i/><i/></span>:<Play size={14}/>}</span></button>})}</div></div>
 </div></section>
}
