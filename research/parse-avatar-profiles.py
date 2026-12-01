from bs4 import BeautifulSoup
from pathlib import Path
import json,re
root=Path(__file__).parent
results=[]
for p in (root/'avatar-profiles').glob('*.html'):
    soup=BeautifulSoup(p.read_text(encoding='utf-8'),'html.parser')
    card=soup.select_one('.profile-card')
    candidates=[]
    if card:
        for i in card.select('img'):
            if '/profile_images/' in i.get('src',''):candidates.append({'url':i.get('src'),'alt':i.get('alt'),'kind':'scoped_profile_card'})
    for m in soup.select('meta'):
        if (m.get('property')or m.get('name')) in ['og:image','twitter:image'] and '/profile_images/' in m.get('content',''): candidates.append({'url':m.get('content'),'kind':'profile_metadata'})
    profile=card.get_text(' ',strip=True)[:450] if card else None
    title=soup.title.get_text() if soup.title else None
    results.append({'handle':p.stem,'title':title,'profileText':profile,'candidates':candidates,'status':'resolved' if candidates else 'unresolved','evidenceFile':str(p)})
(root/'corrected-avatar-sources.json').write_text(json.dumps(results,indent=2),encoding='utf-8')
print(json.dumps(results,indent=2,ensure_ascii=True))
