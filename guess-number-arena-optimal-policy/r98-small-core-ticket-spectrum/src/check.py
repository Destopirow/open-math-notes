"""Build from exact words, then check all prices and losses recursively with the inherited independent literal simulator."""
from pathlib import Path as P
from fractions import Fraction as F
from itertools import combinations
import json,sys
bundle=P(sys.argv[1]).resolve();out=P(sys.argv[2]).resolve();out.mkdir(exist_ok=True)
def sv(p,x):p.write_text(json.dumps(x,separators=(',',':'),sort_keys=True)+'\n')
s=P('p91/src/make.py').read_text();exec(compile(s.split('for j,(p,q,h,rows)')[0],'ancestor-build','exec'));exec(compile('def pack(trees):'+s.split('def pack(trees):',1)[1].split("save('cert/trees-dag.json'")[0],'lossless-dag','exec'))
trees={};T={};mp={}
for f in ('twelve','thirteen611'):
 L=[]
 for q,h,c,z in J(bundle/'inputs'/(f+'.json')):
  t=mk611(*z) if q=='pair' else mk585(q,h,z);k=('A'+str(h) if q=='pair' else f+'_'+str(len(L)));L.append(k);T[k]=((1<<45)-1)^h
  if k not in trees:add(k,c,t)
  else:assert t==trees[k]['tree']
 mp[f]=L;assert len(L)==len(set(L))
sv(out/'dag.json',pack(trees));sv(out/'ticket-map.json',mp)
s=P('p91/src/literal.py').read_text();a=s[:s.index('for name,(price,i)')].replace("J('cert/trees-dag.json')","J(out/'dag.json')").replace("; w585=J('inputs/primal585.json')","")
exec(compile(a,'physical-partition-check','exec'))
hit={};rows=[]
for k,(c,j)in sorted(d['roots'].items()):
 C,bad,amb,di=check(j);assert C==c and set(bad)=={t for i,t in enumerate(hard) if T[k]>>i&1};hit[k]=set(bad);rows.append([k,c,len(bad),hex(T[k]),di]);assert bad

rec={}
for f,wgt in [('twelve',[3]*8+[2,1,1,1]),('thirteen611',[5]*8+[3,2,2,1,1])]:
 ks=mp[f];assert len(ks)==len(wgt) and len(set(ks))==len(ks)
 loss=[hit[k]for k in ks];n=len(ks);w=sum(wgt);D=max(wgt);freq={}
 for y in g:
  pat=tuple(i for i,B in enumerate(loss)if y in B);num=sum(wgt[i]for i in pat);assert num<=D
  freq[pat]=freq.get(pat,0)+1
 tight=sorted(pat for pat in freq if sum(wgt[i]for i in pat)==D)
 # Complementary dual forces all of these patterns to occur physically, not just to be allowed.
 allowed=sorted(tup for m0 in range(1<<n)if sum(wgt[i]for i in range(n)if m0>>i&1)==D for tup in [tuple(i for i in range(n)if m0>>i&1)])
 assert tight==allowed and max(d['roots'][k][0]for k in ks)==611
 rec[f]=dict(total=w,maximum_loss=D,floor=str(F(w-D,w)),weights=wgt,tight_patterns=[[list(a),freq[a]]for a in tight],loss_sizes=list(map(len,loss)))
assert rec['twelve']['floor']=='26/29' and rec['thirteen611']['floor']=='44/49'
sv(out/'checks.json',dict(policies=rows,paths=len(rows)*375,board_size=len(g),hard_names=hard,banks=rec))
print(len(rows),'policies,',len(rows)*375,'audited paths;',len(d['nodes']),'DAG nodes,',[(k,v['floor'])for k,v in rec.items()])
