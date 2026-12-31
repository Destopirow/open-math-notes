import json, subprocess as sp
from pathlib import Path as P
import numpy as np
from scipy.optimize import linprog
from fractions import Fraction as F
import math
from functools import reduce
J=lambda p:json.loads(P(p).read_text())
save=lambda p,o:P(p).write_text(json.dumps(o,separators=(',',':'))+'\n')
W=list(map(int,P('p92/inputs/test-weights.txt').read_text().split()))
I=[j for j,w in enumerate(W)if w];Z=[j for j,w in enumerate(W)if not w];allm=(1<<45)-1
def wt(h,w):return sum(k for i,k in enumerate(w)if h>>i&1)
cols={}
def add(c,h,z):
 if 83*c+sum(W)-wt(h,W)==51181:cols.setdefault((c,h),z)
for _,c,h,z in J('p92/inputs/two.json')['tickets']:add(c,int(h),z)
for row in P('p91/cert/c611.tsv').read_text().splitlines():
 h,k,q=row.split();add(611,int(h)|(allm^4095),[k,q])
if P('work/more.json').exists():
 for c,h,z in J('work/more.json'):add(c,h,z)
pp=sp.Popen(['work/confirm'],stdin=sp.PIPE,stdout=sp.PIPE,text=True);assert pp.stdout.readline().startswith('ready ')
def oracle(v):
 vf=[F(str(x)).limit_denominator(10**6) for x in v];den=math.lcm(*(x.denominator for x in vf));V=[int(x*den) for x in vf];assert max(abs(x-y/den)for x,y in zip(v,V))<1e-9
 K=1+sum(map(abs,V));N=[K*w+x for w,x in zip(W,V)];assert min(N)>=0 and max(N)*45<2**60 and min(N)>=0
 pp.stdin.write(' '.join(map(str,N))+'\n');pp.stdin.flush();outs=[]
 for j in range(4):
  q,h,s,u,*rows=pp.stdout.readline().split();h,s,u=map(int,[h,s,u]);assert wt(h,N)==s;outs.append((q,h,s,u));add(585,h,[q,h,rows])
 return den,V,K,outs
for sign,name in [(1,'minmiss'),(-1,'maxmiss')]:
 for it in range(500):
  keys=list(cols);n=len(keys);ms=np.array([[1-(h>>j&1)for c,h in keys]+[-1] for j in range(45)]);A=np.vstack((np.r_[np.ones(n),0],ms[I]));E=linprog(np.r_[np.zeros(n),sign],A_eq=A,b_eq=[1]+[0]*len(I),A_ub=ms[Z],b_ub=[0]*len(Z),bounds=[(0,None)]*n+[(None,None)], method='highs-ds');assert E.success
  d=E.eqlin.marginals;base=d[0];v=np.zeros(45);v[I]=-d[1:];v[Z]=-E.ineqlin.marginals
  den,V,K,o=oracle(v);change=len(cols)-n
  incr=max((u-K*7644)/den+base-sum(v) for q,h,s,u in o)
  print(sign,it,n,E.x[-1],'dual',den,'violation',incr,change,flush=True)
  save('work/more.json',[[c,h,z]for(c,h),z in cols.items()])
  if not change:
   t=[(keys[i],x)for i,x in enumerate(E.x[:-1])if x>1e-9];print('end',t,'dual-base',base,'v',V,'K',K,'bank',o,flush=True)
   save('work/'+name+'.json',{'v':V,'den':den,'base':str(F(str(base)).limit_denominator(10000000)),'K':K,'oracle':o,'p':[[c,h,str(F(float(x)).limit_denominator(10000000)),cols[c,h]]for(c,h),x in t],'s':str(F(float(E.x[-1])).limit_denominator(10000000))})
   break
pp.stdin.close();pp.wait()
