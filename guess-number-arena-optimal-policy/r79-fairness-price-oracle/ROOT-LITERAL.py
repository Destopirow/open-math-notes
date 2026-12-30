from pathlib import Path
import itertools,math,collections,json,hashlib,fractions
P=Path('.')
# independent prior root literal response functions, separate from author
def score(q,t,kind,cut=0):
 if kind=='G':
  a=[int(i<len(t) and x==t[i]) for i,x in enumerate(q)]
  return (sum(a[:cut]),sum(a[cut:])) if cut else (sum(a),)
 if kind=='Y':return (sum(x in set(t) for x in q),)
 if kind=='R':return tuple(sum(q[j:j+k] in t for j in range(len(q)-k+1)) for k in range(len(q),1,-1))
 if kind=='L':
  a=[[0]*(len(t)+1) for _ in range(len(q)+1)]
  for i,x in enumerate(q,1):
   for j,y in enumerate(t,1):a[i][j]=max(a[i-1][j],a[i][j-1],a[i-1][j-1]+(x==y))
  return (a[-1][-1],)
 raise ValueError(kind)
def weight(t):return math.factorial(9-len(t))
def parse(cmd):
 op,q,*cut=cmd.split();cut=int(cut[0])if cut else 0
 assert q.isdigit() and 1<=len(q)<=9 and ((op=='G' and ((len(q)==1 and cut==0) or 1<=cut<len(q))) or (op in 'YRL' and cut==0))
 return op,q,cut
def resp(cmd,t):
 op,q,cut=parse(cmd);return score(q,t,op,cut)
def phy(p,t,b,U):
 while len(p)==2:
  cmd,edges=p;op,q,cut=parse(cmd);r=score(q,t,op,cut);b=max(0,b-1-(len(q)in U));U=U|{len(q)}
  m=[v for x,v in edges if tuple(x)==r];assert len(m)==1;p=m[0]
 cmd,=p;op,q=cmd.split();assert op=='S'
 return b if q==(t or '-')else -1
def stats(v):return [sum(weight(t)*s for t,s in v.items()),sum(s>0 for s in v.values()),sum(s<0 for s in v.values()),sum(s==0 for s in v.values())]
def read(n):return json.loads((P/n).read_text())
def partition(cmd,T):
 g=collections.defaultdict(list)
 for t in T:g[resp(cmd,t)].append(t)
 return g

from fractions import Fraction as F
from functools import lru_cache
resp=lru_cache(None)(resp)
A=[]; N=W=0
for k in range(10):
 for tup in itertools.permutations('0123456789'.replace(str(k),''),k):
  t=''.join(tup);N+=1;W+=weight(t)
  if score('000344568',t,'Y')==(9,) and score('80655437',t,'G',4)==(1,2):A.append(t)
B=[t for t in A if score('8016513',t,'G',5)==(1,1) and score('815164',t,'G',3)==(0,0)]
C=sorted(t for t in B if score('4860',t,'G',2)==(0,1))
assert (N,W,len(A),len(B),len(C),sum(map(weight,C)))==(986410,3628800,7329,375,129,138)
assert C==[x.split()[0]for x in (P/'inputs/parent4').read_text().splitlines()[1:]]
U={4,6,7,8,9}; W=list(map(weight,C))
def cmd(k,q):return ('G '+q+((' '+str(k-128))if len(q)>1 else ''))if k<137 else {137:'Y ',138:'L ',139:'R '}[k]+q
def contract(v,m):return min(v)>=0 and v.count(0)<=2 if m==1 else sum(x<=0 for x in v)<=1
def sc(v):return sum(x*y for x,y in zip(W,v))
def part(a,g):return {r:tuple(C.index(t)for t in v)for r,v in partition(a,[C[i]for i in g]).items()}
# validate full tree exactly all reachable edges, not per-name silently ignoring extras
def tree(p,g,b,u):
 if len(p)==1:
  a,q=p[0].split();assert a=='S' and q in C
  return {i:b if C[i]==q else -1 for i in g}
 a,e=p;parse(a);parts=part(a,g);d={tuple(r):s for r,s in e};assert len(d)==len(e) and set(d)==set(parts)
 h=len(a.split()[1]);v={}
 for r,ch in parts.items():v.update(tree(d[r],ch,max(0,b-1-(h in u)),u|{h}))
 return v
def compact(p,g,b,u):
 if p is None:
  i=max(g,key=lambda i:(W[i],-i))
  if (b+1)*W[i]>sum(W[j]for j in g):return {j:b if j==i else -1 for j in g}
  return dict.fromkeys(g,0)
 if p[0]=='pass':return dict.fromkeys(g,0) # further reads can always distinguish individual distinct targets at zero reserve
 if p[0]=='guess':
  assert p[1] in [C[i]for i in g]
  return {i:b if C[i]==p[1] else -1 for i in g}
 k,q,e=p;a=cmd(k,q);parse(a);h=len(q); bb=b-1-(h in u);assert bb>=0;parts=part(a,g);d={resp(a,t):s for t,s in e};assert len(d)==len(e) and set(d)<=set(parts) and all(C.index(t)in g for t,s in e)
 v={}
 for r,ch in parts.items():v.update(compact(d.get(r),ch,bb,u|{h}))
 return v
