import json,math,itertools,collections,functools,sys
from fractions import Fraction as F
from pathlib import Path
p=Path(sys.argv[1])

# Complement determinant bound with exact integer sqrt.
H=[math.isqrt((r+1)**(r+1))//(2**r) for r in range(9)]
def reduce(rows,n, rhs=None):
 A=[[F(x) for x in row] for row in rows]
 if rhs is not None:
  for a,b in zip(A,rhs):a.append(F(b))
 k=0
 for j in range(n):
  i=next((i for i in range(k,len(A)) if A[i][j]),None)
  if i is None:continue
  A[k],A[i]=A[i],A[k];v=A[k][j];A[k]=[x/v for x in A[k]]
  for a in A[k+1:]:
   if a[j]:
    v=a[j];a[:]=[x-v*y for x,y in zip(a,A[k])]
  k+=1
  if k==len(A):break
 if rhs is None:return k
 if k!=n:return None
 out=[F(0)]*n
 for i in range(n-1,-1,-1):out[i]=A[i][-1]-sum(A[i][j]*out[j] for j in range(i+1,n))
 return out
@functools.cache
def partitions(n,s,d,lo=1):
 if n==0:return ((),) if s==0 else ()
 if s<n*lo or s>n*(d-1):return ()
 return tuple((x,)+tail for x in range(lo,min(d-1,s//n)+1) for tail in partitions(n-1,s-x,d,x))
def balanced(q,rows):
 classes=[tuple(i for i,x in enumerate(q) if x==v) for v in sorted(set(q))]
 cnt=list(map(len,classes));u=len(cnt)
 pats=sorted({tuple(sum(row[i] for i in c) for c in classes) for row in rows})
 for c in itertools.combinations(pats,u):
  sol=reduce(list(zip(*c)),u,cnt)
  if sol is not None and min(sol)>=0:return True
 return False

count=0; ranked=[]
for m in range(1,15):
 for r in range(1,min(8,m)+1):
  t=m-r
  if F(2*m-r,2)<=F(79,8):continue
  for d in range(2,H[r]+1):
   for ss in range(r,min(r*(d-1),r*d//2,d+H[r])+1):
    L=t+F(ss,d)
    if not F(79,8)<L<=F(89,9):continue
    for q in partitions(r,ss,d):
     if math.gcd(d,*q)!=1:continue
     count+=1
     # DP sum-indexed bitsets, only rows of exact d.
     groups=[[] for _ in range(d+1)];groups[0]=[0]
     for i,x in enumerate(q):
      for z in range(d,x-1,-1):groups[z]+=[mask|(1<<i) for mask in groups[z-x]]
     if len(groups[d])<r:continue
     rows=[tuple((mask>>i)&1 for i in range(r)) for mask in groups[d]]
     if reduce(rows,r)!=r:continue
     ranked.append((m,t,d,q,L,rows))
assert count==348890 and len(ranked)==1
m,t,d,q,L,rows=ranked[0]
assert (m,t,d,q,L)==(14,8,9,(1,2,2,3,4,5),F(89,9))
sol=reduce(list(zip(*rows)),len(q),[9]*len(q))
assert sorted(sol)==[1,2,2,3,4,5]
print('Independent exact rational rank gap:',count,'primitive candidates, one rank-full endpoint',L,q,'row masses',sol)
