'use client';
import {useEffect,useRef,useState} from 'react';
import {Pause,Play} from 'lucide-react';

export default function HeroMotion(){
 const video=useRef(null),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(false),[failed,setFailed]=useState(false);
 useEffect(()=>{const preference=matchMedia('(prefers-reduced-motion: reduce)'),node=video.current;let visible=true;const apply=()=>{setReduced(preference.matches);if(!node)return;if(preference.matches||document.hidden||!visible||paused)node.pause();else node.play().catch(()=>{});};apply();const observe=new IntersectionObserver(([e])=>{visible=e.isIntersecting;apply()});if(node)observe.observe(node);document.addEventListener('visibilitychange',apply);preference.addEventListener('change',apply);return()=>{observe.disconnect();document.removeEventListener('visibilitychange',apply);preference.removeEventListener('change',apply)}},[paused]);
 return <div className="hero-network-motion"><video ref={video} autoPlay muted loop playsInline preload="auto" poster="/motion/black-network-poster.jpg" aria-label="Superteam Black cohort, perks and support network in motion" onError={()=>setFailed(true)} style={failed?{display:'none'}:undefined}><source src="/motion/black-network.mp4" type="video/mp4"/></video>{failed&&<img src="/motion/black-network-poster.jpg" alt="Superteam Black cohort and partner network"/>}{!failed&&!reduced&&<button className="hero-motion-toggle" onClick={()=>setPaused(p=>!p)} aria-label={paused?'Play hero animation':'Pause hero animation'} aria-pressed={paused}>{paused?<Play size={14}/>:<Pause size={14}/>}</button>}</div>;
}
