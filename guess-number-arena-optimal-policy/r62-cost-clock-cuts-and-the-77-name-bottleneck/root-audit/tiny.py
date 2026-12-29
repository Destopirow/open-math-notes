from itertools import combinations,product
from collections import Counter
# all integer compositions sorted up to n=8, check hereditary singleton formula exhaustively.
def parts(n,m=1):
 if n==0:yield ()
 for a in range(m,n+1):
  for b in parts(n-a,a):yield (a,)+b
checks=0; terminal=0
for n in range(1,10):
 for c in parts(n):
  lab=[k for k,x in enumerate(c) for _ in range(x)]
  a=len(c);d=sorted(c,reverse=True);actual=[0]*(n+1)
  for z in range(1<<n):
   cnt=Counter(lab[i]for i in range(n)if z>>i&1);m=z.bit_count()
   actual[m]=max(actual[m],sum(x==1 for x in cnt.values()));checks+=1
   # every heavy-mask on small selected cells; evaluate terminal H1 exactly independently
   if n<=7 and z:
    for hmask in range(1<<n):
     if hmask&~z:continue
     H=hmask.bit_count();W=m+H;bins={}
     for i in range(n):
      if z>>i&1:bins.setdefault(lab[i],[]).append(1+((hmask>>i)&1))
     val=sum(max([0]+[2*w-sum(v) for w in v])for v in bins.values())
     ar=len(c);pi=actual[m] # actual partial enumeration not a bound, use exact formula below
     maxs=max(s for s in range(min(m,ar)+1)if m<=s+sum(d[:ar-s]))
     assert val<=min(W,ar+H-(m>ar),maxs+H),(c,z,hmask,val)
     terminal+=1
  for m in range(n+1):
   expected=max(s for s in range(min(m,a)+1)if m<=s+sum(d[:a-s]))
   assert actual[m]==expected,(c,m,actual[m],expected)
print('exhaustive hereditary subsets',checks,'heavy light terminal assignments',terminal)
