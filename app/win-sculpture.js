'use client';
import {useEffect,useRef,useState} from 'react';
import {sceneFor} from './win-illustration';
import {brandAsset} from './brand-logo';

export default function WinSculpture({team,win}){
 const host=useRef(null),pointer=useRef({x:0,y:0}),[ready,setReady]=useState(false);
 const kind=sceneFor(team,win);
 useEffect(()=>{
  let disposed=false,frame=0,renderer,resize,observer,visible=false,started=false,resume=()=>{},release=()=>{};
  const el=host.current,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  setReady(false);
  async function build(){try{
   const [T,{RoundedBoxGeometry},{RoomEnvironment}]=await Promise.all([import('three'),import('three/examples/jsm/geometries/RoundedBoxGeometry.js'),import('three/examples/jsm/environments/RoomEnvironment.js')]);
   if(disposed)return;
   const scene=new T.Scene(),world=new T.Group(),object=new T.Group();scene.add(world);world.add(object);
   renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;renderer.setClearColor(0x000000,0);renderer.domElement.setAttribute('aria-hidden','true');el.prepend(renderer.domElement);
   const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),environment=pmrem.fromScene(room,.04);scene.environment=environment.texture;room.dispose();pmrem.dispose();
   const camera=new T.OrthographicCamera(-2.8,2.8,1.85,-1.85,.1,100);camera.position.set(5,3.6,6.2);camera.lookAt(0,.8,0);
   const silver=new T.MeshStandardMaterial({color:0xdadada,metalness:.88,roughness:.26}),white=new T.MeshStandardMaterial({color:0xf1f1ed,metalness:.28,roughness:.34}),graphite=new T.MeshStandardMaterial({color:0x222222,metalness:.75,roughness:.3}),black=new T.MeshStandardMaterial({color:0x090909,metalness:.25,roughness:.48}),lineMat=new T.MeshStandardMaterial({color:0x989898,metalness:.9,roughness:.26});
   const textures=[];
   function mesh(geometry,material,x=0,y=0,z=0,parent=object){const m=new T.Mesh(geometry,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
   const box=(w,h,d,x,y,z,mat=white,parent=object)=>mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(.07,w/5,h/5,d/5)),mat,x,y,z,parent);
   const cylinder=(r,h,x,y,z,mat=silver)=>mesh(new T.CylinderGeometry(r,r,h,64),mat,x,y,z);
   const ring=(r,t,x,y,z,mat=silver)=>mesh(new T.TorusGeometry(r,t,16,80),mat,x,y,z);
   const tube=(points,r=.019,mat=lineMat)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),48,r,8,false),mat);
   function plaque(url,x,y,z,w=.7,h=.3,parent=object){const asset=brandAsset(url?.includes('/brand/')?'superteam-black':team),light=['arcade','launch','liquidity'].includes(kind),image=new Image();image.onload=()=>{if(disposed)return;const c=document.createElement('canvas');c.width=768;c.height=384;const ctx=c.getContext('2d');ctx.clearRect(0,0,768,384);const scale=Math.min(740/image.width,340/image.height),iw=image.width*scale,ih=image.height*scale;ctx.drawImage(image,(768-iw)/2,(384-ih)/2,iw,ih);const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;textures.push(tex);const mat=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,toneMapped:false});mesh(new T.PlaneGeometry(w,h),mat,x,y,z+.022,parent);};image.src=asset?(light?asset.light:asset.dark):(url||'/brand/superteam-black-mark.svg');}
   const base=mesh(new T.CylinderGeometry(1.85,1.9,.12,96),graphite,0,.06,0,world);base.receiveShadow=true;
   const rim=ring(1.87,.012,0,.13,0,lineMat);object.remove(rim);world.add(rim);rim.rotation.x=Math.PI/2;
   const floor=mesh(new T.PlaneGeometry(200,200),new T.ShadowMaterial({opacity:.24}),0,-.015,0,scene);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
   const light=new T.DirectionalLight(0xffffff,4.5);light.position.set(-3,6,4);light.castShadow=true;light.shadow.mapSize.set(1024,1024);light.shadow.camera.left=-4;light.shadow.camera.right=4;light.shadow.camera.top=4;light.shadow.camera.bottom=-4;light.shadow.normalBias=.025;scene.add(light);scene.add(new T.AmbientLight(0xffffff,.8));
   const animated=[];
   if(kind==='payments'||kind==='routes'){
    cylinder(.57,.15,0,.23,0);box(.88,.75,.8,0,.68,0,silver);plaque(team.logo,0,.75,.425,.7,.3);
    for(let i=0;i<4;i++){const a=i*Math.PI/2+.3,x=Math.sin(a)*1.35,z=Math.cos(a)*1.35;cylinder(.23,.1,x,.21,z,white);const points=[[x,.25,z],[x*.7,.3,z*.7],[0,.3,0]];tube(points,.018,silver);const orb=mesh(new T.SphereGeometry(.045,16,12),white,x,.3,z);animated.push(t=>{const p=(t*.18+i*.22)%1;orb.position.set(x*(1-p),.3+Math.sin(p*Math.PI)*.1,z*(1-p))});}
    const halo=ring(.75,.018,0,1.3,0,lineMat);halo.rotation.x=Math.PI/2;
   }else if(kind==='arcade'){
    box(.9,1.5,.7,0,.94,0,silver);box(.8,.68,.08,0,1.33,.39,black);plaque(team.logo,0,1.35,.45,.63,.3);box(1.04,.13,.49,0,.68,.47,white);box(.48,.18,.04,0,.33,.375,black);const stick=cylinder(.025,.19,-.25,.85,.57,graphite);mesh(new T.SphereGeometry(.065,20,16),silver,-.25,.96,.57);[-.02,.14,.3].forEach(x=>cylinder(.047,.025,x,.76,.56,graphite));box(.96,.18,.77,0,1.78,0,white);[-1,1].forEach(x=>cylinder(.19,.07,x*.85,.2,.6));
   }else if(kind==='capital'){
    for(let i=0;i<6;i++){cylinder(.66,.105,0,.24+i*.115,0,silver);const r=ring(.57,.013,0,.295+i*.115,0,lineMat);r.rotation.x=Math.PI/2;}const coin=cylinder(.62,.12,0,1.45,0,white);coin.rotation.x=Math.PI/2;plaque(team.logo,0,1.45,.08,.76,.32);[-1,1].forEach(x=>cylinder(.32,.1,x*1.05,.25,.35));
   }else if(kind==='vault'){
    box(1.3,1.45,1,0,.93,0,silver);box(1.1,1.22,.12,0,.94,.56,graphite);box(.96,1.1,.035,0,.94,.635,silver);ring(.26,.038,0,1.18,.68,graphite);const knob=cylinder(.075,.14,0,1.18,.74,graphite);knob.rotation.x=Math.PI/2;for(let i=0;i<3;i++){const a=i*2*Math.PI/3;tube([[0,1.18,.81],[Math.sin(a)*.23,1.18+Math.cos(a)*.23,.81]],.025,graphite)}plaque(team.logo,0,.64,.67,.73,.25);box(.1,.65,.1,.47,1.02,.7,graphite);
   }else if(kind==='bridge'){
    [-.85,.85].forEach((x,i)=>{box(.94,.82,.72,x,.57,0,silver);plaque(i?team.logo:'/brand/superteam-black-mark.svg',x,.63,.39,.72,.3)});box(.9,.12,.4,0,.73,0,white);tube([[-.85,1.05,0],[-.5,1.65,0],[.5,1.65,0],[.85,1.05,0]],.045,silver);const orb=mesh(new T.SphereGeometry(.075,20,16),white,0,1.6,0);animated.push(t=>orb.position.x=Math.sin(t*.6)*.55);
   }else if(kind==='research'){
    for(let i=0;i<3;i++){const card=box(1.45,.065,1.05,-.12+i*.06,.25+i*.09,0,white);card.rotation.y=-.2+i*.1;}box(1.2,.85,.08,-.12,.95,-.3,silver);plaque(team.logo,-.12,1.12,-.235,.82,.28);for(let i=0;i<3;i++)box(.75-i*.12,.018,.012,-.2,.86-i*.13,-.25,graphite);const lens=ring(.38,.048,.85,.95,.4,silver);const handle=box(.1,.48,.1,1.08,.52,.4,graphite);handle.rotation.z=-.5;
   }else if(kind==='liquidity'){
    cylinder(1.1,.09,0,.24,0,silver);cylinder(.96,.04,0,.305,0,black);for(let i=0;i<3;i++){const r=ring(.38+i*.24,.014,0,.35,0,lineMat);r.rotation.x=Math.PI/2;}const orb=mesh(new T.SphereGeometry(.4,48,32),silver,0,.91,0);ring(.64,.018,0,.91,0,lineMat);box(.94,.5,.055,0,1.55,0,graphite);plaque(team.logo,0,1.55,.055,.8,.32);animated.push(t=>orb.position.y=.91+Math.sin(t*.75)*.035);
   }else{
    box(1.14,.74,1,0,.62,0,graphite);for(let i=0;i<3;i++)box(1.24,.09,1.1,0,.24+i*.16,0,silver);plaque(team.logo,0,.83,.535,.85,.32);const lid=box(1.3,.13,1.14,0,1.32,0,white);animated.push(t=>lid.position.y=1.32+Math.sin(t*.7)*.045);[-1,1].forEach(x=>{const bar=box(.08,.52,.08,x*.78,.55,0,silver);});
   }
   resize=new ResizeObserver(()=>{const {width,height}=el.getBoundingClientRect();const aspect=width/height,half=1.65;camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();renderer.setSize(width,height,false)});resize.observe(el);
   function render(now){if(disposed||!visible)return;if(document.hidden){frame=requestAnimationFrame(render);return}const t=reduced?0:now*.001;if(!reduced){object.rotation.y+=(pointer.current.x*.24-object.rotation.y)*.06;object.rotation.x+=(pointer.current.y*.05-object.rotation.x)*.06}animated.forEach(fn=>fn(t));renderer.render(scene,camera);frame=requestAnimationFrame(render);}
   release=()=>{textures.forEach(t=>t.dispose());environment.dispose();scene.traverse(n=>{n.geometry?.dispose();if(n.material){const materials=Array.isArray(n.material)?n.material:[n.material];materials.forEach(m=>m.dispose())}})};
   if(visible)frame=requestAnimationFrame(render);setReady(true);resume=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(render)};
  }catch{if(!disposed)setReady(false)}}
  observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible&&!started){started=true;build()}else if(visible)resume();else cancelAnimationFrame(frame)},{rootMargin:'80px'});observer.observe(el);
  return()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();resize?.disconnect();release();renderer?.dispose();renderer?.domElement.remove();resume=()=>{}};
 },[team.id,team.logo,kind]);
 return <div ref={host} className={'win-sculpture'+(ready?' ready':'')} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();pointer.current={x:(e.clientX-r.left)/r.width*2-1,y:(e.clientY-r.top)/r.height*2-1}}} onPointerLeave={()=>pointer.current={x:0,y:0}} aria-hidden="true">{!ready&&<img className="sculpture-placeholder" src={team.logo||'/brand/superteam-black-mark.svg'} alt=""/>}</div>;
}
