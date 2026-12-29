from pathlib import Path
from itertools import permutations,combinations,product
from collections import defaultdict,Counter
from bisect import bisect_left
import math,json,hashlib
P=Path(__file__).resolve().parents[1]
def J(p):return json.loads((P/p).read_text())
def obs(mode,q,t):
 if mode==137:return sum(t.count(d)>0 for d in q)
 if mode==138:
  # patience sorting over target positions; hidden names are injective
  loc={d:i for i,d in enumerate(t)}; a=[]
  for d in q:
   if d in loc:
    k=bisect_left(a,loc[d])
    if k==len(a):a.append(loc[d])
    else:a[k]=loc[d]
  return len(a)
 if mode==139:return tuple(sum(t.find(q[i:i+w])!=-1 for i in range(len(q)-w+1)) for w in range(len(q),1,-1))
 c=mode-128;assert (len(q)==1 and c==0) or 0<c<len(q)
 return tuple(sum(i<len(t) and q[i]==t[i] for i in inds) for inds in (range(c),range(c,len(q))))
def w(t):return math.factorial(9-len(t))
def grp(T,k,q):
 g=defaultdict(list)
 for t in T:g[obs(k,q,t)].append(t)
 return g
def mapping(T,p):
 k,q,children=p;g=grp(T,k,q);mp={}
 for t,c in children:
  v=obs(k,q,t);assert t in g[v] and v not in mp
  mp[v]=c
 return g,mp
def play(T,b,M,p):
 if p is None:
  t=max(T,key=lambda t:(w(t),tuple(-ord(x) for x in t)));s=(b+1)*w(t)-sum(map(w,T))
  return {u:(b if t==u else -1) if s>0 else 0 for u in T}
 g,mp=mapping(T,p);fee=1+(len(p[1]) in M);assert fee<=b
 out={}
 for y,S in g.items():out.update(play(S,b-fee,M|{len(p[1])},mp.get(y)))
 assert len(out)==len(T)
 return out
def value(x):return sum(w(t)*v for t,v in x.items())
def digest(x):return hashlib.sha256(''.join(f'{t} {w(t)} {x[t]}\n' for t in sorted(x)).encode()).hexdigest()
def state(side,path):
 T=parents[side];p=J('inputs/'+side+'.hull.json');b=8;M={8,9}
 for i in path:
  g,mp=mapping(T,p);y=sorted(g)[i];b-=1+(len(p[1]) in M);M.add(len(p[1]));T,p=g[y],mp.get(y)
 return T,p,b,M
def fixed(T,b,M,p,q):
 if b<=3:return
 if p is None:assert q is None;return
 assert q is not None and p[:2]==q[:2]
 g,m=mapping(T,p);h,n=mapping(T,q);assert g==h
 fee=1+(len(p[1]) in M)
 for y,S in g.items():fixed(S,b-fee,M|{len(p[1])},m.get(y),n.get(y))
D='0123456789';parents={'A':[],'B':[]}
for length in range(10):
 for letters in combinations(D.replace(str(length),''),length):
  if sum(d in letters for d in '000344568')!=9:continue
  for seq in permutations(letters):
   t=''.join(seq)
   for side,q in [('A','80655437'),('B','80655431')]:
    if obs(132,q,t)==(1,2):parents[side].append(t)
assert all(len(t)==7329 for t in parents.values())
book=J('cert/closed.json')
for tag,record in book.items():
 if tag in ('A','B'):
  T,p,b,M=state(tag,[]);q=J('cert/'+tag+'.deploy.json')
 else:
  T,p,b,M=state('B',J('cert/'+tag+'.json')['parent']);q=J('cert/'+tag+'.closed.json')
  fixed(T,b,M,J('cert/'+tag+'.trained.json'),q)
 a,z=play(T,b,M,p),play(T,b,M,q)
 assert value(a)==record['before'][0] and value(z)==record['native'][0]
 assert digest(a)==record['old_ledger'] and digest(z)==record['ledger']
 assert [[t,w(t),a[t],z[t]] for t in sorted(T) if a[t]!=z[t]]==record['changed']
 print('signed',tag,len(T),value(a),value(z),flush=True)
panels={};rows={}
for tag,path in [('B4',[4]),('B6',[6]),('B7',[7]),('B375',[4,0])]:
 T,p,b,M=state('B',path);g,mp=mapping(T,p)
 labels={};idx=0
 for y in sorted(g):
  S=g[y];q=mp.get(y)
  if q:
   h,_=mapping(S,q)
   for u in sorted(h):
    labels.update((t,idx) for t in h[u]);idx+=1
  else:labels.update((t,idx) for t in S);idx+=1
 panels[tag]=(T,p,b,M,labels);rows[tag]=g
 print('panel',tag,len(T),idx,flush=True)
def pure(T,labels,k,q):
 return all(len({labels[t] for t in S})==1 for S in grp(T,k,q).values())
for v in J('cert/obstructions.json'):
 tag=v['panel'];T,p,b,M,L=panels[tag];k,q=v['first'];y=(v['reply']//10,v['reply']%10)
 S=grp(T,k,q)[y];n=v['allowed_max'];assert n==max(i for i in range(1,10) if i not in M and i!=len(q))
 assert len(S)==v['cell_names'] and len(set(L[t] for t in S))==v['labels']
 u,t=v['green_pair'];assert u in S and t in S and u[:n]==t[:n] and L[u]!=L[t]
 assert all(t in S and L[t]==int(l) for l,t in v['color_reps'].items())
 r=set()
 for bits in product((0,1),repeat=n-1):
  rr=tuple(sorted(len(x) for x in ''.join(map(str,bits)).split('0') if x));r.add(rr)
 assert len(r)==v['red_arity'] and v['labels']>n+1
 if v['labels']<=len(r):
  assert v['labels']==len(r)
  Q={t[i:i+n] for t in S for i in range(len(t)-n+1)}
  assert len(Q)==v['red_last']['maxrun_substrings']
  hist=Counter(len(grp(S,139,q2)) for q2 in Q)
  assert dict(hist)=={int(k):v for k,v in v['red_last']['arity_hist'].items()}
  assert not any(pure(S,L,139,q2) for q2 in Q)
print('33 literal obstruction rows and exact capacity substring negatives',flush=True)
for tag in ('B4','B6','B7'):
 T,p,b,M,L=panels[tag];g=rows[tag]
 yes=[l.split() for l in (P/'cert'/f'{tag}.second').read_text().splitlines() if ' YES ' in l]
 assert len(yes)==1 and [int(yes[0][1]),yes[0][2]]==p[:2]
 for s in yes[0][4:]:
  y,k,q=s.split(':');y=int(y);k=int(k);assert len(q) not in M|{len(p[1])};assert pure(g[y//10,y%10],L,k,q)
 menu=J('cert/menu.json')[tag];active=[y for y in sorted(g) if len({L[t] for t in g[y]})>1]
 weights=[sum(map(w,g[y])) for y in active];assert weights==menu['w']
 def mask(k,q):return sum(1<<j for j,y in enumerate(active) if pure(g[y],L,k,q))
 for z,(k,q) in menu['maximal'].items():assert mask(k,q)==int(z)
 # independently union each actual proposed menu
 for j,(value0,m,qs) in enumerate(menu['menus'],1):
  union=0
  for k,q in qs:union|=mask(k,q)
  assert union==m and len(qs)<=j and value0==sum(w for i,w in enumerate(weights) if m>>i&1)
 print('positive menu',tag,len(active),menu['size'],flush=True)
print('PASS independent signed ledger, frozen >3 skeletons and physical transcript proofs')

