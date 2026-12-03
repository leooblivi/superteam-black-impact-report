'use client';
import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Plus,Minus,Play} from 'lucide-react';
import EventGlobe,{locations} from './event-globe';
import eventPhotos from './event-photos.json';
import ReadingDetails from './reading-details';

const events=[
 {id:'abu-dhabi',location:'abu-dhabi',date:'13 Dec 2025',name:'Superteam Demo Day Abu Dhabi',venue:'Solana Breakpoint 2025 · Abu Dhabi',note:'Superteam member-founded startups pitched on the Breakpoint stage from 11am to noon, followed by the Members Circle gathering. Member pitches and the stage recap are documented in the linked posts.',url:'https://x.com/superteam/status/1991491801560281424',photos:[{localPath:'/events/abu-dhabi-demo-day-stage.webp',alt:'Presenters on the Superteam Demo Day stage at Solana Breakpoint 2025 in Abu Dhabi',source:'https://x.com/shek_dev/status/1999739595919913250'},{localPath:'/events/abu-dhabi-demo-day-pitch-1.webp',alt:'A member-founded startup pitching at Superteam Demo Day Abu Dhabi',source:'https://x.com/SuperteamBLKN/status/1999750163795947878'},{localPath:'/events/abu-dhabi-demo-day-pitch-2.webp',alt:'A member presentation at Superteam Demo Day on the Breakpoint stage',source:'https://x.com/SuperteamBLKN/status/1999750163795947878'},{localPath:'/events/abu-dhabi-demo-day-cover.webp',alt:'Official Superteam Demo Day and Members Circle announcement showing 13 December 2025 in Abu Dhabi',source:'https://x.com/superteam/status/1991491801560281424'}]},
 {id:'hongkong',location:'hongkong',date:'10 Feb 2026',name:'Solana Consumer Day Hong Kong',venue:'Consensus Hong Kong · 2026',note:'Hosted by Superteam with Sunny, Anh Tran and Shek among the hosts. Anh joined Yash for the opening; the program brought consumer teams together for insights, founder conversations and networking.',url:'https://luma.com/consumerdayhk',photos:[{localPath:'/events/consumer-day-hongkong-cover.webp',alt:'Official Solana Consumer Day Hong Kong artwork showing 10 February at Consensus Hong Kong',source:'https://luma.com/consumerdayhk',kind:'cover'}]},
 {id:'miami',location:'miami',date:'May 2026',name:'Superteam Black in Miami',venue:'Solana Accelerate',note:'Partnering with Superteam USA, Solana and Monke Foundry for Consumer Day and Demo Day.',url:'https://x.com/SuperteamUSA/status/2051437669121442104',photos:eventPhotos.miami},
 {id:'conviction',location:'conviction',date:'14 Aug 2026',name:'Conviction',venue:'Ho Chi Minh City',note:'Anh Tran moderated the panel on tokenization and global capital markets.',url:'https://www.conviction.vn/vi/agenda',photos:eventPhotos.conviction},
 {id:'singapore',location:'singapore',date:'6 Oct 2026',name:'Solana Summit Singapore',venue:'Ritz-Carlton, Millenia',note:'Co-hosted with Superteam Singapore and Superteam Australia.',url:'https://luma.com/solana-summit-singapore-2026',stats:[['7,200+','Registrations'],['2,048','Through the doors'],['93','Countries']],scope:'Summit + Frontier Traders · co-hosted event totals',recap:'https://x.com/SuperteamAU/status/2108485183045521427',photos:[{localPath:'/events/singapore-crowd-1.webp',alt:'Audience filling the Solana Summit Singapore hall',source:'https://singapore.solanasummit.org/#photos'},{localPath:'/events/singapore-crowd-2.webp',alt:'Attendees registering at Solana Summit Singapore',source:'https://singapore.solanasummit.org/#photos'}]},
 {id:'token2049',location:'singapore',date:'7–8 Oct 2026',name:'Superteam Black at TOKEN2049',venue:'Startup Stage · Singapore',note:'Cohort founders presenting their projects on the Startup Stage.',url:'https://x.com/SuperteamBlack/status/2107686289697030375',photos:eventPhotos.token2049},
 {id:'india',location:'india',date:'2 Nov 2026',name:'Solana Summit India',venue:'JW Marriott Sahar · Mumbai',note:'Shek on stage introducing Superteam Black. Hosted by Superteam India.',url:'https://x.com/sagapad_icm/status/2117916406754775534',video:'https://www.youtube.com/watch?v=T3ytXsofY2g',photos:eventPhotos.india},
 {id:'london',location:'london',date:'14 Nov 2026',name:'Superteam Black in London',venue:'Solana Breakpoint 26',note:'A Breakpoint gathering for founders, builders, investors and friends of Superteam Black.',url:'https://luma.com/zpm2ei66',stats:[['150','Registered'],['100+','Attended']]}
];

