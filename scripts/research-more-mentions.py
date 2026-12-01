from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.request import Request,urlopen
from urllib.parse import quote
root=Path('research/mentions-v9');root.mkdir(exist_ok=True)
import json,re
teams=json.load(open('app/impact-data.json',encoding='utf8'))['teams']
handles={t['twitter'].rstrip('/').split('/')[-1] for t in teams if t.get('twitter')}
handles.update(['VulsightSec','ItsShad0wWalker','SuperteamTalent','rieker_noe','0xjakesaga','sagapad_icm','yuki__app','SuperteamAU','SuperteamSG','SolanaSummitOrg','orca_so','elfa_ai','birdeye_so','Quicknode','QuicknodeSolana','altitude','solflare','CDSecurity_io','SaigonButcher','sunnyteehee','shek_dev'])
queries=[('london-replies','https://nitter.gq/SuperteamBlack/status/2121939747761271224'),('perks-replies','https://nitter.gq/SuperteamBlack/status/2103053858910113979'),('vulsight2','https://nitter.gq/VulsightSec'),('shadow','https://nitter.gq/ItsShad0wWalker'),('omni-news','https://www.coinlore.com/coin/omnipair/news'),('yuki-posts','https://teapaw.org/yuki__app?filter=posts')]

def get(t):
 name,url=t
 try:
  data=urlopen(Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=25).read();(root/(name+'.html')).write_bytes(data);return name,len(data)
 except Exception as e:return name,str(e)
with ThreadPoolExecutor(max_workers=6) as pool:
 for r in pool.map(get,queries):print(r)
