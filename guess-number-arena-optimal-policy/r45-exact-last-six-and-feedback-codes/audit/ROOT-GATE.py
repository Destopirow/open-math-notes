import json,collections,base64,zlib,hashlib,math
from pathlib import Path
D=Path('cert');O=Path('output');J=lambda p:json.loads(Path(p).read_text())
C=[s.split()[0] for s in Path('audit/root-105.txt').read_text().splitlines()]; W=[int(s.split()[1]) for s in Path('audit/root-105.txt').read_text().splitlines()]; assert (len(C),sum(W))==(105,114)
swap=str.maketrans('12','21');assert {x.translate(swap):w for x,w in zip(C,W)}==dict(zip(C,W))
def response(t,w,q,m):
 q=str(q).zfill(w)
 if m==0:return sum(c in t for c in q)
 if m==1:
  d=[[0]*(len(q)+1) for _ in range(len(t)+1)]
  for i,c in enumerate(t,1):
   for j,k in enumerate(q,1):d[i][j]=d[i-1][j-1]+1 if c==k else max(d[i-1][j],d[i][j-1])
  return d[-1][-1]
 if m==2:return tuple(sum(t.find(q[i:i+l])!=-1 for i in range(w-l+1)) for l in range(2,w+1))
 k=m-2;return tuple(sum(a==b for a,b in zip(t[x:y],q[x:y])) for x,y in [(0,k),(k,w)])
def partition(w,q,m):
 g={}
 for i,t in enumerate(C):g.setdefault(response(t,w,q,m),[]).append(i)
 return list(g.values())
raw=zlib.decompress(base64.b64decode(Path('inputs/r44-gate20.deflate').read_bytes()));p=J('records/receipts.json')['output/gate20.txt'];assert {'bytes':len(raw),'sha256':hashlib.sha256(raw).hexdigest()}==p
census={}
for l in raw.decode().splitlines():
 if l.startswith('survivor '):
  w,q,m,_,cap=map(int,l.split()[1:]);assert (w,q,m) not in census;census[w,q,m]=cap
expected={k:u for k,u in census.items() if u>=309};assert collections.Counter(k[0] for k in expected)=={2:3,3:81,4:372,7:16472}
repriced={}
for file in ['r45-seven.txt','r45-short.txt']:
 for l in (O/file).read_text().splitlines():
  if l.startswith(('repriced ','short ')):
   w,q,m,u,v=map(int,l.split()[1:]);k=(w,q,m);assert k not in repriced and expected[k]==u and v<=u;repriced[k]=v
assert expected.keys()==repriced.keys();hard={k:v for k,v in repriced.items() if v>=311};assert collections.Counter(k[0] for k in hard)=={3:12,4:7,7:9}
# Reconstruct all real named response groups, and check masses and sum of the original-kernel bounds.
cells=collections.defaultdict(list);capped={}
for l in (O/'r45-deep.txt').read_text().splitlines():
 a=l.split();k=tuple(map(int,a[1:4]));assert k in hard
 if a[0]=='child':
  n,h,v=map(int,a[4:7]);assert v<=5*(n+h);cells[k].append((n,h,v))
 elif a[0]=='head':
  assert list(map(int,a[4:]))==[hard[k],sum(x[2] for x in cells[k])]
  w,q,m=k;g=partition(w,q,m);assert sorted((len(ix),sum(W[i] for i in ix)-len(ix)) for ix in g)==sorted(x[:2] for x in cells[k]);assert sum(len(ix) for ix in g)==105
  capped[k]=sum(x[2] for x in cells[k])
 else:raise AssertionError(a[0])
known={r['q']:r['upper'] for r in J('records/scoped20.json')};known.update({1345213:308,7345134:310,6345125:311})
for r in J(D/'ties-wide.json'):
 q=r['q'];k=(7,q,2);assert hard[k]==r['orig'];g=partition(*k)
 if 'cells' in r:
  rows=r['cells'];assert sorted((ix[0],len(ix),sum(W[i] for i in ix)) for ix in g)==sorted(tuple(a[:3]) for a in rows);assert all(a[4]<=a[3]<=5*a[2] for a in rows);assert r['upper']==min(r['orig'],sum(a[4] for a in rows))
 else:assert r['upper']==known[q]
 capped[k]=r['upper']
assert capped.keys()==hard.keys() and [k for k,v in capped.items() if v>=311]==[(7,6345125,2)]
cap={w:min(J('records/ranges.json')[f'20-{w}'][3],max([308]+[min(v,capped.get(k,v)) for k,v in repriced.items() if k[0]==w])) for w in [1,2,3,4,7]};assert cap=={1:305,2:309,3:310,4:310,7:311}
for f,p in J(D/'gate45.json')['gateReceipts'].items():
 b=(O/f).read_bytes();assert {'bytes':len(b),'sha256':hashlib.sha256(b).hexdigest()}==p
print('Independent R44 gate SHA, all 16928 input keys, 28 tie groups and all masses, upper sums, receipts, digit conjugation and width caps PASS',cap)
