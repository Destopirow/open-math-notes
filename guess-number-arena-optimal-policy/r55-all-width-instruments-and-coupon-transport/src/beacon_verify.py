from rules import *
from functools import lru_cache
obs=lru_cache(350000)(obs)
root=Path(__file__).resolve().parents[1];f=Path(sys.argv[1]);tab=json.loads((f/'beacon.json').read_text());C=[t for t in names() if obs(132,'80655431',t)==(1,2)]
def sw(t):return t.translate(str.maketrans('17','71'))
def pack(p,map=lambda s:s):
 if p is None:return None
 k,q,ch=p;return (k,map(q),{obs(k,q,t):pack(pp,map) for t,pp in ch})
ideal=json.loads((root/'inputs/ideal.plan.json').read_text());P=[pack(json.loads((f/'all.plan.json').read_text())),pack(ideal),pack(ideal,sw)]
def partial(C,b,stock,P):
 m=sum(map(wt,C));h=max(0,(b+1)*max(map(wt,C))-m)
 if not P or len(C)==1 or b<=0:return h
 k,q,ch=P;G=collections.defaultdict(list)
 for t in C:G[obs(k,q,t)].append(t)
 if len(G)==1:return partial(C,b,stock,ch.get(next(iter(G))))
 bb=b-1-(len(q) in stock)
 if bb*m<=h:return h
 return max(h,sum(partial(v,bb,stock|{len(q)},ch.get(y)) for y,v in G.items()))
done=0;cnt=0
for r in tab['rows']:
 k,q,mode=r['k'],r['q'],r['mode'];G=collections.defaultdict(list)
 for t in C:
  if mode=='length':y=5*(len(t)==9)
  elif mode=='order':y=1+int(t.index(q[0])<t.index(q[-1]))
  else:y=1+(len(t)==9)+(t.index(q[1])<t.index(q[3]))
  G[y].append(t)
  if q==tab['best'][mode]['q'] or t in C[:2]:assert obs(k,q,t)==y
 for y,V in G.items():
  row=r['details'][str(y)];assert row[:2]==[sum(len(t)==l for t in V) for l in (9,7)];cnt+=1
  if q==tab['best'][mode]['q']:
   val=[partial(V,7,{5,8,9},p) for p in P];assert val[row[2]]==max(val)==row[3];done+=1
 assert r['v']==sum(v[-1] for v in r['details'].values())
for mode,w in tab['best'].items():assert w['signed'][0]==max(r['v'] for r in tab['rows'] if r['mode']==mode) and sum(w['signed'][1:])==len(C)
assert len(C)==7329 and len(tab['rows'])==61
Path(sys.argv[2]).write_text(f'Independent: {cnt} true mixed length/order control receipts, {done} top receipt values with all three continuation choices.\n')
