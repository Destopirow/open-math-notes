import subprocess as sp, numpy as np
from scipy.optimize import linprog
import json,sys,time
from pathlib import Path as P
from fractions import Fraction as F
rng=np.random.default_rng(91375)
p=sp.Popen(['work/oracle'],stdin=sp.PIPE,stdout=sp.PIPE,text=True)
line=p.stdout.readline().split();assert line[0]=='ready' and len(line)==46
G=line[1:];trees={}
def opt(w):
 p.stdin.write(' '.join('%.15g'%z for z in w)+'\n');p.stdin.flush()
 sol=[]
 for i in range(4):
  s=p.stdout.readline().split();assert len(s)>=6,s
  h=int(s[1]);trees.setdefault(h,s);sol.append((float(s[2]),float(s[3]),s))
 return sol
for i in range(22):opt(rng.uniform(.2,1,45))
for j in range(1200):
 H=list(trees);a=np.array([[(h>>j)&1 for j in range(45)]for h in H]);b=np.zeros(len(H));res=linprog([0]*45+[1],A_ub=np.c_[a,-np.ones(len(H))],b_ub=b,A_eq=[[1]*45+[0]],b_eq=[1],bounds=(0,None),method='highs-ds');assert res.success;w=res.x[:-1];val=res.fun;sz=len(trees);sol=opt(w);best=max(x[0]for x in sol);up=max(x[1]for x in sol)
 print(j,sz,'val,best,upper',val,best,up,'support',sum(w>1e-8),flush=True)
 if best<=val+1e-8:
  y=-res.ineqlin.marginals;print('dual',[(i,str(F(v).limit_denominator(100000))) for i,v in enumerate(w)if v>1e-8]);print('byroot',[(x[2][0],x[:2])for x in sol]);print('primal support',sum(y>1e-8));P('work/dual.json').write_text(json.dumps(dict(names=G,w=list(w),v=val,sol=sol,primal=[[t,trees[h]]for t,h in zip(y,H)if t>1e-8])));break
 assert len(trees)>sz
p.stdin.close();p.wait()
