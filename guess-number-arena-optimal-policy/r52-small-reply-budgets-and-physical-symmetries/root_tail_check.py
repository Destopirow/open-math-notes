from itertools import combinations_with_replacement,product
from random import Random
from functools import lru_cache
from math import factorial
rng=Random(6252);ncheck=0
# Ordered partial-sum upper: completely enumerate nonincreasing integer
# price vectors rather than reusing suffix recurrence. Check both independently.
for _ in range(90):
 r=rng.randint(2,5);D=rng.randint(2,6);n=rng.randint(r,16)
 hist=[]
 for _ in range(10):
  m=[0]*r
  for _ in range(n):m[rng.randrange(r)]+=rng.choice([1,2])
  hist.append(sorted(m))
 U=[max(sum(m[:i]) for m in hist) for i in range(1,r+1)]
 C=[rng.randrange(15) for _ in range(D+1)]
 F=[0]*(D+1)
 for u in U:F=[min(F[p]+C[p]+(p-v)*u for p in range(v,D+1)) for v in range(D+1)]
 for p in range(D+1):
  brute=min(sum(C[v] for v in a)+sum((a[i]-a[i+1])*U[i] for i in range(r-1))+(a[-1]-p)*U[-1] for a0 in combinations_with_replacement(range(p,D+1),r) for a in [a0[::-1]])
  assert F[p]==brute
  for m in hist:
   for a0 in combinations_with_replacement(range(p,D+1),r):
    a=a0[::-1];assert sum((a[i]-p)*m[i] for i in range(r))<=sum((a[i]-a[i+1])*U[i] for i in range(r-1))+(a[-1]-p)*U[-1]
    ncheck+=1
print('independent explicit ordered-price vectors and summation-by-parts checks',ncheck)
