"""Inspect source pixels; write transparent monochrome SVG rendering wrappers.
The original assets are untouched. Cropping and color/alpha conversion live in SVG.
"""
import base64,json,pathlib,html,sys
import numpy as np
from PIL import Image

root=pathlib.Path.cwd()
brands=json.loads((root/'.logo-work/sources.json').read_text(encoding='utf8'))
out=root/'public/logos/normalized';out.mkdir(parents=True,exist_ok=True)
group=next((a.split('=',1)[1] for a in sys.argv[1:] if a.startswith('--group=')),None)
manifest=json.loads((root/'app/brand-assets.json').read_text(encoding='utf8')) if group else {}
for b in brands:
 if group and b['group']!=group:continue
 if not b.get('analysisPath'): continue
 original=Image.open(root/b['analysisPath']);source_format=original.format;im=original.convert('RGBA')
 # Analysis only: preserve original logo artwork inside a generated vector wrapper.
 rgba=np.asarray(im,dtype=np.float32)/255
 a=rgba[:,:,3];l=rgba[:,:,:3]@np.array([.2126,.7152,.0722])
 ys,xs=np.where(a>.06)
 if not len(xs): continue
 ax0,ax1,ay0,ay1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
 inside=a[ay0:ay1,ax0:ax1];coverage=np.mean(inside>.95)
 transparent=np.mean(a<.05)>.12 and coverage<.82
 # White lockups can contain opaque black knockouts (e.g. the star in Ursa).
 # Preserve those holes instead of flattening every opaque pixel into ink.
 opaque_l=l[a>.9]
 knockouts=transparent and len(opaque_l)>0 and np.mean(opaque_l>.7)>.5 and np.any(opaque_l<.25)
 if transparent and not knockouts:
  opacity=a;mode='alpha';gain=1.;intercept=0.;bg=0.
 else:
  sample=l[ay0:ay1,ax0:ax1];mask=a[ay0:ay1,ax0:ax1]>.5
  edges=np.concatenate([sample[:max(1,len(sample)//50)].ravel(),sample[-max(1,len(sample)//50):].ravel(),sample[:,:max(1,sample.shape[1]//50)].ravel(),sample[:,-max(1,sample.shape[1]//50):].ravel()])
  bg=float(np.median(opaque_l[opaque_l<.25])) if knockouts else float(np.median(edges));mode='dark-background' if bg<.5 else 'light-background'
  if mode=='dark-background':raw=l;level=max(bg,.17 if b['id']=='team-jurassic' else bg)
  else:raw=1-l;level=1-bg
  gain=1/max(.12,1-level);intercept=-level*gain
  opacity=np.clip(raw*gain+intercept,0,1)*a
 ys,xs=np.where(opacity>.075)
 if not len(xs):continue
 x0,x1,y0,y1=int(xs.min()),int(xs.max()+1),int(ys.min()),int(ys.max()+1)
 pad=max(1,round(min(x1-x0,y1-y0)*.025));x0=max(0,x0-pad);y0=max(0,y0-pad);x1=min(im.width,x1+pad);y1=min(im.height,y1+pad)
 # Keep vector originals vector; the analysis render only supplies crop bounds.
 source_path=root/('public'+b['source'])
 source=source_path.read_bytes()
 ext=source_path.suffix.lower();mime='image/svg+xml' if ext=='.svg' else {'JPEG':'image/jpeg','WEBP':'image/webp','GIF':'image/gif'}.get(source_format,'image/png')
 data=base64.b64encode(source).decode()
 if mode=='alpha':ink='<feComposite in="SourceAlpha" in2="SourceAlpha" operator="in" result="ink"/>'
 else:
  vals='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 '+('0.2126 0.7152 0.0722 0 0' if mode=='dark-background' else '-0.2126 -0.7152 -0.0722 0 1')
  ink=f'<feColorMatrix in="SourceGraphic" type="matrix" values="{vals}"/><feComponentTransfer><feFuncA type="linear" slope="{gain:.6f}" intercept="{intercept:.6f}"/></feComponentTransfer><feComposite in2="SourceAlpha" operator="in" result="ink"/>'
 for tone,color in [('light','#ffffff'),('dark','#111111')]:
  svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{x1-x0}" height="{y1-y0}" viewBox="{x0} {y0} {x1-x0} {y1-y0}"><defs><filter id="ink" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">{ink}<feFlood flood-color="{color}"/><feComposite in2="ink" operator="in"/></filter></defs><image width="{im.width}" height="{im.height}" href="data:{mime};base64,{data}" filter="url(#ink)"/></svg>'
  (out/(b['id']+'-'+tone+'.svg')).write_text(svg,encoding='utf8')
 manifest[b['id']]={'id':b['id'],'entityId':b.get('entityId',b['id']),'name':b['name'],'group':b['group'],'source':b['source'],'light':'/logos/normalized/'+b['id']+'-light.svg','dark':'/logos/normalized/'+b['id']+'-dark.svg','ratio':round((x1-x0)/(y1-y0),4),'mode':mode,'crop':[x0,y0,x1-x0,y1-y0]}
(root/'app/brand-assets.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
print(json.dumps({'normalized':len(manifest),'transparentSources':sum(x['mode']=='alpha' for x in manifest.values()),'croppedBackgroundSources':sum(x['mode']!='alpha' for x in manifest.values())}))
