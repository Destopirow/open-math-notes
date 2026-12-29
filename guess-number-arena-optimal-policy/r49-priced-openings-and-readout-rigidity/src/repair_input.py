from collections import defaultdict
from itertools import combinations
S=[(t,int(w),int(y)) for t,w,y in map(str.split,open('work/world.txt'))];L=sorted({y for t,w,y in S});print(*(sum(w for t,w,y in S if y==i) for i in L))
regs={};U=set()
for line in open('work/green860.txt'):
 f=line.split()
 if f[0]!='hit' or f[2]=='0':continue
 _,w,e,c,q,r=f;j=defaultdict(set)
 for t,h,y in S:j[sum(10 if i<int(c) else 1 for i,a in enumerate(q) if i<len(t) and t[i]==a)].add(L.index(y))
 for g in j.values():U.update(tuple(sorted(a)) for a in combinations(g,2))
 regs[int(e)]=set(U)
RR=[];previous=None
for e,g in regs.items():
 if g!=previous:RR.append((e,g));previous=g
print(len(RR))
for e,g in RR:
 print(len(g),*(z for pair in sorted(g) for z in pair))
