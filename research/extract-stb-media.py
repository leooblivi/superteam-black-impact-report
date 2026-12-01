from bs4 import BeautifulSoup
from pathlib import Path
import json, re, datetime
base=Path(__file__).parent
def timestamp(id):
    return datetime.datetime.fromtimestamp(((int(id)>>22)+1288834974657)/1000,datetime.timezone.utc).isoformat().replace('+00:00','Z')
events=[]
for name in ['stb-nitter.html','stb-nitter-older.html','stb-nitter-page3.html','stb-nitter-page4.html','stb-nitter-page5.html','stb-oct22.html','stb-twiscan.html']:
    soup=BeautifulSoup((base/name).read_text(encoding='utf-8'),'html.parser')
    if 'twiscan' not in name:
        for block in soup.select('.main-tweet' if name=='stb-oct22.html' else '.timeline-item'):
            link=block.select_one('a.tweet-link') or block.select_one('.tweet-date a')
            if not link:continue
            m=re.search(r'/([^/]+)/status/(\d+)',link.get('href',''))
            if not m:continue
            author,id=m.groups();date=timestamp(id)
            content=block.select_one('.tweet-content')
            if date<'2026-07-01' or date>'2026-11-26':continue
            ownmedia=[e for e in block.select('video,img') if not e.find_parent(class_='quote') and not e.find_parent(class_='quote-big') and 'avatar' not in e.get('class',[])]
            events.append({'postId':id,'author':author,'source':f'https://x.com/{author}/status/{id}','publishedAt':date,'date':date[:10],'isRepost':bool(block.select_one('.retweet-header')) or author.lower()!='superteamblack','rawText':content.get_text(' ',strip=True) if content else '', 'videos':[{'poster':v.get('poster'),'playbackUrl':v.source.get('src') if v.source else None} for v in ownmedia if v.name=='video'],'images':[v.get('src') for v in ownmedia if v.name=='img' and '/media/' in v.get('src','')],'quoteSources':[a.get('href') for a in block.select('.quote-link')],'evidenceFile':name})
    else:
        for content in soup.select('div[id^="clamp-"]'):
            m=re.match(r'clamp-(\d+)-(\d+)',content['id'])
            if not m:continue
            id,retweet=m.groups();date=timestamp(id)
            block=content.parent
            media=block.select('img[data-type="video"]')
            if date<'2026-07-01' or date>'2026-11-26':continue
            events.append({'postId':id,'source':f'https://x.com/SuperteamBlack/status/{id}','author':'SuperteamBlack','publishedAt':date,'date':date[:10],'isRepost':retweet!='0','rawText':content.get_text(' ',strip=True),'videos':[{'poster':v.get('data-poster'),'playbackUrl':v.get('data-link')} for v in media],'images':[v.get('data-link') for v in block.select('img[data-link]') if v.get('data-type')!='video'],'evidenceFile':name})
(base/'stb-extracted.json').write_text(json.dumps(events,indent=2,ensure_ascii=False),encoding='utf-8')
for e in events:print(e['date'],e['author'],'REPOST' if e['isRepost'] else 'OWN',e['postId'],len(e['videos']),len(e['images']),e['rawText'][:180].encode('ascii','replace').decode())
