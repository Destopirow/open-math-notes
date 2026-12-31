import numpy as np, json, subprocess as sp, sys, time, os
from pathlib import Path as P
from scipy.optimize import linprog
from fractions import Fraction as F
import sympy as sy
J=lambda p:json.loads(P(p).read_text()); hard=J('p86/cert/frontier.json')['hard'];I=hard.index;ALL=(1<<45)-1
colds=J('p91/inputs/mix.json');oldA=J('p91/inputs/primal585.json')
cols={}
def add(C,h,z):
 cols.setdefault((C,h),z)
for a,p in [(b['y'],b)for b in colds['benchmarks']]:
 for x,k,m in a:
  if not k.startswith('A'):continue
  wr={t for i,t in enumerate(colds['names'])if int(m)>>i&1};assert wr<=set(hard)
  h=ALL^sum(1<<I(t)for t in wr)
  _,q,_,rows=oldA[int(k[1:])];rr=[]
  for r in rows:
   mask,act,v=r.split('/');rr.append(mask+'/'+act+'/'+str(int(mask)&h))
  add(585,h,[q,h,rr])
for l in open('p91/cert/c611.tsv'):
 h,k,q=l.split();add(611,int(h)|(ALL^4095),[k,q])
if P('work/cols.json').exists():
 for c,h,z in J('work/cols.json'):add(c,h,z)
def savef(f,o):P(f).write_text(json.dumps(o,separators=(',',':'))+'\n')
def resolve(col,phase=None):
 h=[h for c,h in col];c=np.array([c for c,h in col]);mx=np.array([[(h>>i&1)^1 for h in h]for i in range(45)]);n=len(h);return linprog(c,A_ub=mx,b_ub=[1/6]*45,A_eq=np.ones((1,n)),b_eq=[1],bounds=(0,None),method='highs-ds')
p=sp.Popen(['work/oracle'],stdin=sp.PIPE,stdout=sp.PIPE,text=True);assert p.stdout.readline().split()[1:]==hard
for it in range(400):
 keys=list(cols);r=resolve(keys);assert r.success
 w=-r.ineqlin.marginals;b=r.eqlin.marginals[0]
 p.stdin.write(' '.join('%.15g'%u for u in w)+'\n');p.stdin.flush()
 obj=[]
 for j in range(4):
  u=p.stdout.readline().split();q,h,y,z=u[:4];h=int(h);obj.append((585+sum(w)-float(y),585+sum(w)-float(z)));add(585,h,[q,h,u[4:]])
 print(it,len(keys),r.fun,b,'costs',obj,flush=True)
 if min(z[0]for z in obj)>=b-1e-7:break
 assert len(cols)>len(keys);savef('work/cols.json',[[c,h,z]for (c,h),z in cols.items()])
else:assert False
p.stdin.close();p.wait()
def exact(A,rhs,z0):
 A=sy.Matrix(A);B=sy.Matrix([sy.Rational(v.numerator,v.denominator)for v in map(F,rhs)]);kx=list(A.T.rref()[1]);sol=next(iter(sy.linsolve((A[kx,:],B[kx,:]))));fr=set().union(*(z.free_symbols for z in sol))
 subs={z:sy.Rational(str(F(z0[i]).limit_denominator(10000)))for i,z in enumerate(sol)if z in fr};v=sy.Matrix([z.subs(subs) for z in sol]);assert A*v==B;return list(map(F,v))
t=[keys[i]for i,x in enumerate(r.x)if x>1e-8];X=[x for x in r.x if x>1e-8];js=[j for j,v in enumerate(r.ineqlin.residual)if v<1e-8]
ys=exact([[1]*len(t)]+[[(h>>j&1)^1 for c,h in t]for j in js],[1]+[F(1,6)]*len(js),X);cost=sum(y*c for (c,h),y in zip(t,ys));assert min(ys)>0 and sum(ys)==1;assert max(sum(y for (c,h),y in zip(t,ys)if not(h>>j&1))for j in range(45))==F(1,6)
js=[j for j,v in enumerate(w)if v>1e-8];active=[(c,h)for c,h in keys if abs(c+sum(w[j]for j in js if not h>>j&1)-b)<1e-7];dual=exact([[((h>>j&1)^1)for j in js]+[-1]for c,h in active],[-c for c,h in active],[w[j]for j in js]+[b]);ws=[dict(zip(js,dual[:-1])).get(j,F(0))for j in range(45)];b=dual[-1];assert b-sum(ws)/6==cost;print('actual',cost,'dual',ws,b,'s',len(ys))
savef('inputs/two.json',{'cost':str(cost),'w':list(map(str,ws)),'intercept':str(b),'tickets':[[str(y),c,str(h),cols[c,h]]for (c,h),y in zip(t,ys)]})
