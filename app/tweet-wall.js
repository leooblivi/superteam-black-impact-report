'use client';
import {useEffect,useRef,useState} from 'react';
import {Move,ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react';
import posts from './shoutouts-data.json';
export default function TweetWall({Embed}){
 const viewport=useRef(null),columns=useRef([]),drag=useRef(null),shift=useRef(()=>{}),[paused,setPaused]=useState(false),[dragging,setDragging]=useState(false),pausedRef=useRef(false);pausedRef.current=paused;
 useEffect(()=>{
  let frame,last=0,visible=false;const rings=columns.current.map(el=>Array.from(el.children)),position=[0,0,0,0,0],ready=[false,false,false,false,false],reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const order=i=>rings[i].forEach((article,n)=>article.style.order=n);
  const advance=(i,delta)=>{const el=columns.current[i],ring=rings[i];if(!el||ring.length<2||el.scrollHeight<=el.clientHeight+2)return;const gap=parseFloat(getComputedStyle(el).rowGap)||0;let next=position[i]+delta,guard=0;
   // Recycle visual flex order, keeping each native X iframe mounted exactly once.
   while(next<0&&guard++<ring.length*3){const tail=ring.pop();next+=tail.getBoundingClientRect().height+gap;ring.unshift(tail);order(i)}
   guard=0;while(guard++<ring.length*3){const unit=ring[0].getBoundingClientRect().height+gap;if(unit<=0||next<unit)break;next-=unit;ring.push(ring.shift());order(i)}
   position[i]=next;el.scrollTop=next;
  };shift.current=advance;
  const observer=new IntersectionObserver(([entry])=>visible=entry.isIntersecting);observer.observe(viewport.current);
  const tick=t=>{const dt=Math.min((t-last)/1000,.05);last=t;
   columns.current.forEach((el,i)=>{if(!el)return;if(!visible||pausedRef.current||drag.current||document.hidden||reduced.matches){position[i]=el.scrollTop;return}if(!ready[i]){ready[i]=true;if(i%2)advance(i,-1)}advance(i,dt*25*(i%2?-1:1))});frame=requestAnimationFrame(tick)
  };frame=requestAnimationFrame(tick);
  const wheel=e=>{if(e.ctrlKey)return;const el=columns.current.find(col=>{const r=col.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right});if(!el||pausedRef.current)return;if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();advance(columns.current.indexOf(el),e.deltaY)}else viewport.current.scrollLeft+=e.deltaX;};
  const host=viewport.current;host.addEventListener('wheel',wheel,{passive:false});return()=>{cancelAnimationFrame(frame);observer.disconnect();host.removeEventListener('wheel',wheel);shift.current=()=>{}}
 },[]);
 const move=x=>viewport.current?.scrollBy({left:x,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 const finish=()=>{drag.current=null;setDragging(false)};
 return <section id="voices" className="tweet-wall-section tweet-wall-v9"><div className="tweet-wall-heading"><div><span className="eyebrow">From the ecosystem</span><h2>What the ecosystem is saying about us?</h2></div><div className="wall-controls"><span><Move size={16}/>Hold to drag · Release to play</span><button title={paused?'Resume automatic movement':'Pause to interact with posts'} aria-label={paused?'Resume automatic tweet movement':'Pause to interact with posts'} aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?<Play size={18}/>:<Pause size={18}/>}</button><button aria-label="Move tweet wall left" onClick={()=>move(-400)}><ChevronLeft size={20}/></button><button aria-label="Move tweet wall right" onClick={()=>move(400)}><ChevronRight size={20}/></button></div></div><div className={'tweet-wall-viewport '+(dragging?'dragging':'')} ref={viewport} tabIndex={0} role="region" aria-label="Continuously moving shoutout grid. Hold and drag to explore, release to resume. Use Pause to interact with native posts." onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-400:400)}if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();columns.current.forEach((_,i)=>shift.current(i,e.key==='ArrowUp'?-150:150))}}}><div className="tweet-wall-grid">{Array.from({length:5},(_,c)=><div className="tweet-wall-column" ref={el=>columns.current[c]=el} key={c} tabIndex={0} aria-label={'Tweet column '+(c+1)}>{posts.filter((_,i)=>i%5===c).map(p=><article key={p.source}><Embed video={p}/></article>)}</div>)}</div></div><div className={'tweet-drag-surface '+(paused?'inactive':'')+(dragging?' dragging':'')} aria-hidden="true" onPointerDown={e=>{if(e.button!==0)return;e.preventDefault();drag.current={x:e.clientX,y:e.clientY};setDragging(true);e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(!drag.current)return;viewport.current.scrollLeft+=drag.current.x-e.clientX;const dy=drag.current.y-e.clientY;if(dy)columns.current.forEach((_,i)=>shift.current(i,dy));drag.current={x:e.clientX,y:e.clientY}}} onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}/></section>
}
