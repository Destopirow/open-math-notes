"""Check the two-sided factor identity with direct substring counts, all split points, including zero tails."""
import random,collections,pathlib,json
r=random.Random(4217);C=[x.split()[0] for x in pathlib.Path('work/s21.in').read_text().splitlines()]
def value(s,t):return sum(10**(l-2)*sum(s[i:i+l] in t for i in range(len(s)-l+1)) for l in range(2,len(s)+1))
n=0
for w in range(1,10):
 for j in range(480):
  t=r.choice(C);q=(t[:w] if j%6==0 else t[-w:] if j%6==1 else ''.join(r.choice('0123456789')for _ in range(w)));u=value(q,t)
  for p in range(w):
   l=q[:p+1];s=q[p:];a=max([0]+[k for k in range(1,len(l))if l[-k-1:] in t]);b=max([0]+[k for k in range(1,len(s))if s[:k+1] in t]);z=value(l,t)+value(s,t)+sum(10**(i+j-1)for i in range(1,a+1) for j in range(1,b+1))
   assert z==u,(q,t,p,a,b,z,u);n+=1
print(json.dumps({'cases':n,'widths':9,'allSplitPositions':True}))
