from pathlib import Path
import re,json
for p in Path('research/summit-scripts').glob('*.js'):
 s=p.read_text(encoding='utf8')
 for term in ['fetch(','/api/','Around the floor','gallery','frontier','photos']:
  i=s.find(term)
  if i>=0:print(p.name,term,s[max(0,i-180):i+400])
 urls=re.findall(r'["\x27]([^"\x27\s]+\.(?:jpg|jpeg|webp|png))["\x27]',s)
 if urls:print(p.name,'IMAGES',json.dumps(urls[:12]))
