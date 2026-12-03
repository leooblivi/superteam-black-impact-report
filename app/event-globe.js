'use client';
import {useEffect,useRef,useState} from 'react';
import {RotateCcw,ChevronLeft,ChevronRight} from 'lucide-react';

export const locations=[
 {id:'abu-dhabi',name:'Abu Dhabi',lat:24.4539,lon:54.3773},
 {id:'hongkong',name:'Hong Kong',lat:22.2828,lon:114.1746},
 {id:'miami',name:'Miami',lat:25.7617,lon:-80.1918},
 {id:'conviction',name:'Ho Chi Minh City',lat:10.8231,lon:106.6297},
 {id:'singapore',name:'Singapore',lat:1.3521,lon:103.8198},
 {id:'india',name:'Mumbai',lat:19.076,lon:72.8777},
 {id:'london',name:'London',lat:51.5074,lon:-0.1278}
];

export default function EventGlobe({active,events,onSelect,onPreview}){
 const host=useRef(null),pins=useRef({}),api=useRef(null),selected=useRef(active),[status,setStatus]=useState('loading');
 selected.current=active;
 useEffect(()=>{api.current?.focus(active)},[active]);
 useEffect(()=>{
  let disposed=false,visible=false,frame=0,renderer,observer,resize,disposeScene=()=>{};
  const el=host.current,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const controller=new AbortController();
  async function init(){
   try{
    const [T,geo]=await Promise.all([import('three'),fetch('/maps/land-110m.json',{signal:controller.signal}).then(r=>{if(!r.ok)throw Error('Map unavailable');return r.json()})]);
    if(disposed)return;
    const scene=new T.Scene(),world=new T.Group();scene.add(world);
    const camera=new T.PerspectiveCamera(37,1,.1,100);camera.position.z=3.8;
    renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setClearColor(0x000000,0);el.prepend(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden','true');
    const globe=new T.Mesh(new T.SphereGeometry(1,80,64),new T.MeshPhongMaterial({color:0x151819,shininess:12,specular:0x3a3a3a}));world.add(globe);
    scene.add(new T.AmbientLight(0xffffff,1.3));const light=new T.DirectionalLight(0xffffff,2.5);light.position.set(-3,4,5);scene.add(light);
    const vector=(lon,lat,r=1.006)=>{const a=lat*Math.PI/180,b=lon*Math.PI/180;return new T.Vector3(r*Math.cos(a)*Math.sin(b),r*Math.sin(a),r*Math.cos(a)*Math.cos(b))};
    const line=(pts,color=0x626768,opacity=.24)=>{const g=new T.BufferGeometry().setFromPoints(pts),m=new T.LineBasicMaterial({color,transparent:true,opacity});const l=new T.Line(g,m);world.add(l);return l};
    for(let lat=-60;lat<=60;lat+=30)line(Array.from({length:181},(_,i)=>vector(i*2-180,lat,1.003)));
    for(let lon=-180;lon<180;lon+=30)line(Array.from({length:91},(_,i)=>vector(lon,i*2-90,1.003)));
    const polygons=geo.features.flatMap(f=>f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates);
    function inside(x,y,ring){let hit=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if(((a[1]>y)!==(b[1]>y))&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;}
    const bounds=polygons.map(p=>({p,minX:Math.min(...p[0].map(v=>v[0])),maxX:Math.max(...p[0].map(v=>v[0])),minY:Math.min(...p[0].map(v=>v[1])),maxY:Math.max(...p[0].map(v=>v[1]))}));
    const dots=[];
    for(let lat=-84;lat<84;lat+=1.8)for(let lon=-180;lon<180;lon+=1.8/Math.max(.2,Math.cos(lat*Math.PI/180))){if(bounds.some(b=>lon>=b.minX&&lon<=b.maxX&&lat>=b.minY&&lat<=b.maxY&&inside(lon,lat,b.p[0])&&!b.p.slice(1).some(r=>inside(lon,lat,r))))dots.push(...vector(lon,lat,1.009).toArray());}
    const dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute(dots,3));world.add(new T.Points(dg,new T.PointsMaterial({color:0xe2e1da,size:.009,sizeAttenuation:true})));
    polygons.forEach(p=>p.forEach(r=>line(r.map(v=>vector(v[0],v[1],1.008)),0xc4c5c0,.48)));
    const markers=locations.map(l=>({...l,point:vector(l.lon,l.lat,1.025)}));
    markers.slice(1).forEach((b,i)=>{const a=markers[i].point.clone().normalize(),end=b.point.clone().normalize(),angle=a.angleTo(end);line(Array.from({length:61},(_,j)=>{const t=j/60,v=a.clone().multiplyScalar(Math.sin((1-t)*angle)).add(end.clone().multiplyScalar(Math.sin(t*angle))).divideScalar(Math.sin(angle));return v.multiplyScalar(1.015+.13*Math.sin(Math.PI*t))}),0xeeeeea,.33)});
    let target=null,drag=null,paused=false,last=0;
    function focus(id){const p=markers.find(l=>l.id===id);if(p)target=new T.Quaternion().setFromUnitVectors(p.point.clone().normalize(),new T.Vector3(0,0,1));}
    focus(selected.current);world.quaternion.copy(target);target=null;
    const rotate=amount=>{target=null;world.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),amount))};
    api.current={focus,rotate};
    const down=e=>{if(e.target.closest('button'))return;target=null;drag={x:e.clientX,y:e.clientY};el.setPointerCapture(e.pointerId);el.classList.add('is-dragging')};
    const move=e=>{if(!drag)return;world.quaternion.premultiply(new T.Quaternion().setFromEuler(new T.Euler((e.clientY-drag.y)*.005,(e.clientX-drag.x)*.005,0,'XYZ')));drag={x:e.clientX,y:e.clientY}};
    const up=()=>{drag=null;el.classList.remove('is-dragging')};
    const enter=()=>paused=true,leave=()=>{paused=false;up()};
    el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('pointerenter',enter);el.addEventListener('pointerleave',leave);
    resize=new ResizeObserver(()=>{const {width,height}=el.getBoundingClientRect();camera.aspect=width/height;camera.position.z=3.8/Math.min(1,camera.aspect);camera.updateProjectionMatrix();renderer.setSize(width,height,false)});resize.observe(el);
    function draw(now){if(disposed||!visible)return;const dt=Math.min((now-last)/1000,.05);last=now;
     if(target){world.quaternion.slerp(target,reduced?1:.09);if(world.quaternion.angleTo(target)<.002)target=null}
     else if(!drag&&!paused&&!reduced)rotate(dt*.008);
     world.updateMatrixWorld();
     markers.forEach(m=>{const pin=pins.current[m.id];if(!pin)return;const worldPoint=m.point.clone().applyQuaternion(world.quaternion),view=camera.position.clone().sub(worldPoint);const front=worldPoint.dot(view)>.08;const screen=worldPoint.project(camera),leftLabel=screen.x>.35;pin.classList.toggle('pin-label-left',leftLabel);pin.style.visibility=front?'visible':'hidden';pin.style.transform=`translate(${(screen.x*.5+.5)*el.clientWidth}px,${(-screen.y*.5+.5)*el.clientHeight}px) translate(${leftLabel?'calc(-100% + 14.5px)':'-14.5px'},-50%)`;pin.tabIndex=front?0:-1;});
     renderer.render(scene,camera);frame=requestAnimationFrame(draw);
    }
    api.current.start=()=>{cancelAnimationFrame(frame);last=performance.now();frame=requestAnimationFrame(draw)};
    if(visible)api.current.start();setStatus('ready');
    disposeScene=()=>{api.current=null;el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);el.removeEventListener('pointerenter',enter);el.removeEventListener('pointerleave',leave);scene.traverse(o=>{o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose()});};
   }catch(error){if(!disposed&&error.name!=='AbortError')setStatus('fallback');}
  }
  let started=false;
  observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible&&!started){started=true;init()}else if(visible)api.current?.start?.();else cancelAnimationFrame(frame)},{rootMargin:'100px'});observer.observe(el);
  return()=>{disposed=true;controller.abort();cancelAnimationFrame(frame);observer.disconnect();resize?.disconnect();disposeScene();renderer?.dispose();renderer?.domElement.remove()};
 },[]);
 return <div className="globe-stage"><div className="globe-canvas" ref={host} role="group" aria-label="Interactive event globe. Drag to rotate, or choose an event below.">
  {status==='loading'&&<div className="globe-loading">Loading the world…</div>}
  {status==='fallback'&&<div className="globe-loading">Explore each city below ↓</div>}
  {status==='ready'&&locations.map(l=><button key={l.id} ref={node=>pins.current[l.id]=node} className={'globe-pin'+(active===l.id?' selected':'')} style={{visibility:'hidden'}} onPointerEnter={()=>onPreview(l.id)} onPointerLeave={()=>onPreview(null)} onFocus={()=>onPreview(l.id)} onBlur={()=>onPreview(null)} onClick={()=>onSelect(l.id)} aria-label={`Explore ${l.name}`} aria-pressed={active===l.id}><span className="pin-dot"/><span className="pin-name">{l.name}{events.filter(e=>e.location===l.id).length>1&&<small>2</small>}</span></button>)}
 </div><div className="globe-bottom"><span>Drag to explore · Hover a city</span><div><button aria-label="Rotate globe left" onClick={()=>api.current?.rotate(-.35)}><ChevronLeft size={17}/></button><button aria-label="Reset globe to selected city" onClick={()=>api.current?.focus(active)}><RotateCcw size={15}/></button><button aria-label="Rotate globe right" onClick={()=>api.current?.rotate(.35)}><ChevronRight size={17}/></button></div></div></div>;
}
