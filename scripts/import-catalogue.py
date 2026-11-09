"""Build a reviewable catalogue from the audited facts; never invent specifications."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import json,re,hashlib,urllib.request,time,collections,threading
ROOT=Path(__file__).resolve().parents[1]
audit=json.loads((ROOT/'catalogue-audit.json').read_text(encoding='utf-8'))
cache=ROOT/'.sites-runtime/catalogue-images';cache.mkdir(parents=True,exist_ok=True)
groups=[('ups','UPS systems'),('batteries','Batteries'),('inverters','Inverters'),('power-quality','Voltage & power quality'),('transformers','Transformers'),('services','Service & rental')]
family_map={
 'ups':['online-ups','ups','computer-ups','delta-online-ups','igbt-online-ups','uninterruptible-power-supply','bpe-ups','three-phase-online-ups-systems'],
 'batteries':['inverter-batteries','ups-battery','smf-battery','tubular-battery','exide-battery','golf-cart-batteries','traction-battery','lead-acid-battery','battery'],
 'inverters':['ups-inverter','sine-wave-inverter','home-inverter','microtek-inverters','inverters'],
 'power-quality':['voltage-stabilizer','servo-voltage-stabilizer','automatic-voltage-regulator','power-capacitor'],
 'transformers':['isolation-transformer'],'services':['ups-rental-service','repairing-service','amc-service']}
def slug(s):return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
def title(s):
 for a,b in [('Ups','UPS'),('Smf','SMF'),('Igbt','IGBT'),('Amc','AMC'),('Bpe','BPE')]:s=re.sub(r'\b'+a+r'\b',b,s)
 return s
def family(name,default):
 s=name.lower()
 if default=='services':return 'services'
 if any(t in s for t in ['repair','service','rental','amc']):return 'services'
 if any(t in s for t in ['battery','batteries','dry cell']):return 'batteries'
 if any(t in s for t in ['stabiliz','regulator','capacitor']):return 'power-quality'
 if 'transformer' in s:return 'transformers'
 if 'inverter' in s:return 'inverters'
 if 'ups' in s or 'power supply' in s:return 'ups'
 return default
def image_file(url):return hashlib.sha256(url.encode()).hexdigest()[:16]+'.webp'
assets=sorted({url for c in audit['categories'] for p in c['listings'] for url in p['imageSources']})
failed=[];done=0;lock=threading.Lock()
def download(url):
 global done
 target=cache/(image_file(url)+'.source')
 if not target.exists():
  for attempt in range(3):
   try:
    req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'})
    with urllib.request.urlopen(req,timeout=35) as r:
     if not r.headers.get('Content-Type','').startswith('image/'):raise ValueError('Not an image')
     target.write_bytes(r.read())
    break
   except Exception as e:
    if attempt==2:failed.append({'url':url,'error':str(e)})
    else:time.sleep(attempt+1)
 with lock:
  done+=1
  if done%40==0:print('Images',done,'/',len(assets),flush=True)
 return url
with ThreadPoolExecutor(max_workers=6) as pool:list(pool.map(download,assets))
failed_urls={f['url'] for f in failed}
products=[];categories=[];used=set();reviews=[]
for c in audit['categories']:
 group=next(k for k,v in family_map.items() if c['slug'] in v)
 ids=[]
 for p in c['listings']:
  name=title(p['title']);specs=p['specifications'];lookup={s['label'].lower():s['value'] for s in specs}
  kind=family(name,group);brand=lookup.get('brand','').strip();model=lookup.get('model name/number',lookup.get('model name',''))
  capacity=lookup.get('capacity',lookup.get('battery capacity',lookup.get('power','')))
  base=slug(name);urlslug=base
  if urlslug in used:
   suffix=slug(' '.join(x for x in [brand,model,capacity] if x))
   urlslug=base+'-'+(suffix or p['sourceId'][:6])
  if urlslug in used:urlslug+='-'+p['sourceId'][:6]
  used.add(urlslug)
  # Keep variant labels useful while preserving every source listing.
  qualifiers=[]
  for v in [brand,capacity,model]:
   if v and v.lower() not in name.lower() and v.lower() not in ' '.join(qualifiers).lower():qualifiers.append(v)
  variant=' · '.join(qualifiers[:3])
  confirmations=[];excluded=set()
  online=any('online' in v.lower() for k,v in lookup.items() if k in ['type','ups topology'])
  offline=any('offline' in v.lower() for k,v in lookup.items() if k in ['type','ups topology'])
  if online and offline:confirmations.append('UPS topology');excluded.update(['type','ups topology'])
  phase_values=[v.lower() for k,v in lookup.items() if k in ['phase','configuration','phase configuration']]
  inputs=set()
  for v in phase_values:
   m=re.search(r'([13])\s*phase\s*(?:in|input)',v)
   if m:inputs.add(m[1])
  if len(inputs)>1:confirmations.append('input/output phase configuration');excluded.update(['phase','configuration','phase configuration'])
  title_capacity=re.search(r'(\d+(?:\.\d+)?)\s*kva',name.lower())
  spec_capacity=re.search(r'(\d+(?:\.\d+)?)\s*kva',capacity.lower())
  if title_capacity and spec_capacity and title_capacity[1]!=spec_capacity[1]:confirmations.append('capacity');excluded.add('capacity')
  known_brands=['Amaron','Exide','Microtek','Luminous','Numeric','APC','Delta','Eaton','Vertiv','Socomec','Trojan','Hitachi','Eternity','Fuji','UTL','BPE','Emerson','Uniline']
  title_brand=next((b for b in known_brands if b.lower() in name.lower()),None)
  if title_brand and brand and title_brand.lower() not in brand.lower() and not (title_brand=='Amaron' and 'quanta' in brand.lower()):confirmations.append('brand');excluded.add('brand');brand=''
  canonical_brands=known_brands+['Gelsons Power','Gelsons','PCS','Quanta','Servomax','Servo','Local Brand','Other Brand','Reputed Make','Malde','REO']
  brand=next((b for b in canonical_brands if b.lower()==brand.lower()),brand)
  if excluded:reviews.append({'product':name,'slug':urlslug,'sourceUrl':p['sourceUrl'],'confirm':confirmations,'withheldFields':[s for s in specs if s['label'].lower() in excluded]})
  safe=[s for s in specs if s['label'].lower() not in excluded]
  if 'capacity' in excluded:capacity=''
  qualifiers=[]
  for v in [brand,capacity,model]:
   if v and v.lower() not in name.lower() and v.lower() not in ' '.join(qualifiers).lower():qualifiers.append(v)
  variant=' · '.join(qualifiers[:3])
  photo_urls=[u for u in p['imageSources'] if u not in failed_urls]
  price=re.search(r'Rs\s*([\d,.]+)\s*/\s*(.*?)\s*Get Best Price',p['listedPrice'] or '',re.I)
  photos=[{'src':'/images/catalogue/'+image_file(u),'source':u} for u in photo_urls]
  product={'id':p['sourceId'],'slug':urlslug,'name':name,'variant':variant,'categorySlug':c['slug'],'family':kind,'brand':brand,'model':model,'capacity':capacity,'kind':'service' if kind=='services' else 'product','specifications':safe,'images':photos,'brochureUrl':p['brochureUrl'],'videoUrl':p.get('videoUrl'),'minimumOrder':p.get('minimumOrder'),'sourceUrl':p['sourceUrl'],'sourceIndex':p['sourceIndex'],'confirmations':confirmations,'price':{'amount':price[1],'unit':price[2]} if price else None}
  products.append(product);ids.append(p['sourceId'])
 categories.append({'slug':c['slug'],'name':title(c['name']),'family':group,'productIds':ids,'sourceUrl':c['sourceUrl'],'legacyPath':c['legacyPath'],'advertisedCount':c['advertisedCount']})
result={'auditedAt':audit['auditedAt'],'groups':[{'id':k,'name':v} for k,v in groups],'categories':categories,'products':products}
(ROOT/'lib/catalogue.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
(ROOT/'catalogue-review.json').write_text(json.dumps({'fieldConflicts':reviews,'failedImages':failed,'countDiscrepancies':[{'category':c['slug'],'advertised':c['advertisedCount'],'retrieved':c['parsedCount']} for c in audit['categories'] if c['advertisedCount']!=c['parsedCount']]},ensure_ascii=False,indent=2),encoding='utf-8')
(ROOT/'.sites-runtime/catalogue-image-manifest.json').write_text(json.dumps([{'source':u,'input':str(cache/(image_file(u)+'.source')),'output':'public/images/catalogue/'+image_file(u)} for u in assets if u not in failed_urls],indent=2))
existing=json.loads((ROOT/'asset-sources.json').read_text(encoding='utf-8'))
existing=[a for a in existing if not a.get('file','').startswith('catalogue/')]
existing += [{'file':'catalogue/'+image_file(u),'source':u} for u in assets if u not in failed_urls]
(ROOT/'asset-sources.json').write_text(json.dumps(existing,indent=2),encoding='utf-8')
print('Imported',len(categories),'categories and',len(products),'listings;',len(reviews),'field conflicts;',len(failed),'failed images.',flush=True)
