import json,math,itertools,collections,functools,sys
from fractions import Fraction as F
from pathlib import Path
p=Path(sys.argv[1])
data=json.loads((p/'cert/spectrum.json').read_text())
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
for spec,expected in data.items():
 N,ln,ld,hn,hd,closed=map(int,spec.split());lo,hi=F(ln,ld),F(hn,hd)
 counts=[0,0,0];accepted=[]
 for m in range(1,N+1):
  for r in range(1, min(8,m)+1):
   t=m-r
   if F(2*m-r,2)<lo or (not closed and F(2*m-r,2)==lo):continue
   for d in range(2,H[r]+1):
    for s in range(max(r,d),min(r*(d-1),r*d//2,d+H[r])+1):
     L=t+F(s,d)
     if not ((lo<=L if closed else lo<L) and L<=hi):continue
     for q in partitions(r,s,d):
      if math.gcd(d,*q)!=1:continue
      counts[0]+=1
      rows=[tuple((mask>>i)&1 for i in range(r)) for mask in range(1,1<<r) if sum(q[i] for i in range(r) if (mask>>i)&1)==d]
      if len(rows)<r or reduce(rows,r)!=r:continue
      counts[1]+=1
      if not balanced(q,rows):continue
      counts[2]+=1;accepted.append([str(L),t,d,list(q)])
 assert counts==[expected['primitive_vectors'],expected['full_rank'],expected['balanced']],(spec,counts)
 assert sorted(accepted)==sorted(expected['types']),spec
 print(spec,counts,sorted(set(F(x[0]) for x in accepted)),flush=True)
f=json.loads((p/'cert/frontier.json').read_text())
for key in ('endpoint_rigid_12','endpoint_rigid_13','necessary_for_top_14_at_611'):
 e=f[key];q=e['core_numerators'];d=e['denominator'];r=len(q)
 rows=[tuple((mask>>i)&1 for i in range(r)) for mask in range(1,1<<r) if sum(q[i] for i in range(r) if (mask>>i)&1)==d]
 assert len(rows)==r and reduce(rows,r)==r
 sol=reduce(list(zip(*rows)),r,[1]*r);assert min(sol)>0
 assert sorted((tuple(i for i,v in enumerate(row) if v),s) for row,s in zip(rows,sol))==sorted((tuple(x),F(y)) for x,y in e['tight'])
 print(key, 'strictly positive unique dual',sol,flush=True)
print('Independent exact spectrum and rigidity all nine match.')
