from pathlib import Path
from collections import Counter
import math,sys,json
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import coo_matrix

def read(suffix=""):
 W=[(s,int(w)) for s,w,_ in map(str.split,Path('work/world.txt').read_text().splitlines())]
 N=[];T=[];B=[]
 for line in Path('work/tree'+suffix+'.txt').read_text().splitlines():
  b,s,h,n,*rest=map(int,line.split());ch=rest[:n];ids=rest[n+1:];assert rest[n]==len(ids)
  B.append(b);N.append(ch);T.append(ids)
 for v in reversed(range(len(T))):
  if N[v]:T[v]=[t for u in N[v] for t in T[u]]
 inds={t:i for i,(t,_) in enumerate(W)};swap=str.maketrans('12','21');conj=[inds[s.translate(swap)] for s,w in W];oid={};orb=[oid.setdefault(min(i,j),len(oid)) for i,j in enumerate(conj)]
 return W,N,T,B,orb


def multi(K):
 W,_,_,_,orb=read();weights=np.bincount(orb);no=len(weights);r=[];c=[];dat=[];rhs=[];vt=no+1; trees=[]
 def add(cols,ub):
  rr=len(rhs);rhs.append(ub)
  for cc,a in cols:r.append(rr);c.append(cc);dat.append(a)
 for suff in ('','C'):
  W,N,T,B,orb=read(suff);base=vt;vt+=len(N)
  trees.append((N,T,B));add([(base,1),(no,-1)],0)
  for v,(ch,ids,b) in enumerate(zip(N,T,B)):
   if not b:continue
   if ch:add([(base+u,1) for u in ch if B[u]]+[(base+v,-1)],0)
   for a,w in set((orb[i],W[i][1]) for i in ids):add([(base+v,-1),(a,-1)],-b*w)
 A=coo_matrix((dat,(r,c)),shape=(len(rhs),vt)).tocsr()
 for k in K:
  cost=np.zeros(vt);cost[:no]=weights;cost[no]=k
  res=linprog(cost,A_ub=A,b_ub=rhs,bounds=(0,None),method='highs',options={'time_limit':120})
  print('four',k,res.message,res.fun,flush=True)
  if res.x is None:continue
  D=100000;pr=[max(0,round(x*D)) for x in res.x[:no]];cs=[]
  for N,T,B in trees:
   g=[0]*len(N)
   for v in reversed(range(len(N))):g[v]=max([sum(g[j] for j in N[v]),0]+[D*B[v]*W[t][1]-pr[orb[t]] for t in T[v]])
   cs.append(g[0])
  z=sum(pr[j] for j in orb)+k*max(cs);print(cs,z/D,z//D,flush=True)
  Path(f'work/fourprice{k}.json').write_text(json.dumps({'m':k,'den':D,'prices':pr,'intercepts':cs,'upper':z//D},separators=(',',':'))+'\n')
if __name__=='__main__':multi(list(map(int,sys.argv[1:])))
