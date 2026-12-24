from pathlib import Path
from html.parser import HTMLParser
class Check(HTMLParser):
    def __init__(self): super().__init__();self.ids=[];self.assets=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:self.ids.append(a['id'])
        if tag=='script' and a.get('src'):self.assets.append(a['src'])
        if tag=='link' and a.get('rel') in ('stylesheet','icon'):self.assets.append(a['href'])
c=Check();c.feed(Path('docs/index.html').read_text())
assert len(c.ids)==len(set(c.ids))
assert all(Path('docs',a.partition('?')[0]).is_file() for a in c.assets)
assert Path('docs/.nojekyll').is_file()
assert Path('docs/quarry.webp').is_file()
print('PASS: document shell IDs and static assets.')
