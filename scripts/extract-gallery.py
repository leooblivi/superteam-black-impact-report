from pathlib import Path
from html.parser import HTMLParser
import json,re
class Images(HTMLParser):
 def __init__(self):super().__init__();self.img=[];self.scripts=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='img':self.img.append({k:v for k,v in a.items() if k in ['src','alt']})
  if tag=='script' and a.get('src'):self.scripts.append(a['src'])
p=Images();s=Path('research/singapore-gallery.html').read_text(encoding='utf8');p.feed(s);s+=''.join(x.read_text(encoding='utf8') for x in Path('research/summit-scripts').glob('*.js'))
urls=list(dict.fromkeys(re.findall(r'(?:https://[^\s"<>\\]+|/media/[^\s"<>\\]+)\.(?:jpg|jpeg|webp|png)',s)))
photos=[x for x in urls if any(k in x.lower() for k in ['gallery','photo','floor','stage','frontier'])]
print('PHOTOS',json.dumps(photos[:8]));print('COUNT',len(photos));Path('research/singapore-photo-urls.json').write_text(json.dumps(photos,indent=2))
print('SCRIPTS',json.dumps(p.scripts))
for token in ['floor','Frontier','gallery','photos']:
 i=s.find(token);print(token,s[max(0,i-100):i+250])
