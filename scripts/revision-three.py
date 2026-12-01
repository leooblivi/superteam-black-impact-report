from pathlib import Path
import json

root=Path('.')
d=json.loads(Path('research/stb-jul-nov.json').read_text(encoding='utf8'))
chosen={'2122398559362482347':'Ecosystem','2108485183045521427':'Ecosystem','2121232361597943814':'Partner','2074920267282108550':'Partner','2082813473499512833':'Ecosystem','2122392772896506335':'Program team','2103129277726413234':'Program team','2107298895881515150':'Ecosystem','2077756228369871331':'Ecosystem'}
posts=[dict(author=p['author'],date=p['date'],title=p['claim'][:100],source=p['source'],kind=chosen[p['postId']],evidence='Observed original post in STB public repost inventory; not a follower-count claim') for p in d['reposts'] if p['postId'] in chosen]
posts.insert(1,dict(author='farhaj',date='2026-11-16',title='Was great to jam! Long Superteam Black',source='https://x.com/farhaj/status/2122430757905817993',kind='Reply',evidence='Quoted reply to @SaigonButcher and @SuperteamBlack in STB post2122433167948759213; research/stb-nitter.html'))
Path('app/shoutouts-data.json').write_text(json.dumps(posts,indent=2)+'\n',encoding='utf8')
p=Path('app/impact.js');s=p.read_text(encoding='utf8')
s=s.replace("import WinsCity from './wins-city';","import CityPanorama from './city-panorama';")
s=s.replace('CohortGrid,Activity3D,CoverageChart,NewPerks,Voices','CohortGrid,Activity3D,CoverageChart,NewPerks')
s=s.replace("import {CohortGrid", "import ShoutoutsCarousel from './shoutouts-carousel';\nimport {CohortGrid",1)
s=s.replace('<WinsCity data={D}', '<CityPanorama data={D}')
s=s.replace('<Voices Embed={XEmbed}/>','<ShoutoutsCarousel Embed={XEmbed}/>')
old='<h1><span className="hero-months"><span>JUL</span><i>—</i><span>NOV</span></span><span className="hero-year">2026.</span></h1>'
new='<h1 className="report-title"><span>SUPERTEAM</span><span>BLACK</span><span>IMPACT REPORT</span></h1><p className="hero-duration">1 JULY — 25 NOVEMBER 2026</p>'
assert old in s,'Hero baseline changed; inspect before editing'
s=s.replace(old,new)
s=s.replace('<div className="hero-top"><span className="eyebrow">Superteam Black · Impact report</span><span className="report-date">1 JUL — 25 NOV 2026</span></div>','')
Path('app/impact.js').write_text(s,encoding='utf8')
p=Path('app/report-extras.js');s=p.read_text(encoding='utf8')
# The second series is explicitly dated support announcements; not all are first-ever integrations.
s=s.replace('export function Activity3D(){const max=',"export function Activity3D(){const months=D.months.map(m=>({...m,perkUpdates:D.perks.filter(p=>p.date.startsWith(m.id)).length}));const max=")
a=s.index('export function Activity3D');b=s.index('export function CoverageChart',a)
part=s[a:b].replace('D.months','months').replace('const months=months.map','const months=D.months.map').replace('m.programPosts','m.perkUpdates').replace('original STB posts','perk announcements').replace('STB original posts','Perk announcements')
colors={'#384d48':'#252525','#e4f0e8':'#ededed','#6f8980':'#888888','#203c32':'#242424','#142d24':'#141414','#6e9b81':'#777777','#e1e7de':'#dedede','#273b2c':'#242424','#d3eddb':'#dedede','#344539':'#333333','#52614d':'#555555'}
for old,new in colors.items():part=part.replace(old,new)
s=s[:a]+part+s[b:]
Path('app/report-extras.js').write_text(s,encoding='utf8')
e=Path('app/directories-data.json');v=json.loads(e.read_text(encoding='utf8'));v['artwork']={'path':'/artwork/cohort-city-wide-v3.png','source':'https://www.pinterest.com/pin/1125477763157437164/','credit':'Pixtera Art reference, AI-extended panorama','promptRecord':'research/city-art-v3.json'};e.write_text(json.dumps(v,indent=2)+'\n',encoding='utf8')
print('Revision3: hero, chart series, carousel data and panorama wired.')
