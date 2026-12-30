from board import *
import numpy as np
from scipy.optimize import linprog
from fractions import Fraction as F
from functools import lru_cache
def frac(x):return F(float(x)).limit_denominator(10**7)
class LP:
 def __init__(self,mode):
  self.d=d=menus(mode,False);self.roots=list(d);self.keys=keys=[];gs=[];col=[];eq=[]
  for q,gg in d.items():
   for g,ops in gg.items():
    gs.append(q)
    for j,(v,_) in enumerate(ops):
     keys.append((q,g,j));t=np.zeros(129);t[list(g)]=v;col.append(t);eq.append(len(gs))
  self.N=N=len(keys);self.M=M=len(d);n=N+M+1
  self.s=s=np.r_[np.array(col)@w,np.zeros(M+1)];self.n=n
  a=np.zeros((len(gs)+1,n));a[0,N:N+M]=1
  for i,q in enumerate(gs,1):a[i,N+self.roots.index(q)]=-1
  for j,ix in enumerate(eq):a[ix,j]=1
  self.a=a;self.b=np.r_[1,np.zeros(len(gs))];self.u=np.column_stack([-np.array(col).T,np.zeros((129,M)),np.ones(129)])
 def opt(self,s,t):
  c=-float(s)*self.s;c[-1]=-float(t);r=linprog(c,A_eq=self.a,b_eq=self.b,A_ub=self.u,b_ub=np.zeros(129),bounds=(0,None))
  assert r.success
  X={k:frac(x)for k,x in zip(self.keys,r.x[:self.N])if x>1e-9};roots={q:frac(x)for q,x in zip(self.roots,r.x[self.N:-1])if x>1e-9}
  dlt={C[i]:str(frac(-x))for i,x in enumerate(r.ineqlin.marginals)if x<-1e-8}
  v=[F(0)]*129
  tickets=[]
  for q,p in roots.items():
   gs=self.d[q];ds={g:[[j,X[q,g,j]]for j in range(len(opts))if(q,g,j)in X]for g,opts in gs.items()}
   assert all(sum(x for j,x in a)==p for a in ds.values());assert all(sum(y for y in v0)>=0 for v0,_ in gs[next(iter(gs))])
   while p:
    y=min(a[0][1]for a in ds.values());p-=y;ids=[a[0][0]for a in ds.values()];rows={g:gs[g][j]for g,j in zip(gs,ids)}
    for i,z in enumerate(vec(q,rows)):v[i]+=y*z
    tickets.append([q,str(y),ids])
    for a in ds.values():
     a[0][1]-=y
     if not a[0][1]:a.pop(0)
  r0=min(v);S=sum(a*b for a,b in zip(v,w));assert frac(-r.fun)==s*S+t*r0
  return (r0,S),{'mix':tickets,'dual':dlt,'s':str(s),'t':str(t)}
def curve(mode):
 lp=LP(mode);points={};lines={}
 def run(s,t):
  p,z=lp.opt(F(s),F(t));points.setdefault(p,z['mix'])
  return p,z
 # Large, finite slopes select endpoints; a separate pure-floor certificate checks the last endpoint.
 a,ca=run(1,F(1,1000));b,cb=run(1,100000);mx,mxcert=run(0,1);assert mx[0]==b[0]
 def sweep(a,b):
  t=(a[1]-b[1])/(b[0]-a[0]);p,z=run(1,t)
  if a[1]+t*a[0]==p[1]+t*p[0]:
   lines[(a,b)]=z['dual'];return
  assert a[0]<p[0]<b[0] and p[1]+t*p[0]>a[1]+t*a[0];sweep(a,p);sweep(p,b)
 sweep(a,b)
 ed=[];keys=sorted({v for k in lines for v in k});fmt=lambda p:[str(p[0]),str(p[1])]
 for a,b in sorted(lines):
  d=lines[a,b];Q=sum(F(z)for z in d.values());cost=a[1]+a[0]*Q
  cheap=-10**9
  for row in P('inputs/cheap-upper.tsv').read_text().splitlines()[1:]:
   k,q,_,z,s=row.split();act=command(int(k),q);gs=split(act,range(129))
   cap=int([z,s][mode-1])+sum(F(v)*(4 if len(gs[lab(act,t)])<=2 else 3)for t,v in d.items());cheap=max(cheap,cap)
  print(mode,fmt(a),'->',fmt(b),'slope',Q,'cheap excess',cheap-cost)
  ed.append({'a':fmt(a),'b':fmt(b),'price':d,'cheap_excess':str(cheap-cost)})
 save('cert/curve-'+str(mode)+'.json',{'nodes':[[fmt(p),points[p]]for p in keys],'edges':ed,'max_floor':mxcert['dual']})
for m in (1,2):curve(m)

