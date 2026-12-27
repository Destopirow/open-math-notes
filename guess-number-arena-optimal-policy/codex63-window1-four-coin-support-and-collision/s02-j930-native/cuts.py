from replay import *
def partition(c):
 a=('G','070260063',c)
 return sorted(sorted(x) for x in group(C,a).values())
for c in range(1,9):
 a=('G','070260063',c)
 r=replay(a,{y:max(menu(),key=lambda a:value(a,S)) for y,S in group(C,a).items() if len(S)>1})
 print(c,len(r['branches']),r['score'],r['hist'],partition(c)==partition(5))
print('per-target deltas',sorted(Counter(newR['perName'][t]-oldR['perName'][t] for t in C).items()))