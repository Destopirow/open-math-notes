from pathlib import Path as P
import json,math,itertools,collections
from fractions import Fraction as F
from functools import lru_cache
def save(p,x):P(p).write_text(json.dumps(x,separators=(',',':'))+'\n')
def get(p):return json.loads(P(p).read_text())
C=[l.split()[0]for l in P('inputs/parent4').read_text().splitlines()[1:]]
w=[math.factorial(9-len(t))for t in C];U=frozenset([4,6,7,8,9])
def command(k,q):return ('G '+q+(' '+str(k-128)if len(q)>1 else ''))if k<137 else {137:'Y ',138:'L ',139:'R '}[k]+q
@lru_cache(None)
def lab(action,t):
 a,q,*c=action.split();assert 1<=len(q)<=9 and all(s in '0123456789' for s in q)
 if a=='G':
  assert len(q)==1 and not c or len(c)==1 and 1<=int(c[0])<len(q)
  h=[j<len(t) and t[j]==x for j,x in enumerate(q)];return (sum(h[:int(c[0])]),sum(h[int(c[0]):]))if c else (sum(h),)
 assert not c
 if a=='R':return tuple(sum(q[i:i+j] in t for i in range(len(q)+1-j))for j in range(len(q),1,-1))
 if a=='Y':return (sum(x in t for x in q),)
 assert a=='L';z=[0]*(len(t)+1)
 for x in q:
  p=z.copy()
  for j,y in enumerate(t,1):z[j]=max(z[j-1],p[j],p[j-1]+(x==y))
 return (z[-1],)
def split(a,g):
 d=collections.defaultdict(list)
 for i in g:d[lab(a,C[i])].append(i)
 return d
def trace(p,i,b=5,u=U):
 while len(p)==2:
  a,e=p;r=lab(a,C[i]);ds={tuple(z):x for z,x in e};assert len(ds)==len(e)
  width=len(a.split()[1]);b=max(0,b-1-(width in u));u=u|{width};p=ds[r]
 assert len(p)==1 and p[0].startswith('S ') and p[0][2:] in C
 return b if p[0][2:]==C[i] else -1
def zero(g,b,u):
 if b==0 and len(g)==1:return ['S '+C[g[0]]]
 if b:a='Y 0'
 else:
  options=[]
  for j in range(9):
   for i in g:
    if j>=len(C[i]):continue
    z=command(128+j,'0'*j+C[i][j]);d=split(z,g)
    if len(d)>1:options.append((max(map(len,d.values())),len(z),z))
  a=min(options)[2]
 h=len(a.split()[1]);return [a,[[list(r),zero(d,max(0,b-1-(h in u)),u|{h})]for r,d in sorted(split(a,g).items())]]
def compile(p,g,b,u,tozero=False):
 if p is None:
  i=min(g,key=lambda i:(-w[i],C[i]));p=['guess',C[i]] if (b+1)*w[i]>sum(w[j]for j in g)else ['pass']
 if p[0]=='pass' or tozero and p[0]=='guess' and len(g)>1:return zero(g,b,u)
 if p[0]=='guess':assert p[1] in [C[i]for i in g];return ['S '+p[1]]
 k,q,edges=p;a=command(k,q);m={lab(a,t):v for t,v in edges};assert len(m)==len(edges) and all(C.index(t)in g for t,v in edges);h=len(q)
 return [a,[[list(r),compile(m.get(r),d,b-1-(h in u),u|{h},tozero)]for r,d in sorted(split(a,g).items())]]
def menus(mode,cheap=True):
 d=collections.defaultdict(lambda:collections.defaultdict(list));world=tuple(range(129))
 for l in P('cert/menus.tsv').read_text().splitlines():
  q,m,n,s=l.split(maxsplit=3);m=int(m);n=int(n)
  if m not in [0,mode]:continue
  zs=s.split(maxsplit=2*n);g=tuple(map(int,zs[:n]));v=list(map(int,zs[n:2*n]));t=json.loads(zs[-1]);d[q][g].append((v,t))
 if cheap:
  for p in sorted(P('inputs').glob('*.json')):
   t=get(p)
   if p.name.endswith('.physical.json'):tr=t
   else:tr=compile(t,world,5,U,mode==1)
   v=[trace(tr,i)for i in world]
   if (min(v)>=0 and v.count(0)<=2 if mode==1 else sum(x<=0 for x in v)<=1):
    d[p.name][world].append((v,tr))
 return d
def vec(q,rows):
 v=[0]*129
 for g,(s,_) in rows.items():
  for i,x in zip(g,s):v[i]=x
 return v
def full(q,rows):
 if q.endswith('.json'):return next(iter(rows.values()))[1]
 p=[132,q,[[C[g[0]],t]for g,(_,t)in rows.items() if t is not None]]
 return compile(p,list(range(129)),5,U)

