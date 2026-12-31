from pathlib import Path as P
from fractions import Fraction as F
s=P('p91/src/make.py').read_text();exec(compile(s.split('for j,(p,q,h,rows)')[0],'ancestor-building','exec'))
exec(compile('def pack(trees):'+s.split('def pack(trees):',1)[1].split("save('cert/trees-dag.json'")[0],'lossless-dag','exec'))
for doc in sorted(P('inputs').glob('primal*.json')):
 for y,q,h,c,z in J(doc)['tickets']:
  k=f'Q{c}_{h}';t=mk585(q,h,z)
  if k in trees:assert trees[k]['tree']==t
  else:add(k,c,t)
d=pack(trees);save('work/dag.json',d);print('literal policies',len(trees),'DAG nodes',len(d['nodes']))
