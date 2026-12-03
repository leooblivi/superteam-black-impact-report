"""Pack real cohort/provider marks inside the official Archivo letterforms."""
import sys,json,pathlib,random,math
sys.path.insert(0,str(pathlib.Path('.logo-work/python').resolve()))
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root=pathlib.Path.cwd();out=root/'public/concepts';out.mkdir(exist_ok=True)
font=TTFont('public/fonts/archivo-official.woff2');font=instantiateVariableFont(font,{'wght':900});font.flavor=None;font.save('.logo-work/archivo-heavy.ttf')
W,H=2560,850
mask=Image.new('L',(W,H));draw=ImageDraw.Draw(mask)
for word,top,maxheight in [('SUPERTEAM',35,430),('BLACK',350,590)]:
 size=100
 while True:
  f=ImageFont.truetype('.logo-work/archivo-heavy.ttf',size+1);box=f.getbbox(word)
  if box[2]-box[0]>2420 or box[3]-box[1]>maxheight:break
  size+=1
 f=ImageFont.truetype('.logo-work/archivo-heavy.ttf',size);box=f.getbbox(word)
 draw.text(((W-(box[2]-box[0]))/2-box[0],top-box[1]),word,font=f,fill=255,stroke_width=1)

manifest=json.loads((root/'app/brand-assets.json').read_text())
brands=[b for b in manifest.values() if b['group'] in ['cohort','perks']]
random.Random(26).shuffle(brands)
sprites={}
for b in brands:
 im=Image.open(root/'.logo-work/masks'/f"{b['id']}.png").convert('RGBA');a=im.getchannel('A');bbox=a.getbbox();sprites[b['id']]=a.crop(bbox)

step=4;allowed=np.asarray(mask.resize((W//step,H//step),Image.Resampling.BOX))>250
occupied=np.zeros(allowed.shape,dtype=bool);placements=[];used=set();cursor=0;counts={}
for target in [38,28,20,14,38,28,20]:
 for y in range(0,H//step-2,2):
  x=0
  while x<W//step-2:
   if not allowed[y,x] or occupied[y,x]:x+=2;continue
   pending=[b for b in brands if b['id'] not in used]
   pool=pending if pending else sorted([b for b in brands if counts.get(b['id'],0)<4],key=lambda b:counts.get(b['id'],0))
   placed=False
   for b in pool[:len(brands)+12]:
    a=sprites[b['id']];scale=min(target/a.height,160/a.width);ww=max(8,round(a.width*scale));hh=max(8,round(a.height*scale));cw=math.ceil((ww+10)/step);ch=math.ceil((hh+10)/step)
    if x+cw>=W//step or y+ch>=H//step:continue
    region=(slice(y,y+ch),slice(x,x+cw))
    if not allowed[region].all() or occupied[region].any():continue
    occupied[region]=True;placements.append((b,x*step+5,y*step+5,ww,hh));used.add(b['id']);counts[b['id']]=counts.get(b['id'],0)+1;cursor+=1;x+=cw;placed=True;break
   if not placed:x+=2

paper=(244,245,239);canvas=Image.new('RGB',(W,H),paper)
# A near-invisible underlying silhouette preserves the word at small sizes.
canvas.paste((228,231,222),(0,0),mask)
for b,x,y,ww,hh in placements:
 a=sprites[b['id']].resize((ww,hh),Image.Resampling.LANCZOS)
 canvas.paste((18,23,17),(x,y),a)
canvas.save(out/'logo-type-artwork.png',optimize=True)
missing=[b['name'] for b in brands if b['id'] not in used]
(out/'logo-type-placement.json').write_text(json.dumps({'unique':len(used),'placements':len(placements),'missing':missing,'brands':[{'id':b['id'],'name':b['name'],'x':x,'y':y,'width':ww,'height':hh} for b,x,y,ww,hh in placements]},indent=2))
# Standalone review image, including only the proposed hero.
preview=Image.new('RGB',(W,1200),paper);preview.paste(canvas,(0,150))
d=ImageDraw.Draw(preview);regular=ImageFont.truetype('.logo-work/archivo.ttf',25);small=ImageFont.truetype('.logo-work/archivo.ttf',23)
logo=Image.open('.logo-work/masks/superteam-black.png').getchannel('A');logo.thumbnail((49,42),Image.Resampling.LANCZOS);preview.paste((18,23,17),(76,55),logo)
d.text((143,61),'superteam black',font=regular,fill=(18,23,17));d.text((2480,66),'2026',font=small,fill=(81,89,75),anchor='ra')
d.line((76,137,2480,137),fill=(194,201,184),width=1)
d.line((76,1050,2480,1050),fill=(194,201,184),width=1)
d.text((76,1090),'ANNUAL IMPACT REPORT',font=regular,fill=(18,23,17));d.text((2480,1090),'2026',font=small,fill=(81,89,75),anchor='ra')
preview.save(out/'hero-logo-type-preview.png',optimize=True)
print(json.dumps({'unique':len(used),'placements':len(placements),'missing':missing,'image':str(out/'hero-logo-type-preview.png')}))
