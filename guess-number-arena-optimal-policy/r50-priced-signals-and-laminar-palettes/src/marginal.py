from base import *
import numpy as np,itertools as it
from math import comb
def hist(T,start,k,doubles):
 D=np.array([[int(c) for c in t[start:start+k]] for t,w in T if (w==2)==doubles],dtype=np.int32).reshape(-1,k)
 f=np.bincount(D@(10**np.arange(k-1,-1,-1)),minlength=10**k).reshape([10]*k)
 # Partial marginals of actual target-subset digit matches; binomial inversion gives exact counts
 A=[np.zeros(f.shape,dtype=np.int32) for _ in range(k+1)]
 for j in range(k+1):
  for jj in combinations(range(k),j):
   m=f.sum(axis=tuple(i for i in range(k) if i not in jj),keepdims=True,dtype=np.int32)
   for l in range(j+1):A[l]+=(-1)**(j-l)*comb(j,l)*m
 return np.array(A).reshape(k+1,-1).astype(np.int64)
def calc(T,lim=4):
 n=len(T);h=sum(w-1 for _,w in T);ans=max(0,7*(2 if h else 1)-(n+h)); vv={}; hb={}
 for w in range(1,10):
  b,fs=forms(w)
  def un(R): return min((R*a+(n-h)*x+h*y)//den for a,x,y,den in fs)
  v=un(other[w])
  for c in range(1,w):
   u=un((c+1)*(w-c+1))
   if w<=7 and u>v:
    for st,k,rest in [(0,c,w-c),(c,w-c,c)]:
     if k>lim:continue
     if (st,k) not in hb:hb[st,k]=[hist(T,st,k,d) for d in [False,True]]
     ns,ds=hb[st,k]
     prices=np.minimum.reduce([((rest+1)*a+ns*x+ds*y)//den for a,x,y,den in fs])
     z=prices.sum(axis=0).max();u=min(u,z)
   v=max(u,v)
  vv[w]=v;ans=max(v,ans)
 return ans,vv
