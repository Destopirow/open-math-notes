import random,collections
from pathlib import Path
T=Path('inputs/names.txt').read_text().split()
P=[[t for t in T if sum(x==y for x,y in zip(t[:3],'841'))==a and sum(x==y for x,y in zip(t[3:6],'457'))==1]for a in (0,1)]
def literal_red(q,t):
 return tuple(sum(q[i:i+k] in t for i in range(len(q)-k+1)) for k in range(2,len(q)+1))
def edge(q,t):
 return sum((q[j:j+2] in t)<<j for j in range(len(q)-1))
def runs(mask,width):
 s=[];r=0
 for j in range(width):
  if (mask>>j)&1:r+=1
  elif r:s.append(r);r=0
 if r:s.append(r)
 return tuple(sorted(s))
def group(v):
 d=collections.defaultdict(list)
 for i,x in enumerate(v):d[x].append(i)
 return sorted(tuple(x) for x in d.values())
rng=random.Random(66002);count=0
for board in P:
 for width in range(6,10):
  for _ in range(250):
   q=''.join(str(rng.randrange(10)) for _ in range(width))
   pivot=rng.randrange(1,width-1)
   L=q[:pivot+1];R=q[pivot:];assert L[-1]==R[0]
   direct=[literal_red(q,t) for t in board]
   joined=[runs(edge(L,t)|(edge(R,t)<<pivot),width-1) for t in board]
   assert group(direct)==group(joined)
   for cut in range(1,width):
    x=[sum(a==b for a,b in zip(q[:cut],t[:cut])) for t in board]
    y=[sum(a==b for a,b in zip(q[cut:],t[cut:])) for t in board]
    assert group(list(zip(x,y)))==group(list(zip([u-min(x) for u in x],[v-min(y) for v in y])))
   count+=1
print('PASS',count,'seeded repeated-digit RED joint traces and GREEN additive-normalized half equality; every legal cut.')

