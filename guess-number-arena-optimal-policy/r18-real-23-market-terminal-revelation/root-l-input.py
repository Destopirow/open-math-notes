import json,gzip,base64
from pathlib import Path
P=Path('../r17');D=json.loads((P/'results.json').read_text())
def part(k):
 o=[]
 for fn,h,n in D['parts'][k]:
  b=(P/fn).read_text()
  if fn.endswith('.gz64'):b=''.join(gzip.decompress(base64.b64decode(l)).decode() for l in b.splitlines())
  o+=list(map(json.loads,b.splitlines()))
 return dict(o)
S={**part('seed'),**part('pivots')};R=part('registry');idx=json.loads(Path('index.json').read_text())
for f,_,_ in idx['L']:
 for line in open(f):
  i,v,q,c=json.loads(line);C=R[i][0].split(',');print(i,len(C),v,S[i]['u'][1],c['u'],*C)
