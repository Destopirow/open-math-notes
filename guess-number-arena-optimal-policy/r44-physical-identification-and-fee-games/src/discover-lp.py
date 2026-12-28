from fractions import Fraction as Q
from pathlib import Path
from itertools import combinations
import numpy as np,json
from scipy.optimize import linprog
root=Path('output');arr=[np.fromfile(root/f'complex{i}.bin',np.int32).reshape(-1,3) for i in range(5)]
names=[l.split()[0] for l in Path('work/prior18.in').read_text().splitlines()]
tr=str.maketrans('12','21');perm=[names.index(s.translate(tr)) for s in names];pairs=[(i,j)for i,j in enumerate(perm)if i<j];rows=[];asks=[]
for f in [1,0]:
 good=np.bitwise_or.reduce([m[:,0]!=0 for m in arr[1:]],axis=0) if f else arr[0][:,0]!=0
 mx=good.copy();idx=np.arange(len(mx))
 for i in range(18):mx &= (((idx>>i)&1)!=0) | ~good[idx|(1<<i)]
 D={}
 for m in np.flatnonzero(mx):
  m=int(m);k=tuple(((m>>a)&1)+((m>>b)&1) for a,b in pairs)
  if k not in D:D[k]=m
 for k,m in D.items():
  rows.append([*k,f,1-f]);w=next(i for i in (list(range(1,5)) if f else [0]) if arr[i][m,0]!=0)
  asks.append([m,*map(int,arr[w][m])])
 print('family',f,'maximal',len(np.flatnonzero(mx)),'compressed',len(D),flush=True)
A=np.array(rows,dtype=int);A[:,:9]*=-1;A[:,9:]*=2; # max z=a*s/2 <= w ; dual -2w + a*s <=0
def rat(x):return Q(float(x)).limit_denominator(10**7)
cache={};lines={}
def solve(p):
 if p in cache:return cache[p]
 c=np.array([0.]*9+[1.-float(p),float(p)])
 res=linprog(c,A_ub=-A,b_ub=np.zeros(A.shape[0]),A_eq=[[1]*9+[0,0]],b_eq=[1],method='highs')
 assert res.success
 prior=[rat(x)for x in res.x[:9]];assert sum(prior)==1 and min(prior)>=0
 vals=[sum((a*k/2 for a,k in zip(prior,row[:9])),Q(0))for row in rows]
 f=max(x for x,row in zip(vals,rows)if row[9]);d=max(x for x,row in zip(vals,rows)if row[10]);v=f*(1-p)+d*p
 inds=np.flatnonzero(res.ineqlin.marginals < -1e-10); ps=[-2*rat(res.ineqlin.marginals[i])for i in inds]
 assert sum(ps)==1 and sum(l for l,i in zip(ps,inds) if rows[i][10])==p
 cov=[sum(l*rows[i][j]/2 for l,i in zip(ps,inds)) for j in range(9)]
 assert min(cov)==v
 cache[p]=(f,d,v);lines[p]={'p':str(p),'value':str(v),'dual':[str(x)for x in prior],'upper':[str(f),str(d)],'menu':[[str(l),rows[i][10],*asks[i]]for l,i in zip(ps,inds)],'groupCover':[str(x)for x in cov]};print(p,v,(f,d),len(ps),flush=True)
 return cache[p]
def cover(l,r,depth=0):
 a,b,vl=solve(l);c,d,vr=solve(r)
 if a*(1-r)+b*r==vr or c*(1-l)+d*l==vl:return
 assert depth<30
 x=(c-a)/(b-a-d+c)
 if not l<x<r:x=(l+r)/2
 e,h,v=solve(x)
 cover(l,x,depth+1);cover(x,r,depth+1)
cover(Q(0),Q(1))
h=sorted(lines);nodes=[]
for p in h:
 nodes.append(p)
 while len(nodes)>=3:
  a,b,c=nodes[-3:];va,vb,vc=[cache[q][2]for q in (a,b,c)]
  if (vb-va)*(c-b)!=(vc-vb)*(b-a):break
  nodes.pop(-2)
print('knots',[(str(p),str(cache[p][2]))for p in nodes]);out={'pairs':pairs,'knots':[str(q)for q in nodes],'checks':[lines[p]for p in h]};(root/'lp.json').write_text(json.dumps(out,ensure_ascii=False,separators=(',',':'))+'\n')
