from pathlib import Path as P
import json, numpy as np, sympy as sy, subprocess as sp
from scipy.optimize import linprog
from fractions import Fraction as F
from math import lcm,gcd
J=lambda p:json.loads(P(p).read_text())
def save(p,o):P(p).write_text(json.dumps(o,separators=(',',':'))+'\n')
import sys
B=int(sys.argv[1]);tag=str(B);D={}
# column = physical fully re-playable token set, each pricing root affords one coherent budget
def run(w):
 p.stdin.write(' '.join('%.15g'%max(0,v)for v in w)+'\n');p.stdin.flush();ans=[]
 for l in iter(p.stdout.readline,''):
  u=l.split()
  if u==['end']:break
  q,h,c,v=u[:4]
  if float(v)<0:continue
  h=int(h);c=int(c);arr=[q,h,c,u[4:]]
  if h not in D or D[h][2]>c:D[h]=arr
  ans.append((float(v),q))
 return sorted(ans,reverse=True)
def solve():
 keys=list(D);A=np.array([[(h>>i&1)^1 for h in keys]+[-1]for i in range(45)]);return keys,linprog([0]*len(keys)+[1],A_ub=A,b_ub=np.zeros(45),A_eq=[[1]*len(keys)+[0]],b_eq=[1],bounds=(0,None),method='highs-ds')
p=sp.Popen(['work/capvar',str(B-585)],stdin=sp.PIPE,stdout=sp.PIPE,text=True);assert p.stdout.readline().startswith('ready')
run([1/45]*45)
for it in range(400):
 keys,r=solve();assert r.success
 w=-r.ineqlin.marginals;res=run(w);print(it,len(keys),r.fun,res[:2],flush=True)
 if res[0][0]<1-r.fun+1.e-8:break
 assert len(D)>len(keys)
 if it%8==0:save('work/discovery'+tag+'.json',D)
else:assert False
p.stdin.close();p.wait();save('work/discovery'+tag+'.json',D)
def exact(a,b,x):
 m=sy.Matrix(a);b=sy.Matrix(b);k=m.T.rref()[1];v=next(iter(sy.linsolve((m[list(k),:],b[list(k),:]))));free=set.union(set(),*(t.free_symbols for t in v));d={t:sy.Rational(str(F(x[i]).limit_denominator(10**7)))for i,t in enumerate(v)if t in free};o=sy.Matrix([t.subs(d)for t in v]);assert m*o==b;return list(map(F,o))
kk=[i for i,y in enumerate(r.x[:-1])if y>1.e-10];T=[keys[i]for i in kk];jj=[i for i,s in enumerate(r.ineqlin.residual)if s<1.e-9]
sol=exact([[1]*len(T)+[0]]+[[((h>>i&1)^1)for h in T]+[-1]for i in jj],[1]+[0]*len(jj),[r.x[i]for i in kk]+[r.fun]);Y,s=sol[:-1],sol[-1]
js=[i for i,z in enumerate(w)if z>1.e-9];tight=[h for h in D if abs(sum(w[i]for i in js if not(h>>i&1))-float(s))<1.e-9]
V=exact([[1]*len(js)]+[[((h>>i&1)^1)for i in js]for h in tight],[1]+[sy.Rational(s.numerator,s.denominator)]*len(tight),list(w[js]));W=[dict(zip(js,V)).get(i,F(0))for i in range(45)];assert min(W)>=0 and min(Y)>0 and sum(Y)==sum(W)==1
floors=[sum(y for y,h in zip(Y,T)if h>>i&1)for i in range(45)];assert min(floors)==1-s
den=lcm(*(v.denominator for v in W));ws=[int(v*den)for v in W];print('physical',1-s,'dualden',den,'integer cap',(1-s)*den,'tickets',len(T),'tight',len(jj),'test',ws,flush=True)
save('work/discovered-primal-'+tag+'.json',{'floor':str(1-s),'tickets':[[str(y),*D[h]]for y,h in zip(Y,T)]});P('work/discovered-dual-'+tag+'.txt').write_text(' '.join(map(str,ws))+'\n')
