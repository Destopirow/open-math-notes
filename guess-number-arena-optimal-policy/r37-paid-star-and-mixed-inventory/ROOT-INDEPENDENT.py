from pathlib import Path
import json,itertools,collections,math
def read(p):return json.loads(Path(p).read_text())
def w(t):return math.factorial(9-len(t))
def obs(m,q,c,t):
 if m=='Y':return (sum(d in t for d in q),)
 if m=='G':
  x=[int(i<len(t) and t[i]==d) for i,d in enumerate(q)]
  return (sum(x),) if len(q)==1 else (sum(x[:c]),sum(x[c:]))
 if m=='R':return tuple(sum(q[i:i+l] in t for i in range(len(q)-l+1)) for l in range(len(q),1,-1))
 assert m=='L'
 v=[0]*(len(t)+1)
 for d in q:
  u=[0]
  for j,e in enumerate(t):u.append(max(u[-1],v[j+1],v[j]+(d==e)))
  v=u
 return (v[-1],)
def dec(k):return {137:('Y',0),138:('L',0),139:('R',0)}.get(k,('G',k-128))
def ans(k,q,t):
 m,c=dec(k);return obs(m,q,c,t)
def enc(k,q,t):
 a=ans(k,q,t)
 return int(''.join(map(str,a)) or '0')
def split(C,b,M,P):
 k,q,pairs=P;m,c=dec(k);assert q.isdigit() and 1<=len(q)<=9 and (m!='G' or (c==0 if len(q)==1 else 1<=c<len(q)))
 b1=b-1-(M>>len(q)&1);assert b1>=0;M1=M|1<<len(q)
 cells=collections.defaultdict(list)
 for t in C: cells[enc(k,q,t)].append(t)
 p={}
 for rep,child in pairs:
  assert rep in C;y=enc(k,q,rep);assert y not in p;p[y]=child
 return k,q,b1,M1,cells,p
def calc(C,b,M,P):
 if P is None:
  val=(b+1)*max(map(w,C))-sum(map(w,C))
  return (val,1,len(C)-1,0) if val>0 else (0,0,0,len(C))
 k,q,b1,M1,cells,p=split(C,b,M,P)
 return tuple(map(sum,zip(*(calc(T,b1,M1,p.get(y)) for y,T in cells.items()))))
parents=read('up/basis/physical.json');B=read('up/basis/B2.json');tr={};Z=[]
for x in parents: Z.append((x['prefix'],read(f"up/basis/names-{x['n']}.json"),8))
for x in B: Z.append((x['transcript'],x['C'],4))
for i,(prefix,C,b_expected) in enumerate(Z):
 d=tr;b=10;M=0
 for mode,q,c,r in prefix:
  a=(mode,q,c);assert d.setdefault('action',a)==a
  d=d.setdefault(tuple(r),{});b-=1+(M>>len(q)&1);M|=1<<len(q)
 assert not d and b==b_expected
 d['end']=i
seen=collections.defaultdict(set);N=mass=0
for L in range(10):
 for t0 in itertools.permutations('0123456789'.replace(str(L),''),L):
  t=''.join(t0);N+=1;mass+=w(t);d=tr
  while d:
   if 'end' in d:seen[d['end']].add(t);break
   d=d.get(obs(*d['action'],t))
assert (N,mass)==(986410,3628800)
for i,(_,C,_) in enumerate(Z):assert seen[i]==set(C) and len(seen[i])==len(C)
print('literal world',N,mass,[len(x[1]) for x in Z],flush=True)
def go(S,b,M,P,steps):
 for k,q,y in steps:
  assert P[:2]==[k,q]
  _,_,b,M,g,p=split(S,b,M,P)
  S,P=g[y],p.get(y)
 return S,b,M,P
def replace(S,b,M,P,steps,Q):
 if not steps:return Q
 k,q,y=steps[0];assert P[:2]==[k,q]
 _,_,bn,Mn,g,lookup=split(S,b,M,P)
 out=[]
 for rep,node in P[2]:
  out.append([rep,replace(g[y],bn,Mn,node,steps[1:],Q) if enc(k,q,rep)==y else node])
 assert y in lookup
 return [k,q,out]
