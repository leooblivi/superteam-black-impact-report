'use client';
import {useEffect,useId,useRef,useState} from 'react';
import {Info,X} from 'lucide-react';

export function publicHref(...candidates){
 return candidates.find(value=>{
  if(typeof value!=='string'||!value)return false;
  if(value.startsWith('#')||value.startsWith('/'))return true;
  try{const u=new URL(value);return /^https?:$/.test(u.protocol)&&!/(^|\.)notion\.(com|so|site)$/i.test(u.hostname)}catch{return false}
 })||null;
}

export default function ReadingDetails({label='Details',children,className=''}){
 const [open,setOpen]=useState(false),[dismissed,setDismissed]=useState(false),[placement,setPlacement]=useState(null),id=useId(),root=useRef(null),content=useRef(null);
 function place(){const box=root.current?.getBoundingClientRect(),panel=content.current?.getBoundingClientRect();if(!box||!panel)return;const boundary=root.current.closest('.panel')?.getBoundingClientRect(),width=panel.width||Math.min(300,innerWidth-48),height=panel.height||200,minLeft=Math.max(16,boundary?boundary.left+12:16),maxRight=Math.min(innerWidth-16,boundary?boundary.right-12:innerWidth-16),topLimit=Math.max(16,boundary?boundary.top+12:16),bottomLimit=Math.min(innerHeight-16,boundary?boundary.bottom-12:innerHeight-16),left=Math.max(minLeft,Math.min(box.right-width,maxRight-width))-box.left,above=bottomLimit-box.bottom<height+12&&box.top-topLimit>height+12;setPlacement({left,right:'auto',top:above?'auto':'calc(100% + 10px)',bottom:above?'calc(100% + 10px)':'auto'});}
 function dismiss(){root.current?.querySelector('.reading-details-trigger')?.focus();setOpen(false);setDismissed(true)}
 useEffect(()=>{if(!open)return;const outside=e=>{if(!root.current?.contains(e.target))setOpen(false)};document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[open]);
 return <span ref={root} className={`reading-details ${className}${open?' is-open':''}${dismissed?' is-dismissed':''}`} onPointerEnter={()=>{setDismissed(false);place()}} onFocus={()=>{setDismissed(false);place()}} onKeyDown={e=>{if(e.key==='Escape'){dismiss();e.stopPropagation()}}}>
  <button className="reading-details-trigger" aria-label={label} aria-expanded={open} aria-controls={id} onClick={()=>{setDismissed(false);setOpen(v=>!v)}}><Info size={15}/></button>
  <span ref={content} id={id} className="reading-details-content" style={placement||undefined} role="note"><span className="reading-details-label">{label}</span>{children}<button className="reading-details-close" aria-label={'Close '+label} onClick={dismiss}><X size={13}/></button></span>
 </span>;
}
