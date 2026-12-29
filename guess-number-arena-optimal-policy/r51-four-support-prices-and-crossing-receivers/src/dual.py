from pathlib import Path
from collections import Counter
import math,sys,json
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import coo_matrix

def read():
 W=[(s,int(w)) for s,w,_ in map(str.split,Path('work/world.txt').read_text().splitlines())]
 N=[];T=[];B=[]
 for line in Path('work/tree.txt').read_text().splitlines():
  b,s,h,n,*rest=map(int,line.split());ch=rest[:n];ids=rest[n+1:];assert rest[n]==len(ids)
  B.append(b);N.append(ch);T.append(ids)
 for v in reversed(range(len(T))):
  if N[v]:T[v]=[t for u in N[v] for t in T[u]]
 inds={t:i for i,(t,_) in enumerate(W)};swap=str.maketrans('12','21');conj=[inds[s.translate(swap)] for s,w in W];oid={};orb=[oid.setdefault(min(i,j),len(oid)) for i,j in enumerate(conj)]
 return W,N,T,B,orb

def model():
 W,N,T,B,orb=read();no=max(orb)+1;weights=np.bincount(orb);nvar=no+len(N);row=[];col=[];val=[];bs=[]
 def add(lst,b):
  rr=len(bs);bs.append(b)
  for c,y in lst:row.append(rr);col.append(c);val.append(y)
 for v,(nodes,ids,b) in enumerate(zip(N,T,B)):
  if not b:continue
  for x,w in set((orb[t],W[t][1]) for t in ids):add([(x,-1),(no+v,-1)],-b*w)
  if nodes:add([(no+v,-1)]+[(no+x,1) for x in nodes if B[x]],0)
 M=coo_matrix((val,(row,col)),shape=(len(bs),nvar)).tocsr()
 return W,N,T,B,orb,np.array(weights,dtype=float),M,np.array(bs)
def solve(m,inputs):
 W,N,T,B,orb,weights,M,bs=inputs; obj=np.zeros(M.shape[1]);no=len(weights);obj[:no]=weights;obj[no]=m
 print('LP',m,M.shape,M.nnz,flush=True)
 r=linprog(obj,A_ub=M,b_ub=bs,bounds=(0,None),method='highs',options={'time_limit':90});print('sol',m,r.message,r.fun,flush=True)
 if r.x is None:return
 D=10000; a=[max(0,round(x*D)) for x in r.x[:no]];u=[0]*len(N)
 for v in reversed(range(len(N))):
  u[v]=max([sum(u[s] for s in N[v]),0]+[D*W[t][1]*B[v]-a[orb[t]] for t in T[v]])
 num=sum(a[j] for j in orb)+m*u[0];print('cert',m,num,D,num//D,'root',u[0],flush=True)
 Path(f'work/price{m}.json').write_text(json.dumps({'m':m,'den':D,'prices':a,'single_excess':u[0],'upper':num//D},separators=(',',':'))+'\n')
if __name__=='__main__':
 d=model()
 for m in map(int,sys.argv[1:]):solve(m,d)
