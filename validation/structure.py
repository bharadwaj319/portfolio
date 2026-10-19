import json, re
from pathlib import Path
from lxml import html
snapshots = json.loads(Path('/tmp/bd-portfolio-snapshots.json').read_text())
projects = set(re.findall(r"id:'([^']+)',number:", Path('dist/data.js').read_text()))
allowed = {'/', '/work', '/skills', '/profile', '/assets'} | {'/project/' + p for p in projects}
checks = 0
for snapshot in snapshots:
    doc = html.fromstring(snapshot['html'])
    ids = doc.xpath('//@id')
    assert len(ids) == len(set(ids)), (snapshot['name'], 'duplicate id')
    assert len(doc.xpath('//h1')) == 1, (snapshot['name'], 'one h1')
    checks += 2
    for a in doc.xpath('//a[@href]'):
        href = a.get('href')
        if href.startswith('#/'):
            assert href[1:].split('?')[0] in allowed, (snapshot['name'], href)
            checks += 1
        elif href.startswith('#skill-'):
            assert href[1:] in ids, (snapshot['name'], href)
            checks += 1
        else:
            assert href.startswith('mailto:'), (snapshot['name'], href)
    for field in doc.xpath('//input|//select'):
        assert field.get('id')
        assert field.xpath('ancestor::label') or doc.xpath('//label[@for="' + field.get('id') + '"]')
        checks += 1
    for button in doc.xpath('//button[@data-filter]'):
        assert button.get('aria-pressed') in ['true', 'false']
        checks += 1
    assert doc.get('lang') in ['en', 'de']
css = Path('dist/style.css').read_text()
assert css.count('{') == css.count('}')
assert '@import' not in css
for name in ['data.js', 'script.js', 'style.css', 'favicon.svg']:
    assert (Path('dist') / name).is_file()
print(f'{checks} structural, route-target and accessibility-label checks passed across {len(snapshots)} rendered documents. CSS delimiters and local assets verified.')
