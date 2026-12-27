import json,sys,itertools,math,functools
from collections import Counter,defaultdict
def solve(h):
 id=h['j']
 oid,(oid2,perm,legacy,mult),mask,C,sec,offset=h['orig'][0]
 assert oid==oid2 and mult==1 and mask==1008 and h['m']==3 and h['ct']==1
 assert sorted(''.join(perm[int(d)] for d in x) for x in h['C'])==sorted(C)
 assert len({tuple(sorted(t)) for t in C})==len({t[0] for t in C})==1
 n=len(C); k=len(C[0]); allset=(1<<n)-1
 assert k in (8,9) and all(len(set(t))==k for t in C)
 def lcs(a,b):
  dp=[0]*(len(b)+1)
  for x in a:
   old=dp;dp=[0]
   for j,y in enumerate(b):dp.append(max(dp[-1],old[j+1],old[j]+(x==y)))
  return dp[-1]
 def parts(lab):
  blocks=defaultdict(int)
  for i,v in enumerate(lab): blocks[v]|=1<<i
  return tuple(sorted(blocks.values()))
 rows=[set() for _ in range(4)]
 for w in range(1,4):
  for a in itertools.product('0123456789',repeat=w):
   s=''.join(a)
   rows[w].add(parts([lcs(s,t) for t in C]))
   rows[w].add(parts([sum(x in t for x in s) for t in C]))
   rows[w].add(parts([tuple(sum(s[j:j+l] in t for j in range(w-l+1)) for l in range(2,w+1)) for t in C]))
   for cut in range(int(w>1),w):
    rows[w].add(parts([(sum(x==y for x,y in zip(s[:cut],t[:cut])),sum(x==y for x,y in zip(s[cut:],t[cut:]))) for t in C]))
 assert len(rows[1])==1 and max(map(len,rows[2]))<=2
 def pc(s):return s.bit_count()
 @functools.lru_cache(None)
 def last(s,w):
  if pc(s)<=1:return 2*pc(s)
  return max(max(0,3-pc(s)),max(sum(pc(a&s)==1 for a in row) for row in rows[w]))
 @functools.lru_cache(None)
 def paidchild(s):
  return max(last(s,w) for w in [1,2,3])
 def fresh(w):
  v=0;cheap=0; hist=Counter()
  for r in rows[w]:
   u=b=0
   for s in r:
    m=pc(s)
    c=max(0,4-m)
    for x in [1,2,3]:
     if x==w:continue
     y=6-w-x
     c=max(c,max(sum(last(s&a,y) for a in rr if a&s) for rr in rows[x]))
    u+=max(c,m);b+=c
   hist[u]+=1;v=max(v,u);cheap=max(cheap,b)
  return [len(rows[w]),max(map(len,rows[w])),cheap,v,hist[v]]
 fr=[fresh(w) for w in (1,2,3)]
 diam=max(k-lcs(t,u) for t in C for u in C)
 rank=max(map(len,rows[3])); cap=max(2,rank)
 # Last L label spans at most diam+1, since LCS drops by <= deletion distance.
 L=min(h['p16'][9][1],cap*(diam+1))
 # One representative digit per actual equality column; zero column exists.
 cols=[]
 for j in range(9):
  by={}
  for d in '0123456789':
   col=sum(1<<i for i,t in enumerate(C) if t[j:j+1]==d)
   by.setdefault(col,d)
  cols.append(list(by.values()))
 print(id,oid,fr,diam,cap,L,math.prod(map(len,cols)),flush=True)
 # Generate all attainable green partial partitions for each interval.
 def groups(i,j):
  bins={(allset,):''}
  for pos in range(i,j):
   new={}
   for d in cols[pos]:
    hit=sum(1<<z for z,t in enumerate(C) if t[pos:pos+1]==d)
    for a,q in bins.items():
     new.setdefault(tuple((u&~hit)|(v&hit) for u,v in zip(a+(0,),(0,)+a)),q+d)
   bins=new
  out={}
  for a,q in bins.items():out.setdefault(tuple(sorted(x for x in a if x)),q)
  return out
 G=[]
 for split in range(1,9):
  left=groups(0,split);right=groups(split,9)
  val,s=max((sum(paidchild(a&b) for a in l for b in r if a&b),x+y) for l,x in left.items() for r,y in right.items())
  G.append((val,s))
 print('G',id,G,flush=True)
for h in sum([json.load(open(f)) for f in ['hosts.json','hosts37.json']],[]):
 if h['j']==5284:
  panel=json.load(open("panels37.json"))
  assert h['C'][36]=="6125403" and math.factorial(9-len(h['C'][36]))==2
  assert panel["namedBit"]==1<<36 and panel["actualCheap"][0]==100 and panel["correctedFront"]["global"][0]==118
 if h['j'] in [5754,7507,930,7907]:solve(h)
