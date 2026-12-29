"""Independent tests of each explicit failed reply matching; no import from bank, dom, or census."""
import collections,itertools,json,sys
from pathlib import Path
def val(k,a,b,t):
 if k=='Y':return (a in t)+(b in t)
 if k=='R':return a+b in t
 if k=='L':return 2 if a!=b and a in t and b in t[t.index(a)+1:] else int(a in t or b in t)
 return (t[0]==a,t[1]==b)
def assign(xs):
 d={};return bytes(d.setdefault(x,len(d)) for x in xs)
def closure(shell):
 d=set()
 for row in shell:
  n=max(row)+1
  for v in itertools.product(range(n),repeat=n):
   if v[0]!=0 or any(v[i]>1+max(v[:i]) for i in range(1,n)):continue
   d.add(bytes(v[x] for x in row))
 return d
def count(C,w):
 if w==1:
  fibers=collections.Counter((frozenset(t),t[0]) for t in C);X=list(fibers);W=list(fibers.values());sz=[len(s) for s,d in X]
  deck={assign(d==key for s,d in X) for key in '0123456789'}|{assign(key in s for s,d in X) for key in '0123456789'};deg=deck|{bytes(len(X))}
 else:
  X=C;W=[1]*len(X);sz=list(map(len,X));deck={assign(val(k,a,b,t) for t in X) for k in 'YLRG' for a,b in itertools.product('0123456789',repeat=2)};deg=closure(deck)
 c=collections.Counter()
 for labels in deg:
  h=collections.defaultdict(lambda:[0,0])
  for j,y in enumerate(labels):h[y][sz[j]==7]+=W[j]
  c[tuple(sorted(map(tuple,h.values())))]+=1
 return c
dom,piece=map(lambda s:json.loads(Path(s).read_text()),sys.argv[1:3])
needed=collections.defaultdict(set);cases=[];pairfail=[]
def add(q,r):needed[q].add(tuple(r));return q,tuple(r)
for q,e in dom.items():
 if e.get('type')=='identity':continue
 for dr,z in e.items():
  s,t=('03455687',q) if dr=='baseline_into_candidate' else (q,'03455687');w=z['width']
  forbidden=set()
  for r,u,h in z['failed_pairs']:
   a,b=add(s,r),add(t,u);cases.append((a,b,w,h));forbidden.add((tuple(r),tuple(u)))
  assert not any(all((tuple(r),tuple(t)) not in forbidden for r,t in zip(z['source_replies'],v)) for v in itertools.permutations(z['destination_replies']));pairfail.append((s,t))
for key,info in piece.items():
 r=tuple(map(int,key))
 if 'digit_witness' in info:continue
 for side,(w,h) in info.items():
  s,t=('80655437','80655431') if side.startswith('forward') else ('80655431','80655437')
  cases.append((add(s,r),add(t,r),w,h))
W=[''.join(p) for S in ('0345681','0345682','0345689','012345678') for p in itertools.permutations(S)]
assert len(W)==len(set(W))==378000
bins={}
for q,R in needed.items():
 d={r:[] for r in R};first=q[:4];last=q[4:]
 for s in W:
  l=sum(x==y for x,y in zip(first,s[:4]));r=sum(x==y for x,y in zip(last,s[4:]))
  if (l,r) in d:d[l,r].append(s)
 for rr,c in d.items():bins[q,rr]=c
memo={}
def get(a,w):
 k=(a,w)
 if k not in memo:memo[k]=count(bins[a],w)
 return memo[k]
for src,dst,w,(hist,i,j) in cases:
 key=tuple(map(tuple,hist));assert i>j and (get(src,w)[key],get(dst,w)[key])==(i,j)
txt=f'Exact independent signed profile counts verified: {len(cases)} pair witnesses, {len(pairfail)} complete failed equal-color matchings, {len(memo)} width-specific reply decks.\n'
Path(sys.argv[3]).write_text(txt);print(txt,end='')
