"""Check rendered pages and the SEO migration without a browser dependency."""
import json, urllib.request, urllib.error, sys
from html.parser import HTMLParser
from urllib.parse import urlparse
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3000'
PATHS=['/','/products/','/about/','/services/','/contact/','/resources/','/privacy/']
PATHS += ['/products/'+x+'/' for x in ['online-ups','ups-inverter-batteries','servo-voltage-stabilizers','inverters','isolation-transformers']]
PATHS += ['/resources/'+x+'/' for x in ['choosing-a-ups','battery-replacement-checklist','ups-vs-voltage-stabilizer']]
CATALOGUE=json.loads((Path(__file__).resolve().parents[1]/'lib/catalogue.json').read_text(encoding='utf-8'))
PATHS += ['/catalogue/']+['/catalogue/'+c['slug']+'/' for c in CATALOGUE['categories']]+['/product/'+p['slug']+'/' for p in CATALOGUE['products']]
class Page(HTMLParser):
 def __init__(self): super().__init__(); self.h1=0; self.title=''; self.in_title=False; self.description=''; self.canonical=''; self.robots=''; self.links=[]; self.assets=[]; self.schemas=[]; self.schema=False; self.schema_text=''
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='h1': self.h1+=1
  if tag=='title': self.in_title=True
  if tag=='meta' and a.get('name')=='description': self.description=a.get('content','')
  if tag=='meta' and a.get('name')=='robots': self.robots=a.get('content','')
  if tag=='link' and a.get('rel')=='canonical': self.canonical=a.get('href','')
  if tag=='a' and a.get('href','').startswith('/'): self.links.append(a['href'])
  if tag=='img':
   assert 'alt' in a, 'Image missing alt attribute'
   assert a.get('width') and a.get('height'), 'Image missing explicit dimensions'
   self.assets.append(a['src'])
  if tag=='script' and a.get('type')=='application/ld+json': self.schema=True; self.schema_text=''
 def handle_data(self,data):
  if self.in_title:self.title+=data
  if self.schema:self.schema_text+=data
 def handle_endtag(self,tag):
  if tag=='title':self.in_title=False
  if tag=='script' and self.schema:self.schemas.append(json.loads(self.schema_text));self.schema=False
def get(path):
 with urllib.request.urlopen(BASE+path,timeout=90) as r:return r.status,r.read().decode('utf-8')
def check_page(path):
 status,html=get(path);p=Page();p.feed(html)
 assert status==200,(path,status)
 assert p.h1==1,(path,'H1 count',p.h1)
 assert p.title and p.description,(path,'Missing title or description')
 assert urlparse(p.canonical).path==path,(path,'Canonical',p.canonical)
 assert 'noindex' in p.robots,(path,'Preview indexing guard missing')
 assert any(s.get('@type')=='LocalBusiness' for s in p.schemas),(path,'Missing business schema')
 if path.startswith('/product/'):
  item=next(i for i in CATALOGUE['products'] if '/product/'+i['slug']+'/'==path)
  expected='Service' if item['kind']=='service' else 'Product'
  assert any(s.get('@type')==expected for s in p.schemas),(path,'Missing item schema')
  assert len([s for s in p.schemas if s.get('@type')=='BreadcrumbList'])==1,(path,'Missing breadcrumbs')
 if path.startswith('/catalogue/') and path!='/catalogue/':
  c=next(c for c in CATALOGUE['categories'] if '/catalogue/'+c['slug']+'/'==path)
  assert any(s.get('@type')=='CollectionPage' and s.get('mainEntity',{}).get('numberOfItems')==len(c['productIds']) for s in p.schemas),(path,'Category inventory mismatch')
 return path,p
with ThreadPoolExecutor(max_workers=4) as pool:
 pages=[]
 for n,result in enumerate(pool.map(check_page,PATHS),1):
  pages.append(result)
  if n%25==0:print('Checked',n,'/',len(PATHS),'pages',flush=True)
assert len({p.title for _,p in pages})==len(pages),'Duplicate titles'
assert len({p.description for _,p in pages})==len(pages),'Duplicate descriptions'
assets=set(a for _,p in pages for a in p.assets)
links=set(urlparse(a).path for _,p in pages for a in p.links)
assert links<=set(PATHS),('Unknown internal links',links-set(PATHS))
def check_asset(path):
 with urllib.request.urlopen(BASE+path,timeout=60) as r:assert r.status==200,path
with ThreadPoolExecutor(max_workers=5) as pool:list(pool.map(check_asset,assets|{'/favicon-32.png','/favicon-192.png','/apple-touch-icon.png','/og-image.png','/images/gelsons-power-logo@2x.webp'}))
_,robots=get('/robots.txt');assert 'Disallow: /' in robots,'Preview robots must disallow crawling'
_,sitemap=get('/sitemap.xml')
for path in PATHS:assert path+'</loc>' in sitemap,('Missing from sitemap',path)
try:get('/products/this-product-does-not-exist/');raise AssertionError('Missing product returned 200')
except urllib.error.HTTPError as e:assert e.code==404,e.code
for old,new in [('/profile.html','/about/'),('/enquiry.html','/contact/')]+[(c['legacyPath'],'/catalogue/'+c['slug']+'/') for c in CATALOGUE['categories']]:
 with urllib.request.urlopen(BASE+old,timeout=60) as r:assert urlparse(r.url).path==new,(old,r.url)
report={'pages':len(pages),'images':len(assets),'categories':len(CATALOGUE['categories']),'listings':len(CATALOGUE['products']),'checks':['unique metadata','canonical URLs','one H1','LocalBusiness, Product/Service, CollectionPage and breadcrumb schema','internal links','images','sitemap','preview robots','404','32 legacy redirects']}
(Path(__file__).resolve().parents[1]/'.sites-runtime/catalogue-verification.json').write_text(json.dumps(report,indent=2))
print(f'Validated {len(pages)} pages, {len(assets)} images, metadata, JSON-LD, local links, sitemap, robots, 404 and legacy redirects.')
