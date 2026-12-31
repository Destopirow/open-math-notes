from pathlib import Path as P
from os import environ
import hashlib,json
B=P(environ['R96_BUNDLE'])
s=P('p91/src/make.py').read_text()
exec(compile(s.split('for j,(p,q,h,rows)')[0],'ancestor-building','exec'))
exec(compile('def pack(trees):'+s.split('def pack(trees):',1)[1].split("save('cert/trees-dag.json'")[0],'lossless-dag','exec'))
mp={}
for f in sorted((B/'inputs').glob('primal*.json')):
 arr=[]
 for y,q,h,c,z in J(f)['tickets']:
  t=mk611(*z) if q=='pair' else mk585(q,h,z);sig=hashlib.sha256(json.dumps(t,separators=(',',':')).encode()).hexdigest()[:16];k=f'Q{c}_{h}_{sig}'
  if k in trees:assert trees[k]['tree']==t
  else:add(k,c,t)
  arr.append(k)
 mp[f.stem]=arr
d=pack(trees);save('work/dag.json',d);save('cert/ticket-map.json',mp)
print('lotteries',len(mp),'literal policies',len(trees),'DAG nodes',len(d['nodes']))
