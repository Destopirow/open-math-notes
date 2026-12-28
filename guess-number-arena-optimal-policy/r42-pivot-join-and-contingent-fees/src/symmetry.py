"""Literal independent evaluator of the critical 12-name delayed-orientation condition."""
from itertools import product
from collections import defaultdict,Counter
from pathlib import Path
import json
T=[s.split()[0] for s in Path('work/s21.in').read_text().splitlines()]
def ans(t,q,m):
 if m==0:return sum(c in t for c in q)
 if m==1:
  row=[0]*(len(t)+1)
  for c in q:
   nxt=[0]
   for j,k in enumerate(t):nxt.append(row[j]+1 if k==c else max(row[j+1],nxt[-1]))
   row=nxt
  return row[-1]
 if m==2:return tuple(sum(q[j:j+l] in t for j in range(len(q)-l+1))for l in range(2,len(q)+1))
 c=0 if len(q)==1 else m-2
 return(sum(t[j]==q[j] for j in range(c)),sum(t[j]==q[j] for j in range(c,len(q))))
def parts(c,q,m):
 d=defaultdict(list)
 for t in c:d[ans(t,q,m)].append(t)
 return tuple(sorted(tuple(g)for g in d.values()))
C=sorted(next(g for g in parts(T,'8075643',2) if len(g)==12))
assert all(x.translate(str.maketrans('12','21')) in C for x in C)
A=[set()for w in range(5)]; invs=[{}for w in range(5)]; count=[0]*5
for w in range(1,5):
 for word in product('0123456789',repeat=w):
  q=''.join(word)
  for m in range(max(4,w+2)):
   g=parts(C,q,m); A[w].add(g)
   if '1' not in q and '2' not in q:
    count[w]+=1;invs[w].setdefault(g,(q,m))
# Each invariant fiber remains closed under swap, hence cannot be singleton.
# For equality in 3n every t must have singleton one subsequent fresh query.
# If a fiber cannot be distinguished by one such query equality is impossible.
def splits(g,rs):
 h=set(g)
 return all(len(h.intersection(z))<=1 for z in rs)
def can(g,w):
 return any(splits(g,p) for h in range(1,5) if h!=w for p in A[h])
mins=[None];feasible=[]
for w in range(1,5):
 good=[]
 for g,a in invs[w].items():
  if all(can(h,w) for h in g):good.append(a)
 feasible.append(good)
print(json.dumps({'names':len(C),'invariantPhysical':count[1:],'invariantParts':[len(x)for x in invs[1:]],'all':[len(x)for x in A[1:]],'perfectSecondPartitions':[len(x)for x in feasible],'examples':[sorted(x)[:2]for x in feasible]}))
