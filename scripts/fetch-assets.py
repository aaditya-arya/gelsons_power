from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
import urllib.request, json

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public' / 'images'
OUT.mkdir(parents=True, exist_ok=True)
class Images(HTMLParser):
    def __init__(self): super().__init__(); self.images=[]
    def handle_starttag(self, tag, attrs):
        if tag=='img': self.images.append(dict(attrs))
def fetch(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent':'Mozilla/5.0'}), timeout=40).read()
sources=[]
def save(name,url):
    data=fetch(url); (OUT/name).write_bytes(data); sources.append({'file':name,'source':url}); print(name,len(data))
p=Images(); p.feed((ROOT/'.sites-runtime/profile.html').read_text(encoding='utf-8'))
names={'Gelsons Power Solutions':'original-logo.jpg','Warehouse Facilities':'battery-installation.jpg','Warehousing and Packaging':'packaging.jpg','Our Infrastructure':'facility.jpg','Our Warehouse':'warehouse.jpg'}
jobs=[(names[a['alt']],a.get('data-zoom',a.get('dataimg'))) for a in p.images if a.get('alt') in names]
def product(item):
    slug,name,term=item
    text=fetch('http://www.gelsonspower.in/'+slug+'.html').decode('utf-8')
    parser=Images(); parser.feed(text)
    for a in parser.images:
        if term.lower() in a.get('alt','').lower() and a.get('dataimg',a.get('src','')).startswith('http'):
            save(name,a.get('data-zoom',a.get('dataimg',a.get('src')))); return
    print('No product asset',slug)
with ThreadPoolExecutor(max_workers=5) as pool:
    list(pool.map(lambda item: save(*item),jobs))
    list(pool.map(product,[('online-ups','ups.jpg','3kVA Online UPS'),('ups-battery','battery.jpg','Amaron Quanta'),('voltage-stabilizer','stabilizer.jpg','Servo Voltage Stabilizer'),('isolation-transformer','transformer.jpg','Single Phase Isolation Transformer'),('ups-inverter','inverter.jpg','Sine Wave')]))
(ROOT/'asset-sources.json').write_text(json.dumps(sources,indent=2))
