"""Compose a seamless 16-second motion film from the report's real brand masks."""
import json,math,pathlib,shutil,subprocess,sys,os
sys.path.insert(0,str(pathlib.Path('.logo-work/python').resolve()))
from PIL import Image,ImageDraw,ImageFont

ROOT=pathlib.Path.cwd(); W,H,FPS,DURATION=1200,1100,30,16
manifest=json.loads((ROOT/'app/brand-assets.json').read_text(encoding='utf8'))
groups={g:[b for b in manifest.values() if b['group']==g] for g in ['cohort','perks']}
for group in groups.values():group.sort(key=lambda b:b['name'].lower())
output=ROOT/'public/motion';output.mkdir(parents=True,exist_ok=True)
ffmpeg=shutil.which('ffmpeg')
if not ffmpeg:
 import imageio_ffmpeg
 ffmpeg=imageio_ffmpeg.get_ffmpeg_exe()
font_path=next((p for p in [pathlib.Path(os.environ.get('REPORT_MONO_FONT','/System/Library/Fonts/SFNSMono.ttf')),pathlib.Path('C:/Windows/Fonts/consola.ttf'),pathlib.Path('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf')] if p.is_file()),None)
if not font_path:raise SystemExit('Set REPORT_MONO_FONT to a local monospace font')
font=ImageFont.truetype(str(font_path),19)
small=ImageFont.truetype(str(font_path),15)
sprites={}
def sprite(b,width,height=58):
 key=(b['id'],width,height)
 if key not in sprites:
  original=Image.open(ROOT/'.logo-work/masks'/f"{b['id']}.png").convert('RGBA')
  scale=min(width/original.width,height/original.height)
  alpha=original.getchannel('A').resize((max(1,round(original.width*scale)),max(1,round(original.height*scale))),Image.Resampling.LANCZOS)
  ink=Image.new('RGBA',alpha.size,(18,20,18,0));ink.putalpha(alpha);sprites[key]=ink
 return sprites[key]
def paste(img,b,x,y,width=150,height=58,opacity=1):
 tile=sprite(b,width,height)
 if opacity<.999:
  tile=tile.copy();tile.putalpha(tile.getchannel('A').point(lambda a:round(a*max(0,min(1,opacity)))))
 img.alpha_composite(tile,(round(x-tile.width/2),round(y-tile.height/2)))
def ease(x):x=max(0,min(1,x));return x*x*(3-2*x)
def heading(draw,label,number):
 draw.text((104,119),label,font=font,fill=(65,69,62,255))
 draw.text((1037,119),number,font=small,fill=(130,136,125,255),anchor='ra')
 draw.line((104,158,1096,158),fill=(199,203,193,255),width=1)
def lanes(group,t,label,chapter):
 img=Image.new('RGBA',(W,H),(255,255,255,255));draw=ImageDraw.Draw(img);heading(draw,label,chapter)
 rows=5;data=groups[group]
 for row in range(rows):
  y=265+row*142
  row_data=data[row::rows];direction=1 if row%2==0 else -1
  for col,b in enumerate(row_data):
   x=(col*220+direction*t*150+row*32+200)%(len(row_data)*220)-200
   fade=ease((x-5)/100)*ease((1195-x)/100)
   paste(img,b,x,y+math.sin(t*.65+col*.9+row)*7,170,65,fade)
 # Fine registration marks belong to the composition, not separate logo boxes.
 for x,y in [(79,212),(1121,212),(79,960),(1121,960)]:
  draw.line((x-5,y,x+5,y),fill=(170,177,162,255));draw.line((x,y-5,x,y+5),fill=(170,177,162,255))
 return img
def network(t):
 img=Image.new('RGBA',(W,H),(255,255,255,255));draw=ImageDraw.Draw(img);heading(draw,'SUPPORT','03 / 03')
 cx,cy=600,570
 for rx,ry in [(245,190),(430,326)]:draw.ellipse((cx-rx,cy-ry,cx+rx,cy+ry),outline=(216,221,209,255),width=1)
 nodes=[]
 for ring,group in enumerate(['cohort','perks']):
  data=groups[group];count=12 if ring else 8;rx,ry=(430,326) if ring else (245,190)
  for i in range(count):
   angle=i*2*math.pi/count+t*(.04 if ring else -.055)-math.pi/2
   x=cx+math.cos(angle)*rx;y=cy+math.sin(angle)*ry
   idx=(i*3+int(t//5))%len(data);nodes.append((data[idx],x,y,ring))
   if (i+ring)%2==0:
    draw.line((cx,cy,x,y),fill=(225,229,219,255),width=1)
    p=(t*.12+i*.17)%1
    px=cx+(x-cx)*p;py=cy+(y-cy)*p
    draw.ellipse((px-2,py-2,px+2,py+2),fill=(105,113,97,255))
 # White knockout keeps the center uncluttered while the verified logos orbit it.
 draw.ellipse((cx-123,cy-123,cx+123,cy+123),fill=(255,255,255,255))
 paste(img,manifest['superteam-black'],cx,cy,174,140)
 for b,x,y,ring in nodes:
  tile=sprite(b,145 if ring else 128,53 if ring else 45)
  draw.rounded_rectangle((x-tile.width/2-10,y-tile.height/2-7,x+tile.width/2+10,y+tile.height/2+7),radius=6,fill=(255,255,255,255))
  paste(img,b,x,y,145 if ring else 128,53 if ring else 45)
 for label,angle in [('MENTORS',-.62),('LAUNCH SUPPORT',1.55),('FOUNDER STORIES',3.6)]:
  x=cx+math.cos(angle)*143;y=cy+math.sin(angle)*145
  draw.text((x,y),label,font=small,fill=(115,123,105,255),anchor='mm')
 return img

cmd=[ffmpeg,'-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','medium','-tune','animation','-crf','19','-pix_fmt','yuv420p','-threads','4','-movflags','+faststart',str(output/'black-network.mp4')]
p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
try:
 for n in range(FPS*DURATION):
  t=n/FPS
  if t<4.5:frame=lanes('cohort',t,'COHORT','01 / 03')
  elif t<5.5:frame=Image.blend(lanes('cohort',t,'COHORT','01 / 03'),lanes('perks',t,'PERKS','02 / 03'),ease(t-4.5))
  elif t<9.5:frame=lanes('perks',t,'PERKS','02 / 03')
  elif t<10.5:frame=Image.blend(lanes('perks',t,'PERKS','02 / 03'),network(t),ease(t-9.5))
  elif t<14.5:frame=network(t)
  else:frame=Image.blend(network(t),lanes('cohort',t-DURATION,'COHORT','01 / 03'),ease((t-14.5)/1.5))
  p.stdin.write(frame.convert('RGB').tobytes())
  if n%(FPS*4)==0:print(f'Rendered {n//FPS}/{DURATION} seconds',flush=True)
finally:p.stdin.close()
if p.wait()!=0:raise SystemExit('Video encoding failed')
subprocess.run([ffmpeg,'-hide_banner','-loglevel','error','-y','-ss','2','-i',str(output/'black-network.mp4'),'-frames:v','1','-q:v','2',str(output/'black-network-poster.jpg')],check=True)
print(json.dumps({'video':'/motion/black-network.mp4','duration':DURATION,'resolution':[W,H],'bytes':(output/'black-network.mp4').stat().st_size}),flush=True)
