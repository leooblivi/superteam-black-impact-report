from pathlib import Path
from bs4 import BeautifulSoup
import json,re,datetime
out=[]
def add(url,body,evidence,context='original'):
 m=re.search(r'/([^/]+)/status/(\d+)',url or '')
 if not m:return
 author,id=m.groups();dt=datetime.datetime.fromtimestamp(((int(id)>>22)+1288834974657)/1000,datetime.timezone.utc).strftime('%Y-%m-%d')
 if not('2026-07-01'<=dt<='2026-11-25') or author.lower()=='superteamblack':return
 if not re.search(r'(?:@?superteam\s*black)',body,re.I) and context!='quote of SuperteamBlack':return
 out.append({'author':author,'date':dt,'title':body,'source':f'https://x.com/{author}/status/{id}','evidence':evidence,'context':context})
for p in list(Path('research/mentions-v9').glob('*.html'))+list(Path('research').glob('*.html')):
 soup=BeautifulSoup(p.read_text(encoding='utf8',errors='replace'),'html.parser')
 for t in soup.select('.timeline-item, .main-tweet'):
  c=t.select_one('.tweet-content');a=t.select_one('a.tweet-link') or t.select_one('.tweet-date a')
  if c and a:add(a.get('href'),c.get_text(' ',strip=True),str(p))
  q=t.select_one('.quote-text');ql=t.select_one('.quote-link')
  if q and ql:
   add(ql.get('href'),q.get_text(' ',strip=True),str(p),'quoted original')
   if c and a and '/superteamblack/status/' in ql.get('href','').lower():add(a.get('href'),c.get_text(' ',strip=True),str(p),'quote of SuperteamBlack')
 for c in soup.select('div[id^="clamp-"]'):
  id=c.get('id','').split('-')[1];card=c.parent
  links=card.select('a[href]')
  permalink=next((a['href'] for a in links if re.search(r'/en/x/[^/]+/'+id+r'$',a['href'])),None)
  if not permalink:continue
  m=re.search(r'/en/x/([^/]+)/(\d+)$',permalink)
  context='twiscan original'
  if any('/en/x/SuperteamBlack/' in a['href'] for a in links) and not re.search('superteam\s*black',c.get_text(),re.I):context='quote of SuperteamBlack'
  add('https://x.com/'+m[1]+'/status/'+m[2],c.get_text(' ',strip=True),str(p),context)
# Do not automatically ship candidates; inspect and curate original context.
unique={p['source']:p for p in out};out=list(unique.values());out.sort(key=lambda x:x['date'],reverse=True)
Path('research/mentions-v9/candidates.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf8')
existing={x['source'] for x in json.load(open('app/shoutouts-data.json',encoding='utf8'))}
for i,p in enumerate(out):
 if p['source'] not in existing:print(i,p['date'],p['source'],ascii(p['title'][:300]),p['context'])
print('ALL',len(out),'NEW',sum(p['source'] not in existing for p in out))
