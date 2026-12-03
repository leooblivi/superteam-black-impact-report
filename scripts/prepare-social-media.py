"""Prepare manually curated media; raw public responses stay in ignored scratch files."""
import sys, json, re, datetime
from pathlib import Path
from urllib.request import Request, urlopen
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from PIL import Image, ImageOps

curation = json.loads(Path('research/social-media-curation.json').read_text())
originals = json.loads(Path('app/impact-data.json').read_text())['videos']
def key(video):
    return re.search(r'/(?:amplify_video|ext_tw_video)/(\d+)/', video['playbackUrl'])[1]
existing = {key(v): v for v in originals}
def prepare(row):
    post = row['postId']
    cached = Path('.media-work/posts') / (post + '.json')
    if not cached.exists():
        cached.parent.mkdir(parents=True, exist_ok=True)
        with urlopen(Request(f'https://api.fxtwitter.com/{row["author"]}/status/{post}', headers={'User-Agent': 'Mozilla/5.0'}), timeout=20) as response:
            cached.write_text(json.dumps(json.load(response)))
    tweet = json.loads(cached.read_text())['tweet']
    video, = tweet['media']['videos']
    formats = [f for f in video['formats'] if f.get('container') == 'mp4' and f.get('codec') == 'h264']
    # 720p provides a browser-compatible stream without preloading a large film.
    def width(f):
        match = re.search(r'/(\d+)x(\d+)/', f['url'])
        return min(map(int, match.groups())) if match else 0
    preferred = [f for f in formats if 0 < width(f) <= 720]
    stream = max(preferred or formats, key=lambda f: f.get('bitrate', 0))
    media_id = str(video['id'])
    poster = existing.get(media_id, {}).get('poster', f'/media/videos/social-{post}.webp')
    target = Path('public' + poster)
    if not target.exists():
        with urlopen(Request(video['thumbnail_url'], headers={'User-Agent': 'Mozilla/5.0'}), timeout=20) as response:
            picture = ImageOps.exif_transpose(Image.open(BytesIO(response.read()))).convert('RGB')
        picture.thumbnail((1280, 1280))
        target.parent.mkdir(parents=True, exist_ok=True)
        picture.save(target, 'WEBP', quality=86)
    day = datetime.datetime.fromtimestamp(((int(post) >> 22) + 1288834974657) / 1000, datetime.timezone.utc).strftime('%Y-%m-%d')
    return {**row, 'id': 'social-' + post, 'date': day, 'mediaId': media_id, 'poster': poster, 'posterUrl': video['thumbnail_url'], 'playbackUrl': stream['url'], 'format': 'mp4', 'duration': video['duration'], 'width': video['width'], 'height': video['height']}

with ThreadPoolExecutor(max_workers=5) as pool:
    videos = list(pool.map(prepare, curation['videos']))
Path('app/social-media-data.json').write_text(json.dumps({'reviewed': curation['reviewed'], 'videos': videos}, indent=2, ensure_ascii=False) + '\n')
print(json.dumps({'prepared': len(videos), 'uniqueFilmsIncludingOriginals': len(set(existing) | {v['mediaId'] for v in videos})}))
