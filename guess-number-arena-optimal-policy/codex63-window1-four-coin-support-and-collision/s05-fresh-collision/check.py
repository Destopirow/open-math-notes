from ceilings import *
from collections import Counter
data={z["j"]:z for z in A}
count=Counter();tot=Counter()
seen=set()
for line in open("front.txt"):
 fields=line.split()
 j,lo,k,N,base,remaining,cheap,bare,top=map(int,fields[:9])
 z=data[j];assert (j,k) not in seen;seen.add((j,k))
 assert z['M']==1008 and lo=={1896:37,3988:34,4002:38}.get(j,z['old'])
 assert cheap<=lo and cheap<=top<=bare and 0<=remaining<=base<=N
 def partition(a):
  assert debit(4,1008,a)==(3,1008|(1<<k))
  return tuple(sorted(tuple(B) for B in group(z['C'],a).values()))
 rows={partition(a) for a in menu() if len(a[1])==k}
 assert len(rows)==N
 keep=set()
 for item in fields[9:]:
  tag,q,u=item.split('/');tag=int(tag)
  a=({-2:'Y',-1:'R',0:'L'}.get(tag,'G'),q,tag if tag>0 and k>1 else 0)
  assert len(q)==k and lo<int(u)<=top
  P=partition(a);assert P in rows and P not in keep;keep.add(P)
  count[k]+=1
 assert len(keep)==remaining and bool(keep)==(top>lo)
 tot[k]+=N
assert len(seen)==63
print(tot,count)
