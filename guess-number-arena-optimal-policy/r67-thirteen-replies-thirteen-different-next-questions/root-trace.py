import random,collections,math
from pathlib import Path
R=random.Random(67323); board=collections.defaultdict(list)
for t in Path('inputs/names.txt').read_text().split():
 a,b=[sum(x==y for x,y in zip(t[i:j],'841457'[i:j])) for i,j in [(0,3),(3,6)]]
 board[a,b].append(t)
keys=[(2,1),(1,2),(0,2),(1,0),(2,0),(2,2)]
def canonical(A):
 parts=collections.defaultdict(list)
 for i,v in enumerate(A):parts[v].append(i)
 return sorted(tuple(v)for v in parts.values())
for _ in range(4000):
 T=board[R.choice(keys)]; n=R.randint(6,9);q=''.join(str(R.randrange(10))for _ in range(n));cut=R.randint(1,n-1)
 direct=[(sum(x==y for x,y in zip(q[:cut],t[:cut])),sum(x==y for x,y in zip(q[cut:],t[cut:]))) for t in T]
 a=min(x for x,y in direct);b=min(y for x,y in direct);assert canonical(direct)==canonical([(x-a,y-b) for x,y in direct])
 # literal RED counts vs independent common-pivot two half-edge masks and run-length class.
 h=(n+1)//2; lq=q[:h];rq=q[h-1:]; assert lq[-1]==rq[0]
 def edge(q,t):return sum((q[i:i+2] in t)<<i for i in range(len(q)-1))
 def runs(m):
  L=[];v=0
  for i in range(n):
   if m>>i&1:v+=1
   elif v:L.append(v);v=0
  return sorted(L)
 directR=[tuple(sum(q[i:i+w] in t for i in range(n-w+1)) for w in range(2,n+1)) for t in T]
 trace=[]
 for t,x in zip(T,directR):
  m=edge(lq,t)|(edge(rq,t)<<(h-1)); assert m==edge(q,t)
  rr=runs(m); assert tuple(sum(max(0,v+2-w) for v in rr)for w in range(2,n+1))==x
  trace.append(tuple(rr))
 assert canonical(trace)==canonical(directR)
print('ROOT 4000 random actual-board repeated-digit GREEN normalization and literal RED overlap/run checks exact')
