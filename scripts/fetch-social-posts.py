"""Fetch public post evidence into ignored working files for manual review."""
import json,sys
from pathlib import Path
from urllib.request import Request,urlopen
from concurrent.futures import ThreadPoolExecutor,as_completed
root=Path('.media-work/posts');root.mkdir(parents=True,exist_ok=True)
rows=json.loads(Path('.media-work/candidates.json').read_text())
rows.append({'postId':'2128088364486439006','author':'hawkfi_'})
rows={r['postId']:r for r in rows}
def get(r):
 post=r['postId'];path=root/(post+'.json')
 try:
  if path.exists():d=json.loads(path.read_text())
  else:
   temp=Path('/private/tmp/media-'+post+'.json')
   if temp.exists():d=json.loads(temp.read_text())
   else:
    url='https://api.fxtwitter.com/'+r['author']+'/status/'+post
    with urlopen(Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=15) as response:d=json.load(response)
   path.write_text(json.dumps(d))
  t=d.get('tweet',{});videos=t.get('media',{}).get('videos',[]) if t.get('media') else []
  return {'postId':post,'author':r['author'],'code':d.get('code'),'videos':len(videos),'text':t.get('text','')[:100]}
 except Exception as e:return {'postId':post,'author':r['author'],'error':str(e)}
with ThreadPoolExecutor(max_workers=6) as pool:
 for f in as_completed([pool.submit(get,r) for r in rows.values()]):print(json.dumps(f.result(),ensure_ascii=False),flush=True)
