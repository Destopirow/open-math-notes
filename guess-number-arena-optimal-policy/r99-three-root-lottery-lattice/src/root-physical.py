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


assert len(loss)==316 and len(D['nodes'])==1635 and len(loss)*len(board)==118500
hard=cert['hard_names']; A=set(hard[:12]); Bstar=set(hard[12:])
assert len(A)==12 and len(Bstar)==33
a_ids=tickets['canonical_A']
assert len(a_ids)==6 and set.union(*(loss[k] for k in a_ids))==A and sum(len(loss[k]) for k in a_ids)==12
blocks=json.loads((B/'inputs/blocks.json').read_text())
expected_keys={(9+i,18+j,8-i-j) for j in range(4) for i in range(8-2*j)}|{(18,43,9)}
assert {tuple(map(int,k.split(','))) for k in blocks}==expected_keys
for k,bank in tickets['conditional'].items():
 n=sum(map(int,k.split(','))); assert all(w>0 and isinstance(w,int) for x,w in bank)
 assert sum(w for x,w in bank)==n and len(set(x for x,w in bank))==len(bank)
 assert all(not loss[x]&A for x,w in bank)
 assert all(sum(w for x,w in bank if t in loss[x])==n*9//35 for t in Bstar)
 assert all(sum(w for x,w in bank if t in loss[x])==0 for t in set(board)-A-Bstar)
 assert [sum(w for x,w in bank if x.startswith('B'+str(i)+'-')) for i in range(3)]==list(map(int,k.split(',')))
 # verify the actual third read for all paths reaching a hard name.
 for x,w in bank:
  j=int(x[1]); c=['L 071','L 357','L 781'][j]
  assert all(raw[x][t][2][2][0]==c for t in hard)
 assert [(int(x.split('-')[1],16),int(x[1]),w) for x,w in bank]==[tuple(r) for r in blocks[k]]
assert min(map(len,tickets['conditional'].values()))==13
print('Independent physical: 316 trees, 1635 nodes, 118500 target traces; 6 disjoint A pairs, 21 integer blocks and all 33 conditional marginals, root histories exact.')
# Direct primitive G and R recipe injectivity, complete recombination vs independent catalogue.
M=2**45-1; AA=(1<<12)-1; dd=(1<<22)|(1<<31)
def mass(v):return v.bit_count()+(v&dd).bit_count()
cc=collections.defaultdict(set); recipes=collections.defaultdict(dict)
for line in (B/'cert/cells.tsv').read_text().splitlines():
 c,z,cmd=line.split();c=int(c);z=int(z);k,q=cmd.split(':');k=int(k)
 a=(f'G {q} {k-128}' if k<=136 else f'R {q}' if k==139 else f'Y {q}' if k==137 else f'L {q}')
 assert len(q)>=3 and len(q)<=9 and not z&AA and z&c==z
 winners=[t for i,t in enumerate(hard) if (c^z)>>i&1]
 groups={signal(a,t) for i,t in enumerate(hard) if c>>i&1}
 assert len({signal(a,t) for t in winners})==len(winners)==len(groups)
 assert z not in cc[c]; cc[c].add(z); recipes[c][z]=a
dd2=collections.defaultdict(set)
for line in (B/'cert/indcells.tsv').read_text().splitlines():
 c,z=map(int,line.split());dd2[c].add(z)
assert cc==dd2 and sorted(map(len,cc.values()))==[37,46,54,133,181]
actual=set()
for j,q in enumerate(['L 071','L 357','L 781']):
 groups=collections.defaultdict(int)
 for i,t in enumerate(hard):groups[signal(q,t)]|=1<<i
 cs=[cc[c] if c in cc else {0} for c in groups.values()]
 for row in itertools.product(*cs):
  z=sum(row);assert mass(z)==9 and not(z&AA)
  assert ((z>>27)&1)<=int(j==0) and ((z>>22)&1)+((z>>31)&1)<=int(j==1)
  assert ((z>>23)&1)+((z>>24)&1)<=int(j==0)+2*int(j==2)
  actual.add((z,j))
listed=set(tuple(map(int,x.split())) for x in (B/'cert/maskset.tsv').read_text().splitlines())
assert actual==listed and len(actual)==13301 and len(set(z for z,j in actual))==13300
assert [sum(j==k for z,j in actual) for k in range(3)]==[8326,4921,54]
print('Independent literal recipe/face audit: 451 local recipes injective on winners; exact 13301 labelled projections, five target inequalities.')
