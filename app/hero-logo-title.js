'use client';
import {useState} from 'react';
import {Pause,Play} from 'lucide-react';

export default function HeroLogoTitle(){
 const [paused,setPaused]=useState(false);
 return <div className={'hero-logo-title'+(paused?' is-paused':'')}>
  <h1 className="report-title"><span className="hero-title-readable">SUPERTEAM BLACK</span><span className="hero-title-art" aria-hidden="true"><img className="hero-title-plain" src="/concepts/logo-type-plain.png" alt="" width="2560" height="850" fetchPriority="high"/><img className="hero-title-collage" src="/concepts/logo-type-dense-artwork.png" alt="" width="2560" height="850"/></span><span className="hero-title-edition">ANNUAL REPORT</span></h1>
  <button className="hero-title-toggle" onClick={()=>setPaused(v=>!v)} aria-label={paused?'Resume title animation':'Pause title animation'} aria-pressed={paused}>{paused?<Play size={12}/>:<Pause size={12}/>}</button>
 </div>
}
