"""Ink-aware logo packing. Letter masks guide placement but are never drawn."""
import pathlib,json,random,math
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter

root=pathlib.Path.cwd();out=root/'public/concepts';W,H=2560,850;S=2
mask=Image.new('L',(W,H));d=ImageDraw.Draw(mask)
for word,top,maxheight in [('SUPERTEAM',35,430),('BLACK',350,590)]:
 size=100
 while True:
  f=ImageFont.truetype('.logo-work/archivo-heavy.ttf',size+1);box=f.getbbox(word)
  if box[2]-box[0]>2420 or box[3]-box[1]>maxheight:break
  size+=1
 f=ImageFont.truetype('.logo-work/archivo-heavy.ttf',size);box=f.getbbox(word)
 d.text(((W-box[2]+box[0])/2-box[0],top-box[1]),word,font=f,fill=255)
plain=Image.new('RGB',(W,H),(244,245,239));plain.paste((18,23,17),(0,0),mask);plain.save(out/'logo-type-plain.png',optimize=True)
plain_mask=Image.new('RGBA',(W,H),(255,255,255,0));plain_mask.putalpha(mask);plain_mask.save(out/'logo-type-plain-mask.png',optimize=True)
allowed=np.asarray(mask.resize((W//S,H//S),Image.Resampling.BOX))>240
occupied=np.zeros_like(allowed);ys,xs=np.where(allowed);rng=random.Random(2603)
brands=[b for b in json.loads((root/'app/brand-assets.json').read_text()).values() if b['group'] in ['cohort','perks']]
sprites={};cache={};placed=[];counts={b['id']:0 for b in brands}
for b in brands:
 a=Image.open(root/'.logo-work/masks'/f"{b['id']}.png").convert('RGBA').getchannel('A');sprites[b['id']]=a.crop(a.getbbox())

def stamp(b,height,angle):
 key=(b['id'],height,angle)
 if key not in cache:
  a=sprites[b['id']];ratio=min(height/a.height,145/a.width);a=a.resize((max(6,round(a.width*ratio)),max(6,round(a.height*ratio))),Image.Resampling.LANCZOS)
  if angle:a=a.rotate(angle,Image.Resampling.BICUBIC,expand=True)
  a=a.crop(a.getbbox());w=math.ceil(a.width/S)*S;h=math.ceil(a.height/S)*S;a=a.resize((w,h),Image.Resampling.LANCZOS)
  ink=np.asarray(a.resize((w//S,h//S),Image.Resampling.BOX))>24
  padded=Image.fromarray(ink.astype('uint8')*255).filter(ImageFilter.MaxFilter(3));guard=np.asarray(padded)>0
  cache[key]=(a,ink,guard)
 return cache[key]

def try_place(b,height,angle):
 a,ink,guard=stamp(b,height,angle);hh,ww=ink.shape
 pick=rng.randrange(len(xs));x=int(xs[pick])-ww//2;y=int(ys[pick])-hh//2
 if x<0 or y<0 or x+ww>=W//S or y+hh>=H//S:return False
 region=(slice(y,y+hh),slice(x,x+ww))
 if np.any(ink & (~allowed[region] | occupied[region])):return False
 occupied[region]|=guard;placed.append((b,x*S,y*S,a,angle));counts[b['id']]+=1;return True

# Guarantee every available identity gets a place before repeating marks.
for b in brands:
 for n in range(1500):
  if try_place(b,[38,30,24,18][min(3,n//300)],rng.choice([0,0,90])):break
for height,attempts in [(44,12000),(34,18000),(26,22000),(20,28000),(14,35000),(10,25000)]:
 for n in range(attempts):
  b=brands[rng.randrange(len(brands))]
  if counts[b['id']]>45:continue
  angle=rng.choice([0,0,0,90,90,-25,25])
  try_place(b,height,angle)
 print('Packed',height,'px:',len(placed),flush=True)

paper=(244,245,239);art=Image.new('RGB',(W,H),paper)
for b,x,y,a,angle in placed:art.paste((18,23,17),(x,y),a)
art.save(out/'logo-type-dense-artwork.png',optimize=True)
preview=Image.new('RGB',(W,1200),paper);preview.paste(art,(0,150));d=ImageDraw.Draw(preview)
regular=ImageFont.truetype('.logo-work/archivo.ttf',25);small=ImageFont.truetype('.logo-work/archivo.ttf',23)
logo=Image.open('.logo-work/masks/superteam-black.png').getchannel('A');logo.thumbnail((49,42),Image.Resampling.LANCZOS);preview.paste((18,23,17),(76,55),logo)
d.text((143,61),'superteam black',font=regular,fill=(18,23,17));d.text((2480,66),'2026',font=small,fill=(81,89,75),anchor='ra')
for y in [137,1050]:d.line((76,y,2480,y),fill=(194,201,184),width=1)
d.text((76,1090),'ANNUAL IMPACT REPORT',font=regular,fill=(18,23,17));d.text((2480,1090),'2026',font=small,fill=(81,89,75),anchor='ra')
preview.save(out/'hero-logo-type-dense.png',optimize=True)
missing=[b['name'] for b in brands if not counts[b['id']]]
stats={'unique':len(brands)-len(missing),'placements':len(placed),'missing':missing,'backgroundLetterDrawn':False}
(out/'logo-type-dense-placement.json').write_text(json.dumps({**stats,'brands':[{'id':b['id'],'name':b['name'],'x':x,'y':y,'width':a.width,'height':a.height,'angle':angle} for b,x,y,a,angle in placed]},indent=2))
print(json.dumps(stats))
