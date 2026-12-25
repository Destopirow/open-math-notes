import numpy as np,json,itertools,collections
D=json.load(open('results.json')); W=json.load(open('charts.json'))
def par(x):return x.bit_count()%2
def key(v,neg):
 r=len(v)-1 # irrelevant
 # exhaustive affine dependencies by all nonempty even masks: independent coordinate relation space
 rel=[]
 code=[0]*1024
 for k in range(1,1024):
  l=k&-k;code[k]=code[k^l]^v[l.bit_length()-1]
  if not code[k] and not par(k):rel.append(k)
 assert len(rel) in (1,3)
 t=1 if len(rel)==1 else 2
 if t==2:assert rel[0]^rel[1]==rel[2]
 return relkey(rel[:t],neg)
def relkey(R,neg):
 B=[sum(((h>>i)&1)<<j for j,h in enumerate(R)) for i in range(10)]
 c=collections.Counter(B);N=2**len(R)
 return (len(R),c[0],neg>=0 and B[neg]==0,tuple(sorted((c[i],neg>=0 and B[neg]==i) for i in range(1,N))))
def basis_add(v,x):
 if x in v:return False
 v.update(i^x for i in list(v));return True
def census(r):
 anchored=[0]+[1<<i for i in range(r)];extra=[x for x in range(1<<r) if x not in anchored];known=set();raw=0
 for ext in itertools.combinations(extra,9-r):
  raw+=1;R=[]
  for j,q in enumerate(ext):
   mask=q<<1 | 1<<(r+1+j)
   if par(mask):mask|=1
   assert mask.bit_count()>=4
   R.append(mask)
  for neg in range(-1,10):known.add(relkey(R,neg))
 return raw,known
for r in (7,8):
 raw,K=census(r); found={key(g['points'],g['negativeMask'].bit_length()-1) for g in D['high'] if g['r']==r};assert K==found
 assert len(found)==(31 if r==7 else 11);print('anchor',r,raw,len(K))
assert len(W)==len(D['high'])==42
roots=collections.Counter();histories=0
for g in D['high']:
 v=g['points'];neg=g['negativeMask'];s=[-1 if neg>>i&1 else 1 for i in range(10)]
 assert len(set(v))==10
 # independent relation bin key and raw certificate matching
 B=g['relation'];R=[sum(((b>>j)&1)<<i for i,b in enumerate(B)) for j in range(9-g['r'])]
 assert key(v,neg.bit_length()-1)==relkey(R,neg.bit_length()-1)
 for h in g['checks']:
  a,b,c,P=h['a'],h['b'],h['c'],h['P'];kernel={0,a,b,a^b};assert len(kernel)==4
  # enumerate actual physical chart, not author basis or Gray code
  X=[k for k in range(256) if par(k&a)+2*par(k&b)==c]
  z=[k for k in X if k==0 or sum(s[i]*(-1 if par(v[i]&k) else 1) for i in range(10))%3==0]
  assert len(z)==h['z'];anchor=0 if c==0 else max(z)
  z=[x^anchor for x in z];assert 0 in z
  # fix phases on a reversed basis and anchor, independent gauge
  span={0};fixed=[0];free=[]
  for f in sorted(z,reverse=True):
   if f==0:continue
   if basis_add(span,f):fixed.append(f)
   else:free.append(f)
  q=None if P is None else P-10+neg.bit_count()
  sign=1 if q is None or (2*q-31)%3==1 else -1
  # direct inverse physical lifts taking one representative in each coset
  rep=lambda x:min(x^k for k in kernel)
  reps=sorted(set(rep(x) for x in range(256)));idx={x:i for i,x in enumerate(reps)};assert len(reps)==64
  mat=lambda fs:np.array([[(-1 if par(x&k) else 1)*sign for x in reps] for k in fs],dtype=np.int16)
  offset=mat(fixed).sum(axis=0,dtype=np.int16);F=mat(free);n=2**len(free);mn=64;supports=colours=cross=0;minover=100;hist=collections.Counter()
  for start in range(0,n,2048):
   bits=(np.arange(start,min(n,start+2048),dtype=np.int32)[:,None]>>np.arange(len(free),dtype=np.int32))&1
   t=(offset+(1-2*bits).astype(np.int16)@F)%3 if len(free) else np.broadcast_to(offset%3,(1,64))
   A=(t==1).sum(1);B0=(t==2).sum(1);S=A+B0;mn=min(mn,int(S.min()));good=S<=31;supports+=int(good.sum())
   if q is not None:
    over=np.maximum.reduce([S-31,2*A+B0-(31+q),A+2*B0-(62-q)]);minover=min(minover,int(over.min()));cg=good&(over<=0);colours+=int(cg.sum())
    if h['mode']=='cross':
     for row in t[cg]:
      ap=int((row==1).sum());bp=int((row==2).sum());G=(31+q-2*ap-bp)//3;J=(62-q-ap-2*bp)//3
      assert 3*G==31+q-2*ap-bp and 3*J==62-q-ap-2*bp and min(G,J)>=0
      # derive the quotient via all 256 actual full-space displacements, every fiber identical
      full=[]
      for y in range(256):
       w=0
       for vi,si in zip(v,s):
        tr=int(row[idx[rep(y^vi)]])
        if tr:w+=1 if (tr==1)==(si==1) else 2
       full.append(w)
      assert all(full[y]==full[rep(y)] for y in range(256))
      assert all((w-8)%3==0 for w in full)
      surplus=sum(max(0,(w-8)//3) for w in full)//4
      shortage=sum(max(0,(8-w)//3) for w in full)//4
      p=10-neg.bit_count();d=31-q;e=(p*q+(10-p)*d+2*(p*d+(10-p)*q)-512)//3;cap=(10-p)*G+p*J
      assert surplus-e==shortage-cap
      hist[(ap,bp,G,J,shortage,cap,surplus,e)]+=1;cross+=surplus<=e
  assert (n,mn,supports)==(h['phases'],h['minSupport'],h['supportPass']),(g,h,n,mn,supports)
  if q is not None:assert (minover,colours)==(h['minBudgetOver'],h['colourPass'])
  if h['mode']=='cross':
   assert {','.join(map(str,k)):v for k,v in hist.items()}==h['crossHistogram'] and cross==h['crossPass']
   print('cross full physical table',hist)
  roots[h['mode']]+=n;histories+=1
print('direct signed phases',roots,'charts',histories)
# independently enumerate scalar and low rank
rows=[]
for P in (13,16):
 for m in range(11):
  for p in range(m+1):
   c=P-p;d=41-m-c
   if min(c,d)<0 or m*(41-m)<256 or (2*p-m)%3==0:continue
   e0=p*c+(m-p)*d+2*(p*d+(m-p)*c)-512
   if e0>=0 and e0%3==0 and e0<=P*(41-P)-202:rows.append(dict(P=P,m=m,p=p,c=c,d=d,e=e0//3))
assert rows==D['scalar']
assert [(p,u) for p in (9,10) for u in range(8) if 12-p*u-(10-p)*(7-u)>=0 and (12-p*u-(10-p)*(7-u))%3==0]==[(10,0)]
print('scalar and low carriers PASS',rows)
