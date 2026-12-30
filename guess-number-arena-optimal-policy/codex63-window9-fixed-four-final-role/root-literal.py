import json, math, itertools, pathlib, collections, sys
p=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path.cwd()
T=next(e['T'] for e in map(json.loads,(p/'additional.jsonl').read_text(encoding='utf8').splitlines()) if e['j']==1778)
assert len(T)==len(set(T))==86 and {len(x) for x in T}=={7,9}
def feedback(q,t):
 op,w=q.split('.')
 if op=='Y': return (sum(x in t for x in w),)
 if op=='R': return tuple(sum(w[i:i+n] in t for i in range(len(w)-n+1)) for n in range(len(w),1,-1))
 if op=='L':
  inds=[t.index(x) for x in w if x in t]; dp=[]
  for i,x in enumerate(inds): dp.append(1+max([dp[j] for j in range(i) if inds[j]<x] or [0]))
  return (max(dp or [0]),)
 k=int(op[1:]); v=[int(a==b) for a,b in zip(w,t)]
 return (sum(v),) if k==0 else (sum(v[:k]),sum(v[k:]))
def replay(tree, names, coins=4, stock=888, history=()):
 assert names
 if isinstance(tree,str):
  assert tree=='zero' or tree in names
  return {n:[n,math.factorial(9-len(n)),0 if tree=='zero' else coins if tree==n else -1,tree,list(history)] for n in names}
 q, choices=tree; op,w=q.split('.'); k=len(w)
 assert all(c in '0123456789' for c in w) and 1<=k<=9
 assert op in {'Y','L','R'} or (op=='G0' and k==1) or (op.startswith('G') and 1<=int(op[1:])<k)
 cost=1+((stock>>k)&1); assert coins>=cost
 part=collections.defaultdict(list)
 for n in names: part[feedback(q,n)].append(n)
 assert len(choices)==len(part) and {tuple(a) for a,b in choices}==set(part)
 out={}
 for a,child in choices:out.update(replay(child,part[tuple(a)],coins-cost,stock|1<<k,history+([q,a,cost,coins-cost,stock|1<<k],)))
 return out
results=[]
for fn in ['first.jsonl','best.jsonl','safe.jsonl','zero-error.jsonl','policies.jsonl','lottery.jsonl','yellow.jsonl']:
 for e in map(json.loads,(p/fn).read_text(encoding='utf8').splitlines()):
  assert [e[k] for k in ['j','f','ct','stock']]==[1778,2954,1,888]
  r=replay(e['tree'],T); assert e['signed']==[r[t] for t in T]
  score=sum(x[1]*x[2] for x in r.values());assert score==e['score']
  results.append(dict(file=fn,question=e['tree'][0],score=score,hist=dict(collections.Counter(x[2] for x in r.values()))))
print(json.dumps(dict(names=len(T),tree_count=len(results),signed_rows=len(T)*len(results),results=results),ensure_ascii=True))
