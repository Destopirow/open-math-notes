import glob,json,gzip,base64,math,collections
from pathlib import Path
from array import array
def readrows(kind):
 o={}
 for f in sorted(glob.glob(kind+'-*.txt')):
  for l in open(f):
   j,b=l.split();o[int(j)]=json.loads(gzip.decompress(base64.b64decode(b)))
 return o
hosts=collections.defaultdict(dict)
for f in sorted(glob.glob('host-*.txt')):
 for l in open(f):
  _,j,k,o,v=l.split();d=hosts[int(j)];assert len(d.get(k,''))==int(o);d[k]=d.get(k,'')+v
for j,d in hosts.items():
 for key in d:d[key]=json.loads(gzip.decompress(base64.b64decode(d[key])))
 d['vals']=[array('H',base64.b64decode(d['transfer'][k])) for k in (0,2,4)]
old=json.loads(Path('../r10/author-index.json').read_text())
X=readrows('exchange');A=readrows('ablation')
def names(j):return old['J'][j][0].split(',')
def weight(C,s):return sum(math.factorial(9-len(t)) for i,t in enumerate(C) if s>>i&1)
def mask(n):return (1<<n)-1
def mapcheck(C,H,s,h,p):
 assert 0<s<=mask(len(C)) and 0<h<=mask(len(H))
 assert sorted(p)==list('0123456789')
 tr=str.maketrans('0123456789',p)
 S={t.translate(tr) for i,t in enumerate(C) if s>>i&1}
 J={t for i,t in enumerate(H) if h>>i&1}
 assert S==J
 assert weight(C,s)==weight(H,h)
count=[0,0];tot=[0,0];baseline=[0,0,0,0,0];charts=collections.Counter()
for j,x in X.items():
 C=names(j);W=weight(C,mask(len(C))); assert len(C)==x['n']; out=[]
 for mode,pack in enumerate(x['gPack']):
  occupied=0;savings=0
  for s,g,k,p,h in pack:
   host=hosts[k];D=host['meta']['C'];mapcheck(C,D,s,h,p)
   assert x['m']==host['meta']['m']
   assert not s&occupied;occupied|=s
   assert g==(mode+2)*weight(C,s)-host['vals'][mode+1][h] and g>0
   count[mode]+=1;tot[mode]+=g;savings+=g;charts[k]+=1
  out.append((mode+2)*W-savings)
 assert out==x['gCap']
 for r in x['receipts']:
  key,ol,ou,lo,u,q,pack=r
  assert ol<=lo<=u<=ou
  occupied=0
  for s,g,k,p,h in pack:
   host=hosts[k];D=host['meta']['C'];mapcheck(C,D,s,h,p)
   assert g==weight(C,s)-host['vals'][0][h] and g>0
   assert not s&occupied;occupied|=s
   charts[k]+=1
 for r in A[j]['native']:
  i,ct,l,u,bL,bU,nL,nU=r
  q=next(x for x in x['native'] if x[0]==i)
  assert [ct,l,u,nL,nU]==[q[2],q[3],q[4],q[5],q[6]]
  assert l<=bL<=nL<=nU<=bU<=u
  baseline[0]+=(bL-l)*ct;baseline[1]+=(u-bU)*ct;baseline[2]+=(nL-bL)*ct;baseline[3]+=(bU-nU)*ct;baseline[4]+=ct*(nL==nU and bL<bU)
assert baseline==[171,1622,4,22,0]
print(json.dumps({'classes':len(X),'globalPacks':count,'globalSaving':tot,'allCards':dict(charts),'baseline':baseline,'pass':True}))
