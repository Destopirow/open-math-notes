from rules import *
from collections import defaultdict
p=Path(__file__).resolve().parents[1]/'work';T=next(p.glob('n33-*.job')).read_text().split()[7:]
for k,w in [(129,'062'),(129,'642'),(129,'742'),(130,'4860'),(129,'64')]:
 h=defaultdict(list)
 for t in T:h[obs(k,w,t)].append(t)
 with open(p/('force'+w+'.jobs'),'w') as f:
  for y,t in sorted(h.items()):
   print(w+'-'+str(y[0])+str(y[1]),4,992|(1<<len(w)),0,129,'00',len(t),*t,file=f)
