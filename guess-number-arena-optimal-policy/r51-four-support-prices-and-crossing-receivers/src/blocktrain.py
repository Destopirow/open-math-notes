import sys,math,json,time
sys.path.insert(0,'src')
from scipy.optimize import linprog
from scipy.sparse import coo_matrix
from itertools import product,combinations
from r50base import *
from pathlib import Path
import numpy as np
from math import comb
def geth(T,st,k):
 # (target padded on right with impossible positive digit): only fresh widths <=7 used
 ret=[]
 for w in (1,2):
  ar=np.array([[int(x) for x in t[st:st+k]] for t,h,_ in T if h==w],np.int32).reshape(-1,k);f=np.bincount(ar@(10**np.arange(k-1,-1,-1)),minlength=10**k).reshape((10,)*k)
  H=np.zeros((k+1,)+(10,)*k,np.int64)
  for j in range(k+1):
   for ix in combinations(range(k),j):
    mat=f.sum(axis=tuple(i for i in range(k) if i not in ix),keepdims=True)
    for l in range(j+1):H[l]+=(-1)**(j-l)*comb(j,l)*mat
  ret.append(H.reshape(k+1,-1))
 return np.vstack(ret).T
def cuts(k,sz=4):
 return [min(sz,k-i) for i in range(0,k,sz)]
def model(T,w,c,cach={}):
 L=cuts(c);R=cuts(w-c);blocks=L+R
 rb=(c+1)*(w-c+1);b=5;caps=[A(d,768|1<<w) for d in range(b)]
 obj=[1]*(rb+len(blocks));n=rb+len(blocks)
 p0=[]
 for k in blocks:
  p0.append(n);n+=2*(k+1);obj +=[0]*(2*(k+1))
 rows=[];rhs=[]
 for ktuple in product(*(range(s+1) for s in blocks)):
  ix=sum(ktuple[:len(L)])*(w-c+1)+sum(ktuple[len(L):])
  for h in range(2):
   arr=np.zeros(n)
   for j,k in enumerate(blocks):arr[p0[j]+h*(k+1)+ktuple[j]]=-1
   # ensure charge >=0 on unselected names by component sum>=0
   rows.append(arr.copy());rhs.append(0)
   for d,cap in enumerate(caps):
    arr[ix]=-1./cap;rows.append(arr.copy());rhs.append(-(h+1)*(b-d))
 HH=[cach.setdefault((sum(blocks[:j]),k),None) for j,k in enumerate(blocks)]
 for j,k in enumerate(blocks):
  if HH[j] is None:HH[j]=cach[sum(blocks[:j]),k]=geth(T,sum(blocks[:j]),k)
 V=[{0, max(range(len(H)),key=lambda i:H[i,-1])} for H in HH]
 # Set initial all coefficient lower bound zero, eventually can allow signed choices using gauge fixing and pointwise total.
 for z in range(120):
  R=list(rows);rhs2=list(rhs)
  for j,k in enumerate(blocks):
   for idx in sorted(V[j]):
    arr=np.zeros(n);arr[rb+j]=-1;arr[p0[j]:p0[j]+2*(k+1)]=HH[j][idx];R.append(arr);rhs2.append(0)
  res=linprog(obj,A_ub=np.array(R),b_ub=rhs2,bounds=(0,None),method='highs');assert res.success
  price=res.x;ok=True
  for j,k in enumerate(blocks):
   vals=HH[j]@price[p0[j]:p0[j]+2*(k+1)];ix=int(vals.argmax())
   if vals[ix]>price[rb+j]+1e-6:V[j].add(ix);ok=False
  if ok:break
 assert ok
 return res.fun,[price[p0[j]:p0[j]+2*(k+1)].tolist() for j,k in enumerate(blocks)]
def calc(T):
 cache={};v=[]
 for w in range(1,8):
  zs=[]
  for c in (range(1,w) if w>1 else [0]):zs.append(round(model(T,w,c,cache)[0],1))
  v.append(max(zs))
 return v
if __name__=='__main__':
 pa=sys.argv[1] if len(sys.argv)>1 else '1237';wd=sys.argv[2] if len(sys.argv)>2 else '00010232';f=next(z.split()[0] for z in open('work/forms4.txt') if z.split()[-1]==wd)
 per=dict(zip(Path('work/per4.txt').read_text().splitlines(),map(int,f)));tr=dict(zip(pa,'0123'));G=defaultdict(list)
 for t,h,z in S:G[per[''.join(tr[x] for x in t if x in tr)]].append((t,h,z))
 for y,T in sorted(G.items()):print(y,len(T),calc(T),flush=True)
