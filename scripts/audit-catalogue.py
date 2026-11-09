"""Inventory the client's published catalogue and preserve source evidence.
Requires beautifulsoup4. Raw snapshots remain in ignored .sites-runtime/.
"""
from pathlib import Path
from bs4 import BeautifulSoup
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urljoin,urlparse
from datetime import datetime,timezone
import urllib.request,re,json,time,hashlib

ROOT=Path(__file__).resolve().parents[1]
CACHE=ROOT/'.sites-runtime/catalogue-source';CACHE.mkdir(parents=True,exist_ok=True)
ORIGIN='https://www.gelsonspower.in/'
def clean(text):return re.sub(r'\s+',' ',text.replace('\ufffd',' ').replace('\xa0',' ')).strip()
def fetch(path):
 target=CACHE/path
 if target.exists():return target.read_text(encoding='utf-8')
 for attempt in range(3):
  try:
   req=urllib.request.Request('http://www.gelsonspower.in/'+path,headers={'User-Agent':'Mozilla/5.0'})
   with urllib.request.urlopen(req,timeout=45) as r:raw=r.read()
   text=raw.decode('utf-8',errors='replace')
   if '<html' not in text.lower() or '403 Forbidden' in text[:300]:raise ValueError('Not a catalogue page')
   target.write_text(text,encoding='utf-8');return text
  except Exception:
   if attempt==2:raise
   time.sleep(1+attempt)
def soup(path):return BeautifulSoup(fetch(path),'html.parser')
def category_links(doc):
 result={}
 for a in doc.select('a[href]'):
  title=clean(a.get_text(' ',strip=True));m=re.search(r'\((\d+)\)$',title)
  path=urlparse(urljoin(ORIGIN,a['href'])).path.lstrip('/')
  if m and path.endswith('.html') and urlparse(urljoin(ORIGIN,a['href'])).netloc=='www.gelsonspower.in':
   result[path]={'legacyPath':'/'+path,'sourceUrl':ORIGIN+path,'name':clean(title[:m.start()]),'advertisedCount':int(m[1])}
 return result
categories=category_links(soup('online-ups.html'))
categories.update(category_links(soup('sitemap.html')))
def parse(item):
 path,category=item;doc=soup(path);cards=[]
 for index,card in enumerate(doc.select('.prdCard')):
  h=card.find('h2')
  if not h:continue
  title=clean(h.get_text(' ',strip=True));image=card.find('img',attrs={'dataimg':True})
  specs=[]
  for row in card.select('.prdCardDesTbl tr'):
   cells=row.find_all(['td','th'])
   if len(cells)>=2:specs.append({'label':clean(cells[0].get_text(' ',strip=True)),'value':clean(cells[1].get_text(' ',strip=True))})
  source_images=[]
  if image:
   for src in (image.get('data-multiimg','')+','+image.get('dataimg','')).split(','):
    if src.startswith('https://5.imimg.com/') and src not in source_images:source_images.append(src)
  brochure=re.search(r"window.open\(['\"](https://pdf\.indiamart\.com/[^'\"]+)",str(card))
  primary=source_images[0] if source_images else ''
  # Image filename and manufacturer/model disambiguate identically named listings.
  identity=hashlib.sha256((primary+'|'+json.dumps(specs,sort_keys=True)).encode()).hexdigest()[:10]
  anchors=[a.get('name',a.get('id','')) for a in card.select('[name],[id]') if not re.match(r'^(index_|desc|blur_|pvdo|zoom|thumbnail|bck_|main|prod_|count)',a.get('name',a.get('id','')))]
  price=card.select_one('.prdCardP')
  moq=next((clean(p.get_text(' ',strip=True)).split(':',1)[-1].strip() for p in card.select('.prdCardNameP p') if 'Minimum Order Quantity' in p.get_text()),None)
  video=image.get('data-vdocode','') if image else ''
  cards.append({'sourceId':identity,'title':title,'sourceUrl':category['sourceUrl'],'sourceIndex':index+1,'specifications':specs,'imageSources':source_images,'brochureUrl':brochure.group(1) if brochure else None,'videoUrl':'https://www.youtube.com/watch?v='+video if re.fullmatch(r'[A-Za-z0-9_-]{11}',video) else None,'minimumOrder':moq,'listedPrice':clean(price.get_text(' ',strip=True)) if price else None,'anchors':anchors})
 category['listings']=cards;category['parsedCount']=len(cards)
 category['slug']=path[:-5]
 print(path,len(cards),'/',category['advertisedCount'],flush=True)
 return category
with ThreadPoolExecutor(max_workers=5) as pool:parsed=list(pool.map(parse,categories.items()))
result={'sourceOrigin':ORIGIN,'auditedAt':datetime.now(timezone.utc).isoformat(),'categories':parsed}
(ROOT/'catalogue-audit.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
print('TOTAL',len(parsed),'categories,',sum(c['parsedCount'] for c in parsed),'listings',flush=True)
