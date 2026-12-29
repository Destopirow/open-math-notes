import json,math
from blocktrain import model
from check_routes import J,obs
from collections import defaultdict
from r50base import S
import sys
stem=sys.argv[1] if len(sys.argv)>1 else "";D=100000;p=stem or "11121373";groups=defaultdict(list)
for t,h,_ in S:groups[obs(138,p,t)].append((t,h,0))
out={}
for y,T in sorted(groups.items()):
 cache={};vals=[]
 for w in range(1,8):
  for c in (range(1,w) if w>1 else [0]):
   z,px=model(T,w,c,cache);out[f'{y}-{w}-{c}']=[[math.ceil(x*D-1e-6) for x in v] for v in px]; vals.append(z)
 print(y,max(vals),flush=True)
open('cert/blocks'+stem+'.json','w').write(json.dumps({'D':D,'word':p,'prices':out},separators=(',',':'))+'\n')
