"""One-off, reviewed import of the official Gelsons client portfolio.

Run after downloading the source snapshots into .sites-runtime/official.
Source logos are preserved; optimise-official-clients.mjs creates web assets.
"""
import json, re, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / '.sites-runtime/official'
NAMES = {
    1: 'Future Group', 2: 'HCL', 3: 'HP', 4: 'Ingram Micro',
    5: 'Jaypee Group', 6: 'Kumarji', 7: 'Meghmani Industries', 8: 'Nirma',
    9: 'Raajratna', 10: 'Metropolis', 11: 'Tata Consultancy Services', 12: 'Torrent Power',
    13: 'Indian Air Force', 14: 'ONGC', 15: 'Bharat Electronics', 16: 'BSNL',
    17: 'Bhabha Atomic Research Centre', 18: 'Gujarat Energy Transmission Corporation',
    19: 'Gujarat Law Society', 20: 'ISRO', 21: 'Pandit Deendayal Petroleum University', 22: 'Physical Research Laboratory',
    23: 'Western Railway', 24: 'Canara Bank', 25: 'Bank of Baroda', 26: 'UCO Bank',
    27: 'Dena Bank', 28: 'HDFC Bank', 29: 'State Bank of India', 30: 'Union Bank of India',
    31: 'Andhra Bank', 32: 'Axis Bank', 33: 'Baroda Gujarat Gramin Bank',
    34: 'Dena Gujarat Gramin Bank', 37: 'The Mehsana Urban Co-operative Bank',
    38: 'Punjab National Bank', 39: 'State Bank of Bikaner & Jaipur',
    40: 'Cadila Pharmaceuticals', 41: 'Intas Pharmaceuticals', 42: 'Torrent Pharmaceuticals',
    43: 'Marck', 44: 'Zydus Cadila', 45: 'Apollo Hospitals', 46: 'Shalby Hospitals',
    47: 'Sterling Hospitals', 48: 'CIMS Hospital', 49: 'Rajasthan Hospitals',
    50: 'Nirma University', 51: 'Ganpat University', 52: 'Gujarat University',
    54: 'Saurashtra University',
}
SECTORS = [
    {'id': 'corporate', 'name': 'Corporate', 'description': 'Businesses, technology companies, industry and commercial facilities.'},
    {'id': 'banking', 'name': 'Banking', 'description': 'Banks and financial institutions from the published client portfolio.'},
    {'id': 'government', 'name': 'Government', 'description': 'Public-sector organisations, utilities, research and infrastructure.'},
    {'id': 'pharma', 'name': 'Pharma', 'description': 'Pharmaceutical companies and healthcare manufacturing.'},
    {'id': 'hospitals', 'name': 'Hospitals', 'description': 'Hospitals and healthcare organisations.'},
    {'id': 'education', 'name': 'Education', 'description': 'Universities and educational institutions.'},
]
raw = json.loads((CACHE / 'clients-raw.json').read_text())
replacements = json.loads((CACHE / 'replacement-assets.json').read_text())
result = []
for item in raw:
    # The official page links .jpg, but the existing asset uses .jpeg.
    recovered = item['id'] == 21 and (CACHE / 'client-21-candidate.jpeg').is_file()
    if item.get('error') and not recovered:
        continue
    number = item['id']
    sector = next(c.removeprefix('filter-') for c in item['classes'] if c.startswith('filter-'))
    sector = {'university': 'education', 'web': 'pharma'}.get(sector, sector)
    if number in [19, 21]:
        sector = 'education'  # Educational institutions misfiled as government on the source.
    name = NAMES.get(number)
    slug = re.sub(r'[^a-z0-9]+', '-', (name or f'{sector}-portfolio-{number}').lower()).strip('-')
    replacement = replacements.get({8: 'nirma', 19: 'gls'}.get(number))
    source = replacement['url'] if replacement else item['source']
    source_file = Path(replacement['file'] if replacement else item['file'])
    if recovered:
        source = item['source'].removesuffix('.jpg') + '.jpeg'
        source_file = CACHE / 'client-21-candidate.jpeg'
    result.append({
        'id': str(number), 'name': name, 'sector': sector,
        'src': f'/images/clients/{slug}.webp',
        'source': item['source'], 'assetSource': source,
        'input': str(source_file),
    })
(CACHE / 'clients-import.json').write_text(json.dumps({'sectors': SECTORS, 'clients': result}, indent=2))
print(f'Prepared {len(result)} source-backed client logos across {len(SECTORS)} sectors.')
