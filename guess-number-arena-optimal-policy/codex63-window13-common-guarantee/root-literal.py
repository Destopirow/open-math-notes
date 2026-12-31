import json, math,itertools,sys
from pathlib import Path
from collections import Counter
from fractions import Fraction as F
p=Path(sys.argv[1]); read=lambda n:json.loads((p/n).read_bytes()); rows=lambda n:[json.loads(l) for l in (p/n).read_bytes().splitlines()]
X=[t.translate(str.maketrans('78','87')) for t in (p/'high7.txt').read_text().split()[16:]]
assert len(set(X))==86
M=[math.factorial(9-len(t)) for t in X]; assert sum(M)==108

def answer(t,q):
 a,w=q.split('.'); n=len(w)
 assert 1<=n<=9 and all(c in '0123456789' for c in w)
 if a=='R':return tuple(sum(x in t for x in [w[i:i+k] for i in range(n-k+1)]) for k in range(n,1,-1))
 if a=='Y':return (sum(Counter(w)[x] for x in t),)
 if a=='L':
  for k in range(min(n,len(t)),0,-1):
   if any(all(i<j for i,j in zip(pos,pos[1:])) for z in itertools.combinations(w,k) if all(c in t for c in z) for pos in [[t.index(c) for c in z]]):return (k,)
  return (0,)
 r=int(a[1:]); h=[int(c==d) for c,d in zip(w,t.ljust(n,'-'))];assert 0<=r<n
 return (sum(h),) if r==0 else (sum(h[:r]),sum(h[r:]))

def run(t,node):
 used={3,4,5,6,8,9};bal=4;path=[]
 while not isinstance(node,str):
  q,pairs=node;res=answer(t,q); branches={tuple(k):v for k,v in pairs};assert len(branches)==len(pairs) and res in branches
  n=len(q.split('.')[1]);c=1+(n in used);used.add(n);bal=max(0,bal-c);path.append([q,list(res),c,bal,sum(1<<k for k in used)]);node=branches[res]
 assert node==t
 return [t,math.factorial(9-len(t)),bal,node,path]

def literal(row):
 assert (row['J'],row['F'],row['stock'],row['ct'],row['exact_multiplicity'])==(1778,2954,888,1,False)
 a=[run(t,row['tree']) for t in X];assert a==row['signed'];v=[i[2] for i in a];assert sum(i*j for i,j in zip(v,M))==row['score'];return v
A=rows('lift.literal.jsonl'); v=[literal(r) for r in A]; w=[F(r['p']) for r in A]; assert w==[F(i,23) for i in [8,7,1,3,1,2,1]]; z=[sum(a*b for a,b in zip(w,k)) for k in zip(*v)];assert min(z)==F(13,23) and sum(a*b for a,b in zip(z,M))==105
r,=rows('violation.literal.jsonl');v=literal(r); d=read('wide11.json'); price=[a+3*b for a,b in zip(d['alpha'],M)];assert sum(a*b for a,b in zip(price,v))==334 and r['score']==104 and d['threshold']==329
print('Independent 688 paths; min=13/23 S=105; old dual violation 334>329; scores', [r['score'] for r in A])
