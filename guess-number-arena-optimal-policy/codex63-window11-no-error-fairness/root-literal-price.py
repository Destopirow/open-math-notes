import json,hashlib,zipfile,math,sys
from pathlib import Path
from fractions import Fraction as F
from collections import defaultdict
from functools import lru_cache
r=Path(sys.argv[1]); parent=Path(sys.argv[3])
def sha(x): return hashlib.sha256(x).hexdigest()
def read(n):return (r/n).read_text(encoding='utf-8')
def load(n):return json.loads(read(n))
def lines(n):return list(map(json.loads,read(n).splitlines()))
def ck(x): assert x
files='high7.txt role.json sources.json bonus103.jsonl bonus104.jsonl endpoint.jsonl duality10.py audit10.py Menus.cs Flood.cs build.ps1 red10.bin green.bin high7.q g.shape r.shape ha.g ha.red tight.g tight.red active.g active.red high7.deck root10.json faces.json near.json layer.tsv ha.sub ha.yl tight.sub tight.yl active.sub active.yl'.split()
manifest=(parent/'MANIFEST.sha256').read_bytes()
assert sha(manifest)=='1c281547d0c28df740fc705ccfe54ffcd1b49a3b5fd56102795d6041a6f6b827' and manifest==(r/'B10.sha256').read_bytes()
mp=dict((n,h) for h,n in (s.split('  ',1) for s in manifest.decode().splitlines()))
for n in files:
 b=(parent/n).read_bytes(); assert b==(r/n).read_bytes() and sha(b)==mp[n]
print('parent manifest & pins',len(files),flush=True)
T=read('high7.txt').split()[16:]; tr=str.maketrans('78','87'); X=[s.translate(tr) for s in T]; M=[math.factorial(9-len(s)) for s in X]
assert len(X)==len(set(X))==86 and sum(M)==108
def legal(s):return s.isdigit() and s.isascii() and 1<=len(s)<=9 and len(set(s))==len(s) and str(len(s)) not in s
assert all(map(legal,X))
def reply(t,q):
 a,w=q.split('.'); n=len(w)
 assert 1<=n<=9 and w.isdigit() and w.isascii()
 if a=='Y':return (sum(c in set(t) for c in w),)
 if a=='R':return tuple(sum(w[i:i+k] in t for i in range(n-k+1)) for k in range(n,1,-1))
 if a=='L':
  d=[0]*(n+1)
  for c in t:
   v=[0]
   for j,e in enumerate(w): v.append(max(d[j]+int(c==e),d[j+1],v[-1]))
   d=v
  return (d[-1],)
 assert a.startswith('G')
 k=int(a[1:]);assert (k==0 and n==1) or 1<=k<n
 h=[int(c==e) for c,e in zip(t,w)]
 return (sum(h),) if k==0 else (sum(h[:k]),sum(h[k:]))
def follow(t,node):
 b=4; used={3,4,5,6,8,9}; trace=[]
 while not isinstance(node,str):
  q,pairs=node; a=reply(t,q); n=len(q.split('.')[1]); cost=1+int(n in used)
  used.add(n);b=max(0,b-cost); trace.append([q,list(a),cost,b,sum(1<<i for i in used)])
  D={tuple(x):y for x,y in pairs};assert len(D)==len(pairs) and a in D;node=D[a]
 assert node==t and legal(node)
 return [t,math.factorial(9-len(t)),b,node,trace]
D=load('trial11.json'); rows=lines('trial11.literal.jsonl'); assert len(rows)==7
pay=[]; prob=[]; score=[]
for a,b in zip(rows,D['support'],strict=True):
 y=[follow(t,a['tree']) for t in X]; assert y==a['signed']
 v=[z[2] for z in y]; assert v==b['x']
 s=sum(x*m for x,m in zip(v,M)); assert s==a['score']==b['score']
 p=F(a['p']);assert p==F(b['p']) and p>0
 pay.append(v);prob.append(p);score.append(s)
e=[sum(p*v[i] for p,v in zip(prob,pay)) for i in range(86)]
assert sum(prob)==1 and sum(p*s for p,s in zip(prob,score))==105 and min(e)==F(14,25)
print('literal 602 paths; scores',score,'probabilities',list(map(str,prob)),'floor',min(e),flush=True)
# independent partition bitset and correct immediate submission price
w=D['alpha']; P=[3*m+v for m,v in zip(M,w)]; assert sum(w)==25 and D['lambda0']==3
ALL=(1<<86)-1
def part(q):
 a=defaultdict(int)
 for i,t in enumerate(T):a[reply(t,q)]|=1<<i
 return tuple(a[k] for k in sorted(a))
def singleton(x):return x and x&(x-1)==0
def price(x):return P[x.bit_length()-1]
cheap={}
for m in (1,2):
 cheap[m]=set(tuple(sorted(part(a+'.'+str(i).zfill(m)))) for i in range(10**m) for a in ['R','Y','L','G'+str(m-1)])
assert len(cheap[1])==9 and len(cheap[2])==129
@lru_cache(None)
def last(C,m):
 if singleton(C):return 2*price(C)
 return max(sum(price(y) for x in pp if singleton(y:=x&C)) for pp in cheap[m])
def bestcheap(C):
 return max(sum(last(y,3-m) for x in pp if (y:=x&C)) for m in (1,2) for pp in cheap[m])
A=load('wide11.active'); cells={}; found={}
for q,H,loc in A['proof']:
 assert len(q.split('.')[1])==7
 for C,h in zip(part(q),loc,strict=True):
  if singleton(C):assert h==3*price(C)
  else:
   assert cells.setdefault(C,h)==h
 assert sum(loc)==H==329
for C,h in cells.items():
 found[C]=bestcheap(C);assert found[C]<=h
Q=read('options11.txt').splitlines();assert len(Q)==len(set(Q))==1101
for q in Q:
 assert len(q.split('.')[1])==9
 pp=part(q)
 for C,h in cells.items():
  f=sum(price(y) for z in pp if singleton(y:=z&C))
  assert f<=h;found[C]=max(found[C],f)
assert len(cells)==42 and found==cells
print('independent finite family',len(cells),len(Q),'roots',[a[1] for a in A['proof']],flush=True)
# B10 global bound is inherited; no broader claim
out={'parent_sha_verified':len(files),'paths':602,'scores':score,'prob':[str(p) for p in prob],'mean':'105','floor':str(min(e)),'tight':[X[i] for i,z in enumerate(e) if z==min(e)],'finite_cells':len(cells),'paid_words':len(Q),'finite_cap':329,'cheap_partitions':{m:len(v) for m,v in cheap.items()},'global_upper_inherited':'6/7','fixed_native_delta':0,'uncertified':'4/5; six R/G gates and optional Full branch unverified'}
Path(sys.argv[2]).write_text(json.dumps(out,indent=2),encoding='utf-8')

