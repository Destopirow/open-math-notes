import collections as C,itertools as I,json,pathlib,sys
from functools import lru_cache
root=pathlib.Path(sys.argv[1]); dom=json.loads((root/'cert/dom.json').read_text()); piece=json.loads((root/'cert/piece.json').read_text())
pop=[ ''.join(t) for s in ['0345681','0345682','0345689','012345678'] for t in I.permutations(s)]
assert len(pop)==378000 and len(set(pop))==len(pop)
@lru_cache(None)
def group(q):
 g=C.defaultdict(list)
 for t in pop:
  bits=[q[i]==t[i] if i<len(t) else False for i in range(8)]
  g[(sum(bits[:4]),sum(bits[4:]))].append(t)
 return g
def color(T):return (sum(len(x)==9 for x in T),sum(len(x)==7 for x in T))
def obs(t,q,k):
 if k=='Y':return sum(c in t for c in q)
 if k=='R':return q in t
 if k=='G':return tuple(i<len(t) and c==t[i] for i,c in enumerate(q))
 if len(q)==1:return q in t
 return 2 if any(t[i]==q[0] and q[1] in t[i+1:] for i in range(len(t))) else int(any(c in t for c in q))
def splits(P):
 start=tuple(sorted(P));seen={start};queue=[start]
 while queue:
  p=queue.pop()
  for i,j in I.combinations(range(len(p)),2):
   v=tuple(sorted([x for k,x in enumerate(p) if k not in (i,j)]+[p[i]|p[j]]))
   if v not in seen:seen.add(v);queue.append(v)
 return seen
@lru_cache(None)
def deck(q,reply,w):
 T=group(q)[reply]
 if w==1:
  # All legal width-one readings depend only on support and first position, with exact weights.
  atoms=C.Counter((frozenset(t),t[0]) for t in T);T=[''.join([x]+sorted(s-{x})) for s,x in atoms];weights=list(atoms.values())
 else:weights=[1]*len(T)
 L=sum(1<<i for i,t in enumerate(T) if len(t)==9)
 if w==1:
  weightcount=lambda mask:sum(v for i,v in enumerate(weights) if mask>>i&1)
 else: weightcount=int.bit_count
 M=set()
 for letters in I.product('0123456789',repeat=w):
  ask=''.join(letters)
  for k in 'YRGL' if w==2 else 'YGL':
   groups=C.defaultdict(int)
   for i,t in enumerate(T):groups[obs(t,ask,k)]|=1<<i
   M.update(splits(groups.values()))
 return C.Counter(tuple(sorted((weightcount(p&L),weightcount(p&~L)) for p in part)) for part in M)
def check(a,b,w,x):
 h,src,dst=x;h=tuple(map(tuple,h));assert src>dst and (deck(*a,w)[h],deck(*b,w)[h])==(src,dst),(a,b,w,h)
n=fail=0;base='03455687'
for q,t in dom.items():
 if q==base:continue
 for direction,v in t.items():
  A,B=(base,q) if direction=='baseline_into_candidate' else (q,base)
  bin=tuple(v['bin']); actual1={r for r,T in group(A).items() if color(T)==bin};actual2={r for r,T in group(B).items() if color(T)==bin}
  assert actual1==set(map(tuple,v['source_replies'])) and actual2==set(map(tuple,v['destination_replies']))
  bad=set()
  for a,b,h in v['failed_pairs']:
   a,b=tuple(a),tuple(b);check((A,a),(B,b),v['width'],h);bad.add((a,b));n+=1
  assert all(any((a,b) in bad for a,b in zip(sorted(actual1),p)) for p in I.permutations(actual2));fail+=1
print('Root bitset exact',n,'pair inequalities',fail,'complete failed matchings',flush=True)
A,B='80655437','80655431';n2=0;pure=0
for r,v in piece.items():
 r=tuple(map(int,r));a=group(A)[r];b=group(B)[r];assert color(a)==color(b)
 shortA={t for t in a if len(t)==7};shortB={t for t in b if len(t)==7};assert shortA==shortB
 tran=str.maketrans('17','71');assert {t.translate(tran) for t in a if len(t)==9}=={t for t in b if len(t)==9}
 if 'digit_witness' in v:
  assert len(set(map(len,a)))==1 and {x.translate(tran) for x in a}==set(b);pure+=1
 else:
  assert len(set(map(len,a)))==2
  for x,(w,h) in v.items():
   p,q=(A,B) if x.startswith('forward') else (B,A);check((p,r),(q,r),w,h);n2+=1
print('Root length strata:',pure,'pure',n2,'mixed pair witnesses',flush=True)
assert n+n2==90 and fail==46 and pure==5 and n2==38
