"""Collect public original posts for review; never auto-publish crawl output."""
import sys,json,re,datetime,time
from pathlib import Path
from urllib.request import Request,urlopen
from urllib.parse import urljoin,urlparse
from concurrent.futures import ThreadPoolExecutor,as_completed
sys.path.insert(0,str(Path('.logo-work/python').resolve()))
from bs4 import BeautifulSoup

ROOT=Path('.media-work');ROOT.mkdir(exist_ok=True)
data=json.loads(Path('app/impact-data.json').read_text())
handles={t['twitter'].rstrip('/').split('/')[-1].lower():t for t in data['teams'] if t.get('twitter')}
extra=['nikkideyy','thesensedotsol']
selected=next((a.split('=',1)[1].split(',') for a in sys.argv if a.startswith('--handles=')),list(handles)+extra)
pages=int(next((a.split('=',1)[1] for a in sys.argv if a.startswith('--pages=')),5))
black=re.compile(r'@?superteam\s*black\b',re.I)
def date(post):return datetime.datetime.fromtimestamp(((int(post)>>22)+1288834974657)/1000,datetime.timezone.utc).strftime('%Y-%m-%d')
def record(url,text,media,evidence,context='original',quote=None):
 m=re.search(r'/([^/]+)/status/(\d+)',url or '')
 if not m:return
 author,post=m.groups();day=date(post)
 if not '2026-01-01'<=day<=data['asOf']:return
 authorKey=author.lower();mentioned=[t['id'] for h,t in handles.items() if re.search(r'@'+re.escape(h)+r'\b',text,re.I)]
 related=bool(black.search(text)) or bool(quote and '/superteamblack/status/' in quote.lower())
 if authorKey=='nikkideyy' and mentioned and media:related=True
 if authorKey=='superteamblack' and media:related=True
 if not related or len(text.strip())<35:return
 return {'postId':post,'author':author,'date':day,'source':f'https://x.com/{author}/status/{post}','text':text,'hasVideo':media,'teamId':handles.get(authorKey,{}).get('id'),'featuredTeamIds':mentioned,'context':context,'quoteSource':quote,'evidence':str(evidence)}
def parse(html,path):
 soup=BeautifulSoup(html,'html.parser');out=[];dates=[]
 for t in soup.select('.timeline-item, .main-tweet'):
  a=t.select_one('a.tweet-link') or t.select_one('.tweet-date a');c=t.select_one('.tweet-content')
  if not a or not c:continue
  href=a.get('href','');q=t.select_one('.quote-link');qhref=q.get('href','') if q else None
  ownVideo=any(not v.find_parent(class_='quote') and not v.find_parent(class_='quote-big') for v in t.select('video'))
  r=record(href,c.get_text(' ',strip=True),ownVideo,path,quote=qhref)
  if r:out.append(r)
  m=re.search(r'/status/(\d+)',href)
  if m and not t.select_one('.pinned'):dates.append(date(m[1]))
  for q in t.select('.quote, .quote-big'):
   a=q.select_one('.quote-link');c=q.select_one('.quote-text')
   if a and c:
    r=record(a.get('href'),c.get_text(' ',strip=True),bool(q.select('video')),path,'quoted original')
    if r:out.append(r)
 nextPage=next((a for a in reversed(soup.select('.show-more a[href]')) if 'cursor=' in a['href']),None)
 return out,nextPage,min(dates) if dates else None,max(dates) if dates else None
def crawl(handle):
 url='https://nitter.cf/'+handle+'?filter=posts';records=[];audit={'handle':handle,'pages':0,'candidates':0,'oldest':None};seen=set()
 for page in range(pages):
  path=ROOT/f'{handle}-cursor-{page}.html'
  try:
   if path.exists():html=path.read_text()
   else:
    with urlopen(Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=12) as response:html=response.read().decode()
    path.write_text(html)
   found,nextPage,oldest,newest=parse(html,path);records+=found;audit['pages']+=1;audit['oldest']=oldest
   if not nextPage or newest and newest<'2026-01-01':break
   nextUrl=urljoin(url,nextPage['href'])
   if nextUrl==url or nextUrl in seen:break
   seen.add(url)
   url=nextUrl
  except Exception as e:audit['error']=str(e);break
 audit['candidates']=len({r['postId'] for r in records});return records,audit

records=[];audits=[]
with ThreadPoolExecutor(max_workers=6) as pool:
 for future in as_completed([pool.submit(crawl,h) for h in selected]):
  found,audit=future.result();records+=found;audits.append(audit);print(json.dumps(audit),flush=True)
# Nikki's public series index links each original episode rather than its self-quote.
series=Path('/private/tmp/nikki-series.html')
if series.exists():records+=parse(series.read_text(),series)[0]
unique={r['postId']:r for r in records}
records=sorted(unique.values(),key=lambda r:(r['date'],r['postId']),reverse=True)
Path('.media-work/candidates.json').write_text(json.dumps(records,indent=2,ensure_ascii=False)+'\n')
Path('research/social-media-review.json').write_text(json.dumps({'reviewed':'2026-12-03','pagesPerAccount':pages,'accounts':audits,'missingRosterHandles':[{'id':t['id'],'name':t['name']} for t in data['teams'] if not t.get('twitter')],'candidateCount':len(records),'candidateVideos':sum(r['hasVideo'] for r in records)},indent=2,ensure_ascii=False)+'\n')
print(json.dumps({'candidates':len(records),'videos':sum(r['hasVideo'] for r in records),'accounts':len(audits)}),flush=True)
