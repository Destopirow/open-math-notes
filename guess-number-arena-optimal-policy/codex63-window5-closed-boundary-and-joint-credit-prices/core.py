"""Secondary fresh-root check for the three priorities, independent of the saved Deck pruning."""
from audit import *
from witness import menu
def test(j,T,Z,K):
 assert all(weight(t)==1 for t in T)
 A=[]
 for w in (1,2,3):
  parts={}
  for q in menu(w):
   group=defaultdict(int)
   for i,t in enumerate(T):group[label(q,t)]|=1<<i
   parts.setdefault(tuple(sorted(group.values())),q)
  A.append(parts)
 r=[max(map(len,D))for D in A]
 @lru_cache(None)
 def two(m,k):
  if not m:return 0
  n=m.bit_count()
  if n==1:return 2
  if r[k]==1:return max(0,3-n)
  def single(x):return bool(x)and x&(x-1)==0
  return max(max(0,3-n),max(sum(single(s&m) for s in q) for q in A[k]))
 @lru_cache(None)
 def price(m,k):
  I=tuple(i for i in range(len(T)) if m>>i&1);n=len(I);p=(k+1)%3;t=(k+2)%3
  v=max(4-n,min(Z.get((j,I),(n,))[0],n if n<=K else K-1))
  for a,b in ((p,t),(t,p)):
   if v>=capacity(r[a],r[b],n):continue
   v=max(v,max(sum(two(m&s,b)for s in q)for q in A[a]))
  return v
 out=[]
 for i in range(3):
  out.append(max((sum(price(s,i)for s in cells),q)for cells,q in A[i].items()))
 return [len(a)for a in A],r,out
if __name__=='__main__':
 B,Z=combined()
 for j in [9398,9176,9215]:
  z=B[j];naive=test(j,z['T'],Z,z['r'][8]);print(j,naive,flush=True)
  assert max(a[0]for a in naive[2])<=z['r'][1]
