'use client';

import {useState} from 'react';
import {ExternalLink, Play, Plus, Minus} from 'lucide-react';
import D from './impact-data.json';
import social from './social-media-data.json';
import {mergeMedia} from './media-records.mjs';

const videos = mergeMedia(D.videos, social.videos);
const channels = [['all', 'All videos'], ['black', 'Black'], ['team', 'Team channels'], ['creator', 'Creators'], ['ecosystem', 'Ecosystem']];
const credits = {black: 'Black', team: 'Team video', creator: 'Creator coverage', ecosystem: 'Ecosystem'};
const date = value => new Date(value + 'T12:00:00Z').toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'});

function VideoCard({video}) {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const native = video.playbackUrl && video.format === 'mp4' && !error;
  return <article className={'video-card video-thumbnail-card' + (video.height > video.width ? ' media-portrait' : '')}>
    <div className="video-player">
      {playing ? native ? <video autoPlay controls playsInline preload="metadata" poster={video.poster} aria-label={video.title} onError={() => setError(true)}><source src={video.playbackUrl} type="video/mp4"/></video> : <a className="work-thumbnail work-external-cover" href={video.source} target="_blank" rel="noreferrer" aria-label={'Watch ' + video.title + ' on X'}><img src={video.poster} alt="" loading="lazy"/><span className="work-thumbnail-shade"/><span className="work-play-icon"><ExternalLink size={20}/></span><h3>{video.title}</h3><span className="work-external-label">Watch on X</span></a> : <button className="work-thumbnail" onClick={() => setPlaying(true)} aria-label={'Play ' + video.title}><img src={video.poster} alt="" loading="lazy"/><span className="work-thumbnail-shade"/><span className="work-play-icon"><Play size={22} fill="currentColor"/></span><h3>{video.title}</h3></button>}
      {!playing && <a className="work-original" href={video.source} target="_blank" rel="noreferrer" aria-label={'Open ' + video.title + ' on X'}><ExternalLink size={15}/></a>}
    </div>
    <div className="media-credit"><a href={video.source} target="_blank" rel="noreferrer">@{video.author}<ExternalLink size={11}/></a><span>{credits[video.channel]} · <time dateTime={video.date}>{date(video.date)}</time></span></div>
  </article>;
}

export default function Media() {
  const [channel, setChannel] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const filtered = videos.filter(video => channel === 'all' || video.channel === channel);
  return <section id="media" className="media-section"><div className="section">
    <div className="section-heading"><div><span className="eyebrow">Founder stories & distribution</span><h2>Watch their stories</h2></div></div>
    <div className="media-channel-filter" role="group" aria-label="Filter videos by publisher">{channels.filter(([key]) => key === 'all' || videos.some(video => video.channel === key)).map(([key, label]) => <button key={key} aria-pressed={channel === key} onClick={() => {setChannel(key); setExpanded(false);}}>{label}</button>)}</div>
    <div className="video-grid">{filtered.slice(0, expanded ? filtered.length : 6).map(video => <VideoCard key={video.id} video={video}/>)}</div>
    {filtered.length > 6 && <div className="section-more"><button className="button dark-outline" onClick={() => setExpanded(!expanded)}>{expanded ? <Minus size={17}/> : <Plus size={17}/>} {expanded ? 'Show fewer videos' : `Browse all ${filtered.length} videos`}</button></div>}
  </div></section>;
}