C=read('up/basis/names-7329.json')
O=read('up/plans/installed.json');K=read('up/plans/kept.json');A=read('up/plans/a1259.json')
U,b,M,_=go(C,8,768,O,[(133,'8026523',11)])
P,bp,mp,pold=go(C,8,768,K,[(133,'8026523',11),(131,'845264',0),(129,'48615',12)])
H,bh,mh,hold=go(U,b,M,A,[(131,'825264',0),(130,'4860',1)])
assert (len(P),sum(map(w,P)),bp,mp)==(46,52,5,992)
assert (len(H),sum(map(w,H)),bh,mh)==(129,138,5,976)
assert list(H)==[l.split()[0] for l in Path('up/basis/t129.txt').read_text().splitlines()]
assert sorted(P)==sorted(l.split()[0] for l in Path('up/basis/p329.txt').read_text().splitlines())
assert calc(P,bp,mp,pold)[0]==90 and calc(H,bh,mh,hold)[0]==177
pp=read('plans/p329.json');hh=read('records/star-top.json')['p']
assert calc(P,bp,mp,pp)==(92,44,0,2)
assert calc(P,bp,mp,read('plans/p329-Y.json'))[0]==35
assert calc(P,bp,mp,read('plans/p329-G.json'))[0]==90
from collections import Counter
assert Counter(''.join(sorted(t)) for t in P)=={'012345678':40,'0134568':2,'0234568':2,'0345689':2}
K2=replace(C,8,768,K,[(133,'8026523',11),(131,'845264',0),(129,'48615',12)],pp)
A2=replace(U,b,M,A,[(131,'825264',0),(130,'4860',1)],hh)
I=replace(C,8,768,K2,[(133,'8026523',11)],A2)
# author might replace representative in equivalent cell; compare all observation trees
def standard(S,b,M,P):
 if P is None:return None
 k,q,bn,Mn,g,p=split(S,b,M,P)
 return (k,q,tuple(sorted((y,standard(T,bn,Mn,p.get(y))) for y,T in g.items())))
assert standard(C,8,768,I)==standard(C,8,768,read('plans/installed.json'))
assert standard(C,8,768,K2)==standard(C,8,768,read('plans/kept.json'))
assert standard(U,b,M,A2)==standard(U,b,M,read('plans/a1259.json'))
assert calc(C,8,768,O)==(21903,7304,7,18)
assert calc(C,8,768,I)==(21908,7301,7,21)
assert calc(C,8,768,K2)==(21900,7297,5,27)
assert calc(U,b,M,A2)==(3383,1238,4,17)
assert calc(H,bh,mh,hh)==(182,121,0,8)
for id,score in [(1507,5669),(817,3702),(865,3690)]:assert calc(read(f'up/basis/names-{id}.json'),8,768,read(f'up/basis/{id}.json'))[0]==score
print('literal grafts, parent competition, actual global increment +5, four inventories and unchanged parents verified',flush=True)
# Independent aligned star: group by match prefix/suffix directly, bit masks on the fixed list of names.
from collections import defaultdict
def sig(c,q):
 d=defaultdict(int)
 for i,t in enumerate(H):
  pairs=tuple(a==b for a,b in zip(q,t))
  d[sum(pairs[:c]),sum(pairs[c:])]|=1<<i
 return tuple(sorted(d.values()))
memo={}
for line in Path('records/star-cache.jsonl').read_text().splitlines():
 key,v,pl=json.loads(line);ix=list(map(int,key.split('.')));mask=sum(1<<i for i in ix)
 assert mask not in memo; z=calc([H[i] for i in ix],3,976,pl);assert z[0]==v
 memo[mask]=z
tt={}
for k,q,lower,*v in read('records/star.json'):
 a=sig(k-128,q);assert a not in tt and all(m in memo for m in a)
 assert tuple(v)==tuple(map(sum,zip(*(memo[m] for m in a)))) and lower<=v[0]
 tt[a]=v[0]
base='146850327';words={base}
for i in range(9):
 for d in range(10):words.add(base[:i]+str(d)+base[i+1:])
pairs={(j,q):tt[sig(j,q)] for q in words for j in range(1,9)}
assert len(pairs)==656 and len(tt)==244 and len(memo)==1360
assert set(tt)=={sig(j,q) for j,q in pairs}
assert set(memo)=={m for a in tt for m in a}
assert {a for a,v in pairs.items() if v==182}=={(4,'146850387'),(5,'146850387')}
assert max(pairs.values())==182 and sum(v>177 for v in pairs.values())==9 and sum(v>177 for v in tt.values())==5
print('656 spellings / 244 classes / 1360 distinct child witnesses, unique winning partition and nine >177 spellings',flush=True)
for k,q,v in [(129,'04080',(177,112,1,16)),(139,'50468',(177,118,0,11))]:
 assert calc(H,5,976,read(f'plans/h{k}.json'))==v
print('two physical fresh controls 177, distinct signed vectors verified',flush=True)