function EventDetail({event,photos}){
 const [expanded,setExpanded]=useState(false);
 const images=event.photos||photos;
 return <article className="globe-event-detail" aria-label={event.name}>
  <div className="globe-event-meta"><span>{event.venue}</span><ReadingDetails label="Event details"><time>{event.date}</time><p>{event.note}</p></ReadingDetails></div>
  <h3><a href={event.url} target="_blank" rel="noreferrer">{event.name}<ArrowUpRight size={21}/></a></h3>
  
  {event.stats&&<div className="globe-event-stats">{event.stats.map(([n,label])=><div key={label}><strong>{n}</strong><span>{label}</span></div>)}</div>}
  {event.scope&&<a className="globe-event-scope" href={event.recap} target="_blank" rel="noreferrer">{event.scope}<ArrowUpRight size={12}/></a>}
  <div className={'globe-event-photos'+(images.length===1&&images[0].kind==='cover'?' event-cover':'')} id={'photos-'+event.id}>{images.slice(0,expanded?images.length:2).map((p,i)=><a key={p.localPath||p.id||i} href={p.source||event.url} target="_blank" rel="noreferrer"><img src={p.localPath||p.imageUrl} alt={p.alt||`${event.name} gathering, photo ${i+1}`} loading="lazy"/></a>)}</div>
  <div className="globe-event-actions">{images.length>2&&<button onClick={()=>setExpanded(v=>!v)} aria-expanded={expanded} aria-controls={'photos-'+event.id}>{expanded?'Fewer photos':`All ${images.length} photos`}{expanded?<Minus size={14}/>:<Plus size={14}/>}</button>}{event.video&&<a href={event.video} target="_blank" rel="noreferrer"><Play size={14}/>Watch the talk<ArrowUpRight size={13}/></a>}</div>
 </article>;
}

export default function EventExplorer({photos}){
 const [selected,setSelected]=useState('london'),[preview,setPreview]=useState(null),previewTimer=useRef(null);
 function previewLocation(id){clearTimeout(previewTimer.current);if(id)setPreview(id);else previewTimer.current=setTimeout(()=>setPreview(null),220)}
 useEffect(()=>()=>clearTimeout(previewTimer.current),[]);
 const event=events.find(e=>e.id===selected),city=locations.find(l=>l.id===preview),hovered=events.filter(e=>e.location===preview);
 useEffect(()=>{const navigate=()=>{const id=window.location.hash.replace('#event-','');if(events.some(e=>e.id===id)){setSelected(id);setPreview(null)}};navigate();window.addEventListener('hashchange',navigate);return()=>window.removeEventListener('hashchange',navigate)},[]);
 function selectLocation(id){setSelected(events.find(e=>e.location===id).id);setPreview(null)}
 return <section id="irl" className="section globe-events"><div className="section-heading"><div><span className="eyebrow">In real life · 2025–2026</span><h2>Across the ecosystem.</h2></div><span className="globe-total">{events.length} events · {new Set(events.map(e=>e.location)).size} cities</span></div>
  <div className="globe-event-layout"><div className="globe-world"><EventGlobe active={event.location} events={events} onSelect={selectLocation} onPreview={previewLocation}/>{city&&<div className="globe-hover-card" onPointerEnter={()=>clearTimeout(previewTimer.current)} onPointerLeave={()=>previewLocation(null)}><span>{city.name}</span>{hovered.map(e=><button key={e.id} onClick={()=>{setSelected(e.id);setPreview(null)}}><strong>{e.name}</strong><time>{e.date}</time><ArrowUpRight size={14}/></button>)}</div>}</div><EventDetail key={event.id} event={event} photos={photos}/></div>
  <div className="globe-event-nav" role="group" aria-label="Select an event">{events.map((e,i)=><button key={e.id} id={'event-'+e.id} title={e.date} aria-pressed={selected===e.id} className={selected===e.id?'selected':''} onClick={()=>{setSelected(e.id);setPreview(null)}}><span className="event-sequence">0{i+1}</span><span><strong>{locations.find(l=>l.id===e.location).name}</strong><small className="event-nav-date">{e.date}</small><em>{e.id==='abu-dhabi'?'Demo Day':e.id==='hongkong'?'Consumer Day':e.id==='token2049'?'TOKEN2049':e.id==='singapore'?'Solana Summit':e.id==='conviction'?'Conviction':e.id==='india'?'Solana Summit':'Superteam Black'}</em></span><ArrowUpRight size={14}/></button>)}</div>
 </section>;
}
