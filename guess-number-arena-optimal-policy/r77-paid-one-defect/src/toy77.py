"""Enumerate real terminal actions on a small finite example; no use of the search implementation."""
from itertools import product
from functools import lru_cache
from fractions import Fraction
def check(N,B):
 C=tuple(range(N))
 Q=[(1,lambda i:i%2),(2,lambda i:(i//2)%2),(1,lambda i:(i//3)%2),(2,lambda i:i%3)]
 @lru_cache(None)
 def enum(c,b,F):
  z={tuple([0]*len(c))}
  for i in c:z.add(tuple(b if i==j else -1 for j in c))
  for w,l in Q:
   fee=1+int(w not in F)
   if fee>b:continue
   g=sorted({l(i)for i in c});ss=[tuple(i for i in c if l(i)==v)for v in g]
   for t in product(*(enum(x,b-fee,tuple(v for v in F if v!=w))for x in ss)):
    d={i:y for x,v in zip(ss,t)for i,y in zip(x,v)};z.add(tuple(d[i]for i in c))
  return z
 @lru_cache(None)
 def cap(c,b,F):
  h=int(b>0)
  for w,l in Q:
   fee=1+int(w not in F)
   if fee>=b:continue
   h=max(h,sum(cap(tuple(i for i in c if l(i)==v),b-fee,tuple(x for x in F if x!=w))for v in set(map(l,c))))
  return h
 for bits in range(1,1<<N):
  c=tuple(i for i in C if bits>>i&1);allv=enum(c,B,(1,2));h=cap(c,B,(1,2));assert max(sum(x>0 for x in v)for v in allv)==h
  if len(c)>=2:
   assert any(sum(x<=0 for x in v)<=1 for v in allv)==(h>=len(c)-1)
   assert any(all(x>=0 for x in v)and sum(x==0 for x in v)<=2 for v in allv)==(h>=len(c)-1)
print('toy: all nonempty subsets n<=5, budgets 1..4, both price classes, direct terminal-vector enumeration')
for b in range(1,5):check(5,b)
