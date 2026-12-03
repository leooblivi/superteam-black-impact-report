'use client';
import assets from './brand-assets.json';

export function brandAsset(item){
 if(typeof item==='string')return assets[item]||Object.values(assets).find(a=>a.entityId===item||a.source===item)||null;
 if(!item)return null;
 const name=(item.name||'').toLowerCase();
 return assets['team-'+item.id]||assets['partner-'+item.id]||assets[item.id]||Object.values(assets).find(a=>a.source===item.logo||a.name.toLowerCase()===name)||null;
}

export default function BrandLogo({item,className='',label=true}){
 const asset=brandAsset(item),name=typeof item==='string'?(asset?.name||item):(item?.name||asset?.name||'Project');
 return <span className={'brand-symbol '+className+(asset?'':' brand-symbol-pending')} role={label?'img':undefined} aria-label={label?name+' logo':undefined} aria-hidden={label?undefined:true} style={asset?{'--brand-mask':`url("${asset.light}")`,'--brand-ratio':asset.ratio}:undefined}>{asset?<span className="brand-symbol-ink"/>:<span className="brand-symbol-label">{name}</span>}</span>;
}
