'use client';
import {useState} from 'react';
import {ExternalLink,Plus,Minus,Play} from 'lucide-react';
import eventPhotos from './event-photos.json';
const Link=({href,children})=><a href={href} target="_blank" rel="noreferrer">{children}<ExternalLink size={13}/></a>;

function PhotoGallery({id,photos,label,initialCount=photos.length,className=''}) {
  const [expanded,setExpanded]=useState(false);
  return <>
    <div id={id} className={`photo-grid event-photo-grid ${className}`}>
      {photos.slice(0,expanded?photos.length:initialCount).map(photo=><figure key={photo.localPath} className={photo.wide?'event-photo-wide':photo.portrait?'event-photo-portrait':undefined}>
        <a className="event-photo-link" href={photo.source} target="_blank" rel="noreferrer"><img src={photo.localPath} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy"/></a>
        <figcaption><span>{photo.caption}</span><Link href={photo.source}>{photo.sourceLabel}</Link></figcaption>
      </figure>)}
    </div>
    {photos.length>initialCount&&<div className="section-more"><button className="button secondary" aria-expanded={expanded} aria-controls={id} onClick={()=>setExpanded(!expanded)}>
      {expanded?<Minus size={16}/>:<Plus size={16}/>} {expanded?'Fewer photos':`All ${label} photos`}
    </button></div>}
  </>;
}

function IndiaTalk() {
  const [playing,setPlaying]=useState(false);
  return <div className="event-talk">
    <div className="event-talk-player">
      {playing?<iframe src="https://www.youtube-nocookie.com/embed/T3ytXsofY2g?autoplay=1&rel=0" title="Scale Your Startup with Superteam Black — Shek at Solana Summit India" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/>:
        <button className="event-talk-poster" onClick={()=>setPlaying(true)} aria-label="Play Scale Your Startup with Superteam Black by Shek">
          <img src="/events/india-video.webp" width="480" height="360" alt="Shek presenting Superteam Black at Solana Summit India" loading="lazy"/>
          <span className="event-play-icon"><Play size={28} fill="currentColor"/></span><span className="event-play-label">Watch the talk</span>
        </button>}
    </div>
    <div className="event-talk-copy"><span className="eyebrow">On stage · Superteam India</span><h3>Scale your startup <br/>with Superteam Black.</h3><p>Shek on the operators, mentors and ecosystem support behind the program. Recorded live at Solana Summit India.</p><Link href="https://www.youtube.com/watch?v=T3ytXsofY2g">Watch on YouTube</Link></div>
  </div>;
}

