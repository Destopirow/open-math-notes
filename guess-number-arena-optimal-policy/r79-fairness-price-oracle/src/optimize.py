from board import *
import numpy as np
from scipy.optimize import linprog
import sys
F0=lambda x:F(float(x)).limit_denominator(10000000)
def calc(mode,style):
 d=menus(mode,style!='paid')
 # Each actual root has a mixing mass; each observed reply may use a different conditional distribution.
 # Relaxed imaginary tickets only for upper discovery, each with independently capped total score and marginal vector.
 override={}
 if style=='upper':
  for l in P('inputs/cheap-upper.tsv').read_text().splitlines()[1:]:
   k,q,strict,z,s=l.split();up=int([z,s][mode-1])
   if up<0:continue
   a=command(int(k),q);g=split(a,range(129));caps=[(4 if len(g[lab(a,t)])<=2 else 3) for t in C];key='upper-'+a
   d[key][tuple(range(129))].append((caps,None));override[key]=up
  d['upper-paid162'][tuple(range(129))].append(([3]*129,None));override['upper-paid162']=162
 roots=list(d);keys=[];groups=[];cols=[];eq=[];score=[]
 for q,gs in d.items():
  for g,ops in gs.items():
   h=len(groups);groups.append((q,g))
   for j,(v,t)in enumerate(ops):
    keys.append((q,g,j));col=np.zeros(129);col[list(g)]=v;cols.append(col);score.append(override.get(q,np.dot(w,col)));eq.append(h)
 N,M=len(keys),len(roots);A=np.zeros((1+len(groups),N+M));A[0,N:]=1
 for i,(q,g)in enumerate(groups):A[i+1,N+roots.index(q)]=-1
 for j,i in enumerate(eq):A[i+1,j]=1
 cost=np.r_[-np.array(score),np.zeros(M)];U0=np.column_stack((-np.array(cols).T,np.zeros((129,M))))
 b=np.r_[1,np.zeros(len(groups))];lp=linprog(cost,A_eq=A,b_eq=b,A_ub=U0,b_ub=-np.ones(129),bounds=(0,None))
 if not lp.success:print(mode,style,'infeasible');return
 dual={i:F0(-x) for i,x in enumerate(lp.ineqlin.marginals)if x<-1e-8}
 print('mode',mode,style,'value',F0(-lp.fun),'dual',[(C[i],str(x))for i,x in dual.items()],'roots',[(q,str(F0(x)))for q,x in zip(roots,lp.x[N:])if x>1e-8])
 X={k:F0(x) for k,x in zip(keys,lp.x[:N])if x>1e-8};r={q:F0(x)for q,x in zip(roots,lp.x[N:]) if x>1e-8}
 if style!='upper':
  tickets=[]
  for q,p in r.items():
   ds={}
   for g,opts in d[q].items():
    ds[g]=[[j,X[q,g,j]]for j in range(len(opts))if(q,g,j)in X];assert sum(x for j,x in ds[g])==p
   while p:
    v=min(a[0][1]for a in ds.values());p-=v;rows={g:d[q][g][a[0][0]]for g,a in ds.items()};vv=vec(q,rows);tree=full(q,rows);assert vv==[trace(tree,i)for i in range(129)]
    tickets.append({'q':q,'p':str(v),'s':sum(x*y for x,y in zip(w,vv)),'tree':tree})
    for a in ds.values():
     a[0][1]-=v
     if a[0][1]==0:a.pop(0)
  assert sum(F(x['p'])for x in tickets)==1
  save(f'cert/tickets-{mode}-{style}.json',tickets)
 save(f'cert/dual-{mode}-{style}.json',{C[i]:str(x)for i,x in dual.items()})
for mode in (1,2):
 for style in ('paid','lower','upper'):calc(mode,style)

