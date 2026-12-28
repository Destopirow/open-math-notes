"""Independent bound excluding all nonred seven-width spellings of the 11-bin partition."""
from itertools import product
T=[s.split()[0] for s in open('audit/root-105.txt')];assert len(T)==105
# Yellow depends only on target alphabet. LCS(7) is integer in [0,7].
assert len({frozenset(t) for t in T})==4
options=[]
for j in range(7):
 vectors={tuple(int(len(t)>j and t[j]==d) for t in T) for d in '0123456789'};options.append(vectors)
max_rank=[0]*6;count=0
for cols in product(*options):
 count+=1;tot=tuple(map(sum,zip(*cols)));prefix=[0]*len(T)
 for j in range(6):
  prefix=[a+b for a,b in zip(prefix,cols[j])];rank=len({(a,b-a) for a,b in zip(prefix,tot)});max_rank[j]=max(max_rank[j],rank)
assert count==14112 and max(max_rank)==8
print('All seven-width nonred replies <11: Y<=4, LCS<=8, green split ranks',max_rank,'position patterns',count)
