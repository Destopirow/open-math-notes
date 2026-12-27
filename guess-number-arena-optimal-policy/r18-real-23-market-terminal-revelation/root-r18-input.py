import json,gzip,base64
from pathlib import Path
P=Path('../r17'); D=json.loads((P/'results.json').read_text())
def part(k):
    out=[]
    for fn,h,n in D['parts'][k]:
        b=(P/fn).read_text()
        if fn.endswith('.gz64'): b=''.join(gzip.decompress(base64.b64decode(x)).decode() for x in b.splitlines())
        out += [json.loads(x) for x in b.splitlines()]
    return dict(out)
se={**part('seed'),**part('pivots')}
reg=part('registry')
for i,s,q in map(json.loads,Path('r-scout-000.jsonl').read_text().splitlines()):
    assert s>se[i]['v'][2];se[i]['v'][2]=s
index=json.loads(Path('index.json').read_text())
rows=[]
for f,h,n in index['R']:
    for x in Path(f).read_text().splitlines():
        si,b=x.split();i=int(si);r=json.loads(gzip.decompress(base64.b64decode(b)));s=se[i];names=reg[i][0].split(',')
        floor=min(s['u'][2],max(s['floor'],*s['v']))
        rows.append((i,len(names),floor,s['u'][2],r[0],*names))
assert len(rows)==len(set(x[0] for x in rows))==733
for row in rows: print(*row)
