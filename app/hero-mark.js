'use client';
import {useId} from 'react';

const mark='M32.6944 4.90892H41.4468V8.28973C41.4468 12.8741 37.742 16.5795 33.1571 16.5795H32.6938L32.6944 4.90892ZM20.2372 0H32.6944V31.9071H31.2127C22.1822 31.9071 20.3765 25.6088 20.3765 20.0055L20.2372 0ZM0 7.22433C0 12.9205 4.07522 15.0043 8.61369 15.6993H0V32H8.28973C16.6252 32 17.5978 28.2952 17.5978 24.7757C17.5978 20.4688 14.6338 17.459 10.0495 16.3007H17.5978V0H9.30807C0.972554 0 0 3.70477 0 7.22433Z';
export default function HeroMark(){
 const id=useId().replaceAll(':','');
 return <div className="hero-monogram" aria-hidden="true"><svg viewBox="0 0 560 500" fill="none">
  <defs><path id={id+'mark'} d={mark}/><pattern id={id+'lines'} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0V5" stroke="currentColor" strokeWidth="1.2"/></pattern></defs>
  <g className="monogram-guides" stroke="currentColor" strokeWidth=".6"><path d="M32 92H528M32 408H528M78 40V460M486 40V460"/><circle cx="280" cy="250" r="217"/><path d="M24 250H44M516 250H536M280 24V44M280 456V476"/></g>
  <g className="monogram-echo" transform="translate(105 112) scale(9.2)"><use href={'#'+id+'mark'} fill={'url(#'+id+'lines)'} stroke="currentColor" strokeWidth=".06"/></g>
  <g className="monogram-core" transform="translate(69 86) scale(9.2)"><use href={'#'+id+'mark'} fill="currentColor"/></g>
  <g stroke="currentColor" strokeWidth="1"><path d="M64 72V61H75M473 72V61H462M64 397V408H75M473 397V408H462"/></g>
 </svg></div>;
}