export default function EventSections({photos}) {
  const [allLondon,setAllLondon]=useState(false);
  return <div id="irl">
    <section id="event-miami" className="section event-section miami-event">
      <div className="event-header"><div>
        <span className="eyebrow">In real life · May 2026 · Miami</span>
        <h2>Superteam Black<br/>in Miami.</h2><div className="event-conference">Solana Accelerate</div>
        <p>Consumer Day and Demo Day brought founders and builders together during Solana Accelerate week. Superteam Black joined Solana, Superteam and Monke Foundry as a partner of the Superteam USA event.</p>
      </div></div>
      <div className="event-sources"><Link href="https://x.com/SuperteamUSA/status/2051361318414831849">Consumer Day livestream</Link><Link href="https://x.com/SuperteamUSA/status/2051437669121442104">Superteam USA recap</Link><Link href="https://gallery.xollective.co/solanaconsumerday2026/">Photos by Xollective by TAMZ</Link></div>
      <p className="event-scope">A look back at May, ahead of the July–November reporting period.</p>
      <PhotoGallery id="miami-photos" photos={eventPhotos.miami} label="Miami" initialCount={2} className="miami-gallery"/>
    </section>
    <section id="event-unchained" className="section event-section unchained-event">
      <div className="event-header"><div>
        <span className="eyebrow">In real life · 28–29 May 2026 · Da Nang</span>
        <h2>Unchained Summit<br/>Vietnam.</h2><div className="event-conference">Building Asia's Web3 ecosystem</div>
        <p>Superteam joined Alchemy, Ledger and sqrDAO for a panel on the work behind a growing ecosystem: supporting developers, bringing communities together and building lasting adoption across Asia. Wei Jie Chan of TOTM Labs moderated the conversation.</p>
      </div></div>
      <div className="event-sources"><Link href="https://x.com/UnchainedSummit/status/2060274323202740549">29 May 2026 organizer recap</Link><Link href="https://cointelegraph.com/press-releases/aeternum-brings-the-second-edition-of-unchained-summit-to-vietnam-on-may-28-29">2026 event dates</Link></div>
      <p className="event-scope">A look back before the July–November reporting period.</p>
      <PhotoGallery id="unchained-photos" photos={eventPhotos.unchained} label="Unchained Summit" initialCount={2}/>
    </section>
    <section id="event-conviction" className="section event-section conviction-event">
      <div className="event-header"><div>
        <span className="eyebrow">In real life · 14 August 2026 · Ho Chi Minh City</span>
        <h2>Conviction.</h2><div className="event-conference">Tokenization &amp; global capital markets</div>
        <p>Anh Tran, Superteam Black lead, moderated a panel exploring how tokenization could reshape global capital markets. The discussion examined where it can address real market problems and where the promise still needs to meet practice.</p>
      </div></div>
      <div className="event-sources"><Link href="https://x.com/SaigonButcher/status/2090455276042518589">20 August 2026 recap by Anh Tran</Link><Link href="https://www.conviction.vn/vi/agenda">Official agenda</Link></div>
      <PhotoGallery id="conviction-photos" photos={eventPhotos.conviction} label="Conviction" initialCount={2}/>
    </section>
    <section id="event-singapore" className="section event-section singapore-event">
      <div className="event-header"><div><span className="eyebrow">In real life · 6 October 2026 · Ritz-Carlton, Millenia</span><h2>Solana Summit<br/>Singapore.</h2><p>Co-hosted by Superteam Singapore, Superteam Australia and Superteam Black.</p></div><img src="/events/solana-summit-singapore.png" alt="Official Solana Summit Singapore event artwork" loading="lazy"/></div>
      <div className="event-stats summit-stats"><div><strong>7,200+</strong><span>Registrations</span></div><div><strong>2,048</strong><span>Through the doors</span></div><div><strong>93</strong><span>Countries represented</span></div></div>
      <p className="event-scope">Post-event recap across Solana Summit Singapore and Frontier Traders. These are co-hosted event totals.</p>
      <div className="summit-intents"><div><b>1,230</b><span>Came to network</span></div><div><b>440</b><span>Came to meet investors</span></div><div><b>356</b><span>Came looking to invest</span></div><div><b>204</b><span>Came looking to hire</span></div></div>
      <div className="event-sources"><Link href="https://x.com/SuperteamAU/status/2108485183045521427">9 Oct organizer recap</Link><Link href="https://x.com/SolanaSummitOrg">@SolanaSummitOrg</Link><Link href="https://luma.com/solana-summit-singapore-2026?lm_source=embed">Official Luma</Link><Link href="https://singapore.solanasummit.org/#photos">Official photo gallery</Link></div>
      <div className="summit-gallery"><figure><img src="/events/singapore-crowd-1.webp" alt="Audience filling the Solana Summit Singapore hall, official event gallery" loading="lazy"/></figure><figure><img src="/events/singapore-crowd-2.webp" alt="Attendees registering at Solana Summit Singapore, official event gallery" loading="lazy"/></figure></div>
    </section>
    <section id="event-token2049" className="section event-section token2049-event">
      <div className="event-header"><div>
        <span className="eyebrow">In real life · 7–8 October 2026 · Singapore</span>
        <h2>Superteam Black<br/>at TOKEN2049.</h2><div className="event-conference">Startup Stage</div>
        <p>From the cohort to the stage. Superteam Black founders shared what they are building at TOKEN2049 Singapore.</p>
      </div></div>
      <div className="event-sources"><Link href="https://x.com/SuperteamBlack/status/2107686289697030375">Superteam Black at the Startup Stage</Link></div>
      <PhotoGallery id="token2049-photos" photos={eventPhotos.token2049} label="TOKEN2049" className="token2049-gallery"/>
    </section>
    <section id="event-india" className="section event-section india-event">
      <div className="event-header"><div>
        <span className="eyebrow">In real life · 2 November 2026 · Mumbai</span>
        <h2>Solana Summit<br/>India.</h2><div className="event-conference">JW Marriott Sahar · Hosted by Superteam India</div>
        <p>Superteam Black on stage and in the room. Shek introduced the program, while SagaPad celebrated being featured alongside the cohort at India's flagship Solana gathering.</p>
      </div></div>
      <IndiaTalk/>
      <div className="event-sources"><Link href="https://x.com/sagapad_icm/status/2117916406754775534">SagaPad cohort recap</Link><Link href="https://x.com/sidisgame/status/2117361773150089356">Community reflections</Link><Link href="https://www.youtube.com/watch?v=T3ytXsofY2g">Superteam India recording</Link></div>
      <PhotoGallery id="india-photos" photos={eventPhotos.india} label="India"/>
    </section>
    <section id="event-london" className="section event-section london-event">
      <div className="event-header"><div>
        <span className="eyebrow">In real life · 14 November 2026</span>
        <h2>Superteam Black<br/>in London.</h2><div className="event-conference">Solana Breakpoint 26</div>
        <p>An exclusive Breakpoint gathering for founders, builders, investors and friends of Superteam Black.</p>
      </div><img src="/events/superteam-black-london.jpg" alt="Official Superteam Black in London event artwork" loading="lazy"/></div>
      <div className="event-stats london-stats"><div><strong>150</strong><span>Registered</span></div><div><strong>100+</strong><span>Attended</span></div><div className="london-source"><Link href="https://luma.com/zpm2ei66">Event on Luma</Link></div></div>
      <div id="london-photos" className="photo-grid">{photos.slice(0,allLondon?photos.length:2).map((photo,i)=><figure key={photo.id}><a href={photo.source} target="_blank" rel="noreferrer"><img src={photo.localPath||photo.imageUrl} alt={'Founders and partners at the London gathering, photo '+(i+1)} loading="lazy"/></a><figcaption><time>14 Nov · photos published 15 Nov</time><Link href={photo.source}>Original photos</Link></figcaption></figure>)}</div>
      <div className="section-more"><button className="button secondary" aria-expanded={allLondon} aria-controls="london-photos" onClick={()=>setAllLondon(!allLondon)}>{allLondon?<Minus size={16}/>:<Plus size={16}/>} {allLondon?'Fewer photos':'All London photos'}</button></div>
    </section>
  </div>;
}
