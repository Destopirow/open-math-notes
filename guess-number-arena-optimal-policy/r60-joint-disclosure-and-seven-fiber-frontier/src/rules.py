"""Independent literal strategy interpreter. No bank, native.cjs, or author label tables."""
import sys,itertools,math,csv,json,collections
from pathlib import Path
D='0123456789'
def obs(k,q,t):
 assert q and len(q)<=9 and all(d in D for d in q)
 if k==137:return sum(d in t for d in q)
 if k==138:
  v=[0]*(len(t)+1)
  for d in q:
   v0=v.copy()
   for j,x in enumerate(t,1):v[j]=max(v0[j],v[j-1],v0[j-1]+(d==x))
  return v[-1]
 if k==139:return tuple(sum(q[i:i+j] in t for i in range(len(q)-j+1)) for j in range(len(q),1,-1))
 c=k-128;assert (len(q)==1 and c==0) or 1<=c<len(q)
 h=[x==y for x,y in zip(q,t)];return (sum(h[:c]),sum(h[c:]))
def wt(t):return math.factorial(9-len(t))
def evalp(C,b,stock,P):
 assert C and b>=0
 if P is None:
  guess=min(C,key=lambda t:(-wt(t),t)); s=sum((b if t==guess else -1)*wt(t) for t in C)
  if s>0:return [s,1,len(C)-1,0]
  # To safely predict for zero: read ten single-digit membership tests (exhausts <=8 coins);
  # every unordered pair of marked digits is compared using width-two LCS. Each hidden word
  # is injective so sorting by the inferred strict order reproduces it; no free skip action.
  return [0,0,0,len(C)]
 k,q,children=P; h=collections.defaultdict(list)
 for t in C:h[obs(k,q,t)].append(t)
 plan={}
 for t,p in children:
  key=obs(k,q,t);assert t in h[key] and key not in plan;plan[key]=p
 fee=1+(len(q) in stock);assert b>=fee
 return list(map(sum,zip(*(evalp(v,b-fee,stock|{len(q)},plan.get(y)) for y,v in h.items()))))
def names():
 cnt=tot=0;C=[]
 for l in range(10):
  for letters in itertools.combinations(D.replace(str(l),''),l):
   n=math.factorial(l);tot+=n*math.factorial(9-l);cnt+=n
   if sum(x in letters for x in '000344568')!=9:continue
   C+=map(''.join,itertools.permutations(letters))
 assert (cnt,tot,len(C),sum(map(wt,C)))==(986410,3628800,378000,393120)
 return C
