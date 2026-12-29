import json,math,itertools,collections,sys
from pathlib import Path
p=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parent.parent
base=p.parent
read=lambda name:[json.loads(l) for l in (p/name).read_text(encoding='utf8').splitlines()]
roots={int(s[0]):s[16:] for s in map(str.split,(p/'roots.txt').read_text().splitlines())}
roles=read('roles.jsonl'); ledger=read('ledger.jsonl'); certs=read('policies.jsonl')+read('fresh.jsonl')
def response(q,t):
 k,s=q.split('.'); assert s.isdecimal() and 1<=len(s)<=9
 if k=='Y':return (sum(t.count(c) for c in s),)
 if k=='L':
  for n in range(min(len(s),len(t)),-1,-1):
   for ix in itertools.combinations(range(len(s)),n):
    v=iter(t)
    if all(c in v for c in (s[i] for i in ix)):return (n,)
 if k=='R':return tuple(sum(t.find(s[i:i+n])>=0 for i in range(len(s)-n+1)) for n in range(len(s),1,-1))
 c=int(k[1:]);assert k.startswith('G') and (c==0 and len(s)==1 or 0<c<len(s))
 hits=[i for i,ch in enumerate(s) if i<len(t) and ch==t[i]]
 return (sum(i<c for i in hits),sum(i>=c for i in hits)) if c else (len(hits),)
def walk(T,tree,b,stock):
 if isinstance(tree,str):
  assert tree=='zero' or tree in T
  return {t:0 if tree=='zero' else b if tree==t else -1 for t in T}
 q,branches=tree;w=len(q.split('.')[1]);cost=1 if w in stock else 2
 assert b>=cost
 P=collections.defaultdict(list)
 for t in T:P[response(q,t)].append(t)
 A={tuple(r):v for r,v in branches};assert len(A)==len(branches) and set(A)==set(P)
 return {t:s for r,S in P.items() for t,s in walk(S,A[r],b-cost,stock-{w}).items()}
assert len(roots)==404 and all(len(T)>=38 and len(set(T))==len(T) and len(set(math.factorial(9-len(t)) for t in T))<=2 and all(len(set(t))==len(t) and 6<=len(t)<=9 for t in T) for T in roots.values())
seen={}; signs=collections.Counter()
for v in certs:
 j=v['j']; T=roots[j]; assert v['b']==4 and v['fresh']==[1,2,3]
 sig=walk(T,v['tree'],4,{1,2,3}); pairs={t:(math.factorial(9-len(t)),sig[t]) for t in T}
 assert pairs=={t:(w,s) for t,w,s in v['signed']}; score=sum(w*s for w,s in pairs.values()); assert score==v['score'];seen[j]=max(seen.get(j,0),score);signs.update(sig.values())
assert all(seen[v['j']]>=v['lower'] for v in ledger if v['delta']>0)
print('strict independent literal replay',len(certs),sum(signs.values()),dict(signs))
assert len(roles)==len(ledger)==416 and len({v['f'] for v in roles})==416 and len({(v['site'],str(v['address'])) for v in roles if v['exact']})==155
assert all({k:v[k] for k in u}==u for u,v in zip(roles,ledger))
assert all(v['low']<=v['lower']<=v['upper']<=v['high'] and v['delta']==v['ct']*(v['lower']-v['low']) and v['drop']==v['ct']*(v['high']-v['upper']) and v['closed']==(v['lower']==v['upper']) and (v['exact'] or v['ct']==1) for v in ledger)
for site in ['raw','sorter','atlas','F','all']:
 q=[v for v in ledger if v['site']==site or site=='all']; print(site,len(q),len({v['j'] for v in q}),sum(v['ct'] for v in q),sum(v['delta'] for v in q),sum(v['drop'] for v in q),len({v['j'] for v in q if v['closed']}))
assert sum(v['delta'] for v in ledger)==124 and sum(v['drop'] for v in ledger)==2240
if (base/'codex63-local-B3-20261229').is_dir():
 b3=base/'codex63-local-B3-20261229';b4=base/'codex63-local-B4-20261229-checkpoint'
 old={v['F']:v for v in map(json.loads,(b3/'ledger.jsonl').read_text().splitlines())};wide=json.loads((b4/'wide.json').read_text())
 assert len(old)==416 and set(old)=={v['f'] for v in roles};assert not set(old)&{v[0] for v in wide};assert not set(roots)&{v[1] for v in wide}
 def rows(name):return {int(s[0]):s for s in map(str.split,(b4/name).read_text().splitlines())}
 st=rows('states.txt'); br=rows('branch.txt');rim=rows('rim.txt');grid=rows('grid.txt')
 total=0
 for v in roles:
  o=old[v['f']];j=v['j'];a=st[j];assert o['J']==j and v['ct']==o['ct_min'] and v['exact']==o['ct_exact'] and v['site']==o['site'] and v['address']==o['address'] and v['low']==o['lower']
  assert roots[j]==sorted(a[14:],key=lambda t:-math.factorial(9-len(t)))
  base=list(o['new_FYLRG']);base[0]=min(base[0],int(br[j][16]));base[3]=min(base[3],int(rim[j][3]));base[4]=base[4] if grid[j][1]=='keep' else min(base[4],int(grid[j][1]))
  assert base==v['before'] and v['high']==min(o['upper'],max(v['low'],*base))
  total+=(o['upper']-v['high'])*v['ct']
 assert total==2102
 print('independent B3/B4 role inheritance; wide disjoint; incremental B4=2102, no repeated accounting')
print('PASS')
