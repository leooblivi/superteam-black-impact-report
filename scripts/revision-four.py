from pathlib import Path
p=Path('app/impact.js');s=p.read_text(encoding='utf8').replace("import CityPanorama from './city-panorama';","import Constellation from './constellation-scene';").replace("import ShoutoutsCarousel from './shoutouts-carousel';","import TweetWall from './tweet-wall';\nimport EventSections from './event-sections';").replace('<CityPanorama data={D}','<Constellation data={D}').replace('<ShoutoutsCarousel Embed={XEmbed}/>','<TweetWall Embed={XEmbed}/>').replace('<RealLife/>','<EventSections photos={D.photos}/>')
s=s.replace('Explore the wins city','Explore project wins')
p.write_text(s,encoding='utf8')
