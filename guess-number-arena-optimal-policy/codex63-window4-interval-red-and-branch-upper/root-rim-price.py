from itertools import product
from functools import lru_cache
from collections import Counter

def compositions(n,k):
 if k==1:yield (n,);return
 for a in range(n+1):
  for b in compositions(n-a,k-1):yield (a,*b)
def f(r,n):return 0 if not n else max(3-n,n if n<=r else r-1)
def b(r,k,n):
 if n<=k:return 2*n
 if r==1:return 2*(k-1)+(n==k+1)
 return k*r-1 if n>k*r else n+k-(n-k+r-2)//(r-1)
def candidate(a,m,r):
 k=len(a);n=sum(a)
 if k==1:return f(r,n),1
 if n==1:return 2,1
 if a[0]==n and m>=k-1:return b(r,k,n),min(n,k)
 rank=0;last=-1;ans=0
 for i,x in enumerate(a):
  if x:
   start=max(i,last+1);stop=min(k-1,i+m);take=max(0,min(x,stop-start+1));rank+=take;last=start+take-1
   if m==0:ans+=f(r,x)
 if not m:return ans,rank
 if rank==n:return n*2,rank
 if rank==1:return f(r,n),1
 A=[sum(a[:i+1]) for i in range(k)];u={0:0}
 for i in range(k):
  lb=n if i==k-1 else A[i-m] if i>=m else 0;ub=A[i]
  u={y:max(u[t]+f(r,y-t) for t in u if t<=y) for y in range(lb,ub+1)}
 return u[n],rank
count=0
# Independently enumerate feasible destination histograms via per-source combinations, not prefix inequality.
for k in range(1,6):
 for n in range(1,9):
  for a in compositions(n,k):
   for m in range(k):
    dest={(0,)*k}
    for i,number in enumerate(a):
     allowed=min(m+1,k-i)
     nxt=set()
     for c in compositions(number,allowed):
      delta=(0,)*i+c+(0,)*(k-i-allowed)
      for d in dest:nxt.add(tuple(x+y for x,y in zip(d,delta)))
     dest=nxt
    rank=max(sum(x>0 for x in c) for c in dest)
    for r in range(1,11):
     val=max(sum(f(r,x) for x in c) for c in dest)
     assert candidate(a,m,r)==(val,rank),(a,m,r,candidate(a,m,r),val,rank)
     count+=1
print('PASS independent interval assignment feasible histograms / B4 Price and rank',count)
