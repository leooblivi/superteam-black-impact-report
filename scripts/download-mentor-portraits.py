"""Read transient Notion cover URLs from stdin; save only image assets."""
import json, sys
from pathlib import Path
from urllib.request import Request, urlopen
from io import BytesIO
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

def download(item):
    target = Path('public' + item['portrait'])
    if target.exists():
        return {'id': item['id'], 'status': 'retained'}
    with urlopen(Request(item['url'], headers={'User-Agent': 'Mozilla/5.0'}), timeout=25) as response:
        picture = ImageOps.exif_transpose(Image.open(BytesIO(response.read()))).convert('RGB')
    picture.thumbnail((960, 1200))
    target.parent.mkdir(parents=True, exist_ok=True)
    picture.save(target, 'WEBP', quality=88)
    return {'id': item['id'], 'status': 'downloaded', 'width': picture.width, 'height': picture.height}

with ThreadPoolExecutor(max_workers=6) as pool:
    for line in sys.stdin:
        if line.strip() == 'END':
            break
        for result in pool.map(download, json.loads(line)):
            print(json.dumps(result), flush=True)
