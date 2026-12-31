"""Build from exact words, then check all prices and losses recursively with the inherited independent literal simulator."""
from pathlib import Path as P
from fractions import Fraction as F
from itertools import combinations
import json,sys
bundle=P(sys.argv[1]).resolve();out=P(sys.argv[2]).resolve();out.mkdir(exist_ok=True)
def sv(p,x):p.write_text(json.dumps(x,separators=(',',':'),sort_keys=True)+'\n')
s=P('p91/src/make.py').read_text();exec(compile(s.split('for j,(p,q,h,rows)')[0],'ancestor-build','exec'));exec(compile('def pack(trees):'+s.split('def pack(trees):',1)[1].split("save('cert/trees-dag.json'")[0],'lossless-dag','exec'))
trees={};T={};mp={}
for f in ('ten','triangle'):
 L=[]
 for q,h,c,z in J(bundle/'inputs'/(f+'.json')):
  t=mk611(*z) if q=='pair' else mk585(q,h,z);k='P'+str(c)+'_'+str(h);L.append(k);T[k]=((1<<45)-1)^h
  if k not in trees:add(k,c,t)
  else:assert t==trees[k]['tree']
 mp[f]=L;assert len(L)==len(set(L))
sv(out/'dag.json',pack(trees));sv(out/'ticket-map.json',mp)
s=P('p91/src/literal.py').read_text();a=s[:s.index('for name,(price,i)')].replace("J('cert/trees-dag.json')","J(out/'dag.json')").replace("; w585=J('inputs/primal585.json')","")
exec(compile(a,'physical-partition-check','exec'))
hit={};rows=[]
for k,(c,j)in sorted(d['roots'].items()):
 C,bad,amb,di=check(j);assert C==c and set(bad)=={t for i,t in enumerate(hard) if T[k]>>i&1};hit[k]=set(bad);rows.append([k,c,len(bad),hex(T[k]),di]);assert bad
ten=[hit[k]for k in mp['ten']];ring=[hit[k]for k in mp['triangle']];assert set.union(*ten)==set(hard) and all(not(a&b)for a,b in combinations(ten,2))
edges=[(i,j,len(a&ring[j]))for i,a in enumerate(ring)for j in range(i+1,11)if a&ring[j]]
assert [(i,j)for i,j,n in edges]==[(8,9),(8,10),(9,10)] and not set.intersection(*ring[8:])
weights=[2]*8+[1]*3
def fair(c,w):return min(sum(x for x,B in zip(w,c)if y not in B)*F(1,sum(w))for y in g)
assert fair(ten,[1]*10)==F(9,10) and fair(ring,weights)==F(17,19)
assert [max(d['roots'][k][0]for k in mp[f])for f in mp]==[615,611] and len(rows)==15
sv(out/'checks.json',dict(policies=rows,paths=len(rows)*375,board_size=len(g),hard_names=hard,ten_union=len(set.union(*ten)),triangle_pair_intersections=edges,triangle_union=len(set.union(*ring)),floors=['9/10','17/19']))
print('15 policies, 5625 audited paths;',len(d['nodes']),'DAG nodes;',edges,'triangle sizes',[len(x)for x in ring],'ten sizes',[len(x)for x in ten])
