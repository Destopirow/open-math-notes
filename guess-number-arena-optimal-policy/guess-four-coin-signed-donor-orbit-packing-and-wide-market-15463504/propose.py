import sys,json,os
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import coo_matrix
D=1048576
jobs=json.load(sys.stdin);out=[]
for j,n,arrays in jobs:
 regs=[]
 for t in arrays:
  if not t:regs.append([[],[],0,0]);continue
  v=np.array([e[1] for e in t],dtype=np.int64);l=np.array([len(e[0]) for e in t],dtype=np.int64);r=[];c=[]
  for i,(I,s) in enumerate(t):r.extend(I);c.extend([i]*len(I))
  mat=coo_matrix((np.ones(len(r),dtype=np.int8),(r,c)),shape=(n,len(t))).tocsc()
  if len(t)<=2200:active=np.arange(len(t))
  else:
   d=np.divide(v,l)
   cap=min(1024,max(160,n*2))
   active=np.unique(np.concatenate([np.argsort(-v,kind='stable')[:cap],np.argsort(-d,kind='stable')[:cap]]))
  rounds=1 if n>220 else 7
  for h in range(rounds):
   z=linprog(-v[active],A_ub=mat[:,active],b_ub=np.ones(n),bounds=(0,None),method='highs-ds')
   if not z.success:raise ArithmeticError(z.message)
   gap=v-mat.T@(-z.ineqlin.marginals);gap[active]=0
   add=np.flatnonzero(gap>0.0000001)
   if len(add)==0 or h+1==rounds:break
   cap=max(100,min(450,2*n));add=add[np.argsort(-gap[add],kind='stable')[:cap]]
   active=np.unique(np.concatenate([active,add]))
  e=np.maximum(0,np.rint(D*z.x)).astype(np.int64);load=mat[:,active]@e;den=int(max(D,np.max(load)))
  y=np.maximum(0,np.ceil(-den*z.ineqlin.marginals-0.000000001)).astype(np.int64)
  for I,w in t:
   gap=int(w)*den-sum(int(y[t0]) for t0 in I)
   if gap>0:y[I[0]]+=gap
  regs.append([[[int(active[k]),int(e[k])] for k in np.flatnonzero(e)],[[int(k),int(y[k])] for k in np.flatnonzero(y)],den,int(z.nit)])
 out.append([j,regs])
print(json.dumps(out,separators=(',',':')))