rows=collections.defaultdict(lambda:collections.defaultdict(lambda:collections.defaultdict(list)))
for l in (P/'cert/menus.tsv').read_text().splitlines():
 q,m,n,z=l.split(maxsplit=3);m,n=int(m),int(n);f=z.split(maxsplit=2*n);g=tuple(map(int,f[:n]));v=list(map(int,f[n:2*n]));p=json.loads(f[-1]);assert g in part('G '+q+' 4',range(129)).values()
 assert compact(p,g,3,U)==dict(zip(g,v));assert min(v)>0 if m==0 else contract(v,m);rows[q][g][m].append(v)
assert len(rows)==10 and sum(len(z)for q in rows.values()for g in q.values()for z in g.values())==713
# literal physical aliases using match-coordinate equivalence, independent grouping
roots=set();parts=set()
for l in (P/'inputs/roots.tsv').read_text().splitlines()[1:]:
 k,q,m,z,s=l.split();k,m,z,s=map(int,[k,m,z,s])
 if z<0:continue
 sig=lambda a:frozenset(part(a,range(129)).values())
 base=sig(cmd(k,q));choices=[]
 for j,c in enumerate(q):
  masks={d:tuple(i for i,t in enumerate(C)if j<len(t)and t[j]==d)for d in '0123456789'}
  choices.append('0123456789' if any(len(v)==129 for v in masks.values()) else [d for d in masks if masks[d]==masks[c]])
 count=0
 for t in itertools.product(*choices):
  a=cmd(k,''.join(t));assert a not in roots and sig(a)==base;roots.add(a);count+=1
 assert count==m;parts.add(base)
assert len(roots)==2600 and len(parts)==10
print('Independent literal board, aliases and 713 compact local vectors PASS')
def prices(d):return [F(d.get(t,0))for t in C]
def support(m,d,s=1):
 out={}
 for q,cells in rows.items():
  su=0
  for g,rr in cells.items():
   opts=rr.get(0,[])+rr.get(m,[])
   su+=max(sum((s*W[i]+d[i])*x for i,x in zip(g,v))for v in opts)
  out[q]=su
 return out
masks=collections.defaultdict(list)
for l in (P/'cert/singleton-masks.tsv').read_text().splitlines():
 k,q,m,i,*v=l.split();masks[int(k),q,int(m),int(i)].append(list(map(int,v)))
def cheap(m,d,withmasks=True):
 out={}
 for l in (P/'inputs/cheap-upper.tsv').read_text().splitlines()[1:]:
  k,q,st,z,s=l.split();k=int(k);ce=int(z if m==1 else s)
  if ce<0:continue
  a=cmd(k,q);v=F(ce)
  for g in part(a,range(129)).values():
   tot=sum(d[i]for i in g)
   v+=4*tot if len(g)<=2 else 3*tot if not withmasks else 2*tot+max(sum(d[i]for i in x)for x in masks[k,q,m,g[0]])
  out[a]=v
 return out
for m in (1,2):
 cv=read('cert/curve-'+str(m)+'.json'); nt=0; nodes=[]
 for (r,s),tickets in cv['nodes']:
  v=[F(0)]*129;p0=0
  for q,p,ix in tickets:
   p=F(p);assert p>0;p0+=p;cells=rows[q];assert len(cells)==len(ix); vv=[0]*129
   for (g,rr),j in zip(cells.items(),ix):
    x=(rr.get(0,[])+rr.get(m,[]))[j]
    for i,val in zip(g,x):vv[i]=val
   assert contract(vv,m);nt+=1
   for i,x in enumerate(vv):v[i]+=p*x
  assert p0==1 and min(v)==F(r) and sc(v)==F(s);nodes.append((F(r),F(s)))
 for j,e in enumerate(cv['edges']):
  a,b=nodes[j:j+2];d=prices(e['price']);assert all(x>=0 for x in d);D=sum(d);H=a[1]+a[0]*D;assert H==b[1]+b[0]*D==max(support(m,d).values())
  assert max(cheap(m,d,False).values())-H==F(e['cheap_excess'])
  if j==0:assert F(e['cheap_excess'])<0
 d=prices(cv['max_floor']);assert sum(d)==1 and max(support(m,d,0).values())==nodes[-1][0]
 v=[F(0)]*129;p0=0
 ts=read('cert/tickets-'+str(m)+'-lower.json')
 for x in ts:
  p=F(x['p']);assert p>0;p0+=p;z=tree(x['tree'],tuple(range(129)),5,U);vv=[z[i]for i in range(129)];assert contract(vv,m) and sc(vv)==x['s']
  for i,y in enumerate(vv):v[i]+=p*y
 d=prices(read('cert/prices-'+str(m)+'.json'));assert all(x>=0 for x in d)
 paid=support(m,d);che=cheap(m,d);hi=max(max(paid.values()),max(che.values()))-sum(d)
 assert p0==1 and min(v)==1
 assert (sc(v),hi)==[(F(1249,7),F(1259,7)),(F(3041,17),F(721,4))][m-1]
 print('mode',m,'exact',len(nodes),'paid vertices',nt,'complete ticket combinations','floor',nodes[-1][0], 'score',nodes[-1][1],'first edge',nodes[:2],'all-opening literal lower/upper',sc(v),hi,'lower tickets',len(ts),'cheap binding',[a for a,y in che.items()if y==hi+sum(d)])
