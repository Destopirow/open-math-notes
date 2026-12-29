from pathlib import Path
import json,itertools,collections,numpy as np
P=next(Path('work').glob('cold-*'))
W=json.loads(Path('inputs/names.json').read_text())
f=[l.split() for l in (P/'work/forms4.txt').read_text().splitlines()]
rows=json.loads(Path('inputs/r51-candidates.json').read_text())
ix={s:i for i,s in enumerate(W)}; flip=np.array([ix[s.translate(str.maketrans('12','21'))] for s in W])
assert all(len(W[i])==len(W[j]) for i,j in enumerate(flip)); assert len(set(flip))==len(W)
def lcs(q,t):
 masks={c:sum(1<<i for i,d in enumerate(t) if d==c) for c in set(t)}
 s=0
 for c in q:
  x=s|masks.get(c,0);s=x&~(x-((s<<1)|1))
 return s.bit_count()
def proj(pa):
 x=set(pa);return [''.join(c for c in t if c in x) for t in W]
seen={}; res=[];n8=n9=0
for pa,ids,_ in rows:
 projected=proj(pa);patterns=set(projected)
 for i in ids:
  sig,a,b,q=f[i];n8+=int(a);n9+=int(b)
  q=q.translate(str.maketrans('0123',pa));values={t:lcs(q,t) for t in patterns}
  k=np.fromiter((values[t] for t in projected),dtype=np.uint8,count=len(W));assert k.min()>=1
  I=[]
  for y in range(1,5):
   m=k==y; v=min(np.packbits(m).tobytes(),np.packbits(m[flip]).tobytes())
   I.append(seen.setdefault(v,len(seen)))
  res.append([pa,i,q,I,int(a),int(b)])
assert len(seen)==4186 and len(res)==2073 and (n8,n9)==(131274,489427)
assert b''.join(seen)==(P/'cells.bin').read_bytes()
assert res==json.loads((P/'wr.json').read_text())
print('Independent shape/bit-LCS residual rows',len(res),'canonical cells',len(seen),'width counts',n8,n9)
