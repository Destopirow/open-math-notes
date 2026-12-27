"""Reprice every actual seven-credit child, including positive substitutions since R10."""
from pathlib import Path
from math import factorial
import json,os,base64,gzip,hashlib
P=Path(__file__).resolve().parent;rec=P/'records'; read=lambda p:json.loads(p.read_bytes())
root=Path(os.environ.get('ROOT','guess-audit-relay3'));R=[Path(os.environ.get('R'+str(i),'guess-audit-relay%d/r%d'%(i-20,i)))/'records' for i in [24,25,26]];A,B,D=R
L=read(rec/'eight-ledger-base.json')['inc'];N={v[2]:[v[4],v[5],[]] for z in L for v in z['needs']}
def parts(r,kind):
 p=root/f'r{r}';j=read(p/('index.json' if r==19 else 'results.json'))
 for f,h,n in j['parts'][kind]:
  raw=(p/f).read_bytes();assert hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()==h
  b=raw.splitlines()
  if f.endswith('gz64'): b=b''.join(gzip.decompress(base64.b64decode(s)) for s in b).splitlines()
  assert len(b)==n,(r,f,len(b),n)
  yield from b
for r,ui in [(11,6),(12,7),(13,9),(14,7),(15,8),(16,7),(17,6)]:
 for line in parts(r,'native'):
  a=json.loads(line); i=a[0]
  if i not in N: continue
  n=N[i];assert (n[0],n[1])==(a[2],a[4]),(r,i,n,a);n[2].append([r,a[1],a[3],a[ui]]);n[:2]=[a[3],a[ui]]
for line in parts(19,'exchange'):
 j,b=line.split(b' ',1)
 if int(j)!=3530:continue
 z=json.loads(gzip.decompress(base64.b64decode(b)));rows=[z['native']];assert len(rows)==1
 a=rows[0][0];assert a[:7]==[6916,3530,1,28,40,28,28] and N[6916][:2]==[28,40];N[6916][:2]=[28,28];N[6916][2].append([19,3530,28,28])
assert all(l==u for l,u,_ in N.values())
params=read(D/'next-eight.json');Q={p['n']:p for p in params};which={}
for i,z in enumerate(L):
 C=Q[z['parent']]['cells'][z['y']];assert not which.keys()&set(C);which.update({t:i for t in C});z['mass']=sum(factorial(9-len(t)) for t in C);z['changes']=[];z['prior']=z['afterR24ifAllClosed']+sum(N[v[2]][0]-v[4] for v in z['needs'])
def pick(ls,k):
 d={}
 for z in ls:
  if z['signed'][0]<=z['prior']:continue
  if z[k] not in d or d[z[k]]['signed'][0]<z['signed'][0]:d[z[k]]=z
 return list(d.values())
for name,ls in [('r24-four',read(A/'actual-four.json')),('r25-six',pick(read(B/'six-witnesses.json'),'n')),('r25-four',read(B/'partial-actual-four.json')),('r26-seven',pick(read(D/'seven-native.json'),'n')),('r26-six',pick(read(D/'sibling-native.json'),'j')),('r26-four',read(D/'active-four.json'))]:
 for x in ls:
  g={which.get(s) for s in x['C']};assert len(g)==1
  i=g.pop()
  if i==None:continue
  z=L[i];v=x['signed'][0];old=x.get('prior',x.get('old'));assert v>=old
  if v==old:continue
  z['changes'].append([name,x.get('id',x.get('j',x.get('n'))),old,v]);z['prior']+=v-old
parents=[]
for p in params:
 rows=[z for z in L if z['parent']==p['n']];assert sum(z['mass'] for z in rows)==p['W'] and sum(z['n'] for z in rows)==p['n'];parents.append(dict(n=p['n'],W=p['W'],prior=sum(z['prior'] for z in rows),R10=sum(z['R10'] for z in rows),cells=[[z['y'],z['n'],z['mass'],z['R10'],z['prior']]for z in rows]))
for z in L:
 if z['n'] in [129,133]:assert [(129,562),(133,593)].count((z['n'],z['prior']))
(rec/'eight-incumbent.json').write_text(json.dumps(dict(parents=parents,children=L,exact=N),separators=(',',':'))+'\n')
print([(p['n'],p['R10'],p['prior']) for p in parents])
