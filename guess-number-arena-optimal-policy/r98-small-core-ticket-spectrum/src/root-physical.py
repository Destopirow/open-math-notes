import json, gzip, math, collections, itertools, functools, pathlib, sys
from fractions import Fraction as F
B=pathlib.Path(sys.argv[1]); parent=pathlib.Path(sys.argv[2])
board=sorted(t for row in (parent/'p94/p86/cert/site.txt').read_text().splitlines() for t in row.split()[1:])
assert len(board)==len(set(board))==375 and all(len(set(x))==len(x) for x in board)
@functools.cache
def subseqs(x):
 return frozenset(''.join(x[i] for i in range(len(x)) if mask>>i&1) for mask in range(1<<len(x)))
@functools.cache
def signal(a,t):
 kind,q,*e=a.split();n=len(q)
 assert 1<=n<=9 and q.isascii() and q.isdecimal()
 if kind=='G':
  if n==1: assert not e;return (int(t.startswith(q)),)
  cut=int(e[0]);assert len(e)==1 and 0<cut<n
  z=[i for i,(a,b) in enumerate(zip(q,t)) if a==b];return sum(i<cut for i in z),sum(i>=cut for i in z)
 assert not e
 if kind=='Y':return (sum(t.count(v) for v in q),)
 if kind=='L':return (max(map(len,subseqs(q)&subseqs(t))),)
 assert kind=='R'
 return tuple(sum(q[i:i+j] in t for i in range(n-j+1)) for j in range(n,1,-1))
H=[t for t in board if signal('G 4860 2',t)==(0,1)]
assert len(H)==129
pairs=[set([H[i],H[j]]) for i,j in [(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)]]
key={t:(signal('G 4860 2',t),signal('R 25046',t) if t in H else None) for t in board}
cert=json.loads((B/'cert/checks.json').read_text()); D=json.loads((B/'cert/dag.json').read_text());tickets=json.loads((B/'cert/ticket-map.json').read_text())
raw=collections.defaultdict(dict)
for line in gzip.open(B/'cert/paths.jsonl.gz','rt'):
 a,t,c,v,trace=json.loads(line);assert t not in raw[a];raw[a][t]=(c,v,trace)
expected={p:(C,n,m) for p,C,n,m,_ in cert['policies']}
loss={};costs={}
def walk(cell,node,bal,stock,first=None):
 assert bal>0
 action,*children=D['nodes'][node]
 if first is None and len({key[t] for t in cell})==1 and all(not pair<=set(cell) for pair in pairs):first=6-bal
 if not children:
  assert first is not None and action.startswith('S ')
  return {t:(first,bal if t==action[2:] else -1,[[action,bal]]) for t in cell}
 kind,q,*_=action.split();width=len(q);fee=1+(width in stock)
 groups=collections.defaultdict(list)
 for t in cell:groups[signal(action,t)].append(t)
 edges={tuple(z):v for z,v in children[0]};assert len(edges)==len(children[0]) and set(edges)==set(groups)
 out={}
 for z,g in groups.items():
  if not g:raise AssertionError()
  sub=walk(g,edges[z],bal-fee,stock|{width},first)
  for t,(c,v,trace) in sub.items():out[t]=(c,v,[[action,list(z),bal]]+trace)
 return out
for name,(C,root) in D['roots'].items():
 res=walk(board,root,6,{6,7,8,9});assert res==raw[name]
 loss[name]={t for t,(c,v,_) in res.items() if v<=0};costs[name]=sum(math.factorial(9-len(t))*c for t,(c,v,_) in res.items())
 assert costs[name]==C==expected[name][0] and len(loss[name])==expected[name][1]
 assert loss[name]<=set(cert['hard_names'])
 assert sum(1<<i for i,t in enumerate(cert['hard_names']) if t in loss[name])==int(expected[name][2],16)

for k,n,weights,T in [('twelve',12,[3]*8+[2,1,1,1],29),('thirteen611',13,[5]*8+[3,2,2,1,1],49)]:
 names=tickets[k]; assert len(names)==n==len(set(names)); assert sum(weights)==T and max(costs[x] for x in names)<=611
 loads={t:sum(w for w,x in zip(weights,names) if t in loss[x]) for t in board}
 certbank=cert['banks'][k]
 assert max(loads.values())==weights[0]==certbank['maximum_loss']
 assert F(T-max(loads.values()),T)==F(certbank['floor'])
 assert [len(loss[x]) for x in names]==certbank['loss_sizes']
 print(k,F(T-max(loads.values()),T), 'physical',n,'tickets, cap',max(costs[x] for x in names))
assert len(loss)==19 and len(D['nodes'])==547 and len(loss)*len(board)==7125
print('Root independent: 19 named roots, 547 nodes, 7125 exact traces; full partitions, balances, stock, diagnostic fees, hard-mask losses exact.')
