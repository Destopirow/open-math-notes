from pathlib import Path as P
from fractions import Fraction as F
src=P('p91/src/make.py').read_text();exec(compile(src.split('for j,(p,q,h,rows)')[0],'r91-builder','exec'))
exec(compile('def pack(trees):'+src.split('def pack(trees):',1)[1].split("save('cert/trees-dag.json'")[0],'lossless-DAG','exec'))
seen={}
for x in J('inputs/endpoints.json').values():
 for c,h,p,z in x['tickets']:
  assert F(p)>0 and c in(585,611) and 0<=h<1<<45
  key=f'Q{c}_{h}'
  if key in seen:assert seen[key]==z;continue
  seen[key]=z
  if c==585:
   q,h0,st=z;assert h0==h;t=mk585(q,h,st)
  else:
   assert h|4095==(1<<45)-1;k,word=z;t=mk611(h&4095,int(k),word)
  add(key,c,t)
w=list(map(int,P('p92/inputs/test-weights.txt').read_text().split()));ms=[]
for l in P('work/c611.tsv').read_text().splitlines():
 h,k,word=l.split();h=int(h)
 if sum(w[i]for i in range(12)if not h>>i&1)!=468:continue
 ms.append(h);key=f'Q611_{h|(((1<<45)-1)^4095)}'
 if key not in trees:add(key,611,mk611(h,int(k),word))
assert len(ms)==len(set(ms))==25
d=pack(trees);save('work/dag.json',d)
print('endpoint tickets unique',len(seen),'including every expensive equality pair',len(trees),'DAG nodes',len(d['nodes']))
