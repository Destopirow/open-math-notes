from pathlib import Path
import sys
sys.path.insert(0,'inputs/base/src')
from board import *
d=get('cert/global-upper-2.json')['price'];k=math.lcm(*[F(t).denominator for t in d.values()]);u=[k*w[i]+int(k*F(d.get(t,0))) for i,t in enumerate(C)]
# native and R83 price, both contracts simultaneously since program outputs strict and soft.
P('work/req').write_text(''.join(' '.join(map(str,[i,2,opt]+v))+'\n' for i,v in enumerate([w,u]) for opt in [0,1]))
for q in ['162','758']:
 for r,g in sorted(split('L '+q,range(129)).items()):
  print(q,r,len(g),sum(u[i]for i in g))
