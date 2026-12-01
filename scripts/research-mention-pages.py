from pathlib import Path
from urllib.request import Request,urlopen
from urllib.parse import urljoin
from concurrent.futures import ThreadPoolExecutor
from bs4 import BeautifulSoup
root=Path('research/mentions-v9')
def crawl(handle):
 url='https://nitter.gq/'+handle+'?filter=posts';records=[]
 for page in range(5):
  try:
   data=urlopen(Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=25).read();(root/(handle+'-page'+str(page)+'.html')).write_bytes(data)
   soup=BeautifulSoup(data,'html.parser');next=soup.select_one('.show-more a[href]');records.append((handle,page,len(data)))
   if not next:break
   url=urljoin(url,next['href'])
  except Exception as e:records.append((handle,str(e)));break
 return records
with ThreadPoolExecutor(max_workers=4) as pool:
 for result in pool.map(crawl,['VulsightSec','ItsShad0wWalker','SuperteamAU','omnipair']):print(result)
