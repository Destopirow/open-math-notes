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
parents=read('basis/physical.json');B=read('basis/B2.json');tr={};Z=[]
for x in parents: Z.append((x['prefix'],read(f"basis/names-{x['n']}.json"),8))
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
import hashlib
from fractions import Fraction
for fn,n,sha,h in read('MANIFEST.json')['files']:
 data=Path(fn).read_bytes()
 assert len(data)==n and hashlib.sha1(b'blob '+str(n).encode()+b'\0'+data).hexdigest()==sha and hashlib.sha256(data).hexdigest()==h
for f in read('basis/pins.json')['files']:
 data=Path(f['local']).read_bytes()
 assert len(data)==f['bytes'] and hashlib.sha256(data).hexdigest()==f['sha256'] and hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()==f['blob']
print(len(read('MANIFEST.json')['files']), 'manifest +', len(read('basis/pins.json')['files']), 'predecessor local hashes',flush=True)
def path(C,b,M,p,steps):
 for k,q,y in steps:
  assert p[:2]==[k,q]
  _,_,b,M,g,lookup=split(C,b,M,p)
  C,p=g[y],lookup.get(y)
 return C,b,M,p
def clean(C,b,M,P):
 if P is None:return len(C)==1
 k,q,b1,M1,g,lookup=split(C,b,M,P)
 return all(clean(T,b1,M1,lookup.get(y)) for y,T in g.items())
def groups(C,k,q):
 g=collections.defaultdict(list)
 for t in C:g[enc(k,q,t)].append(t)
 return g
C=read('basis/names-7329.json');P=read('basis/7329.json')
old=calc(C,8,768,P); new=calc(C,8,768,read('plans/installed.json'))
assert old==(21782,7295,6,28) and new==(21903,7304,7,18)
led=read('records/ledger.json')
assert list(new)==led['final'] and list(old)==led['baseline'] and led['candidate']==[15465510+new[0]-old[0],21318993]
charts={'kept':(C,8,768,P)}
for n,y,q in [(1132,1,'280584'),(1259,11,'825264')]:
 T,b,M,oldp=path(C,8,768,P,[[133,'8026523',y]])
 assert len(T)==n
 charts['a'+str(n)]=(T,b,M,read(f'basis/{n}-{q}.json'))
 for t in T:assert t in C
 if n==1132:
  T47,b47,M47,p47=path(*charts['a1132'],[[132,'280584',11],[132,'76850',10]])
  old47=oldp[:2]
  assert (b47,M47,len(T47))==(5,992,47)
  assert old47==[130,'02608'] and calc(T47,b47,M47,p47)[0]==100
 else:
  H,bH,MH,pH=path(*charts['a1259'],[[132,'825264',0],[131,'845264',1]]) if False else (None,None,None,None)
  alt=charts['a1259'];k,q,_,_,g,_=split(alt[0],alt[1],alt[2],alt[3]);sub=path(*alt,[[k,q,0]])
  k,q,*_=split(sub[0],sub[1],sub[2],sub[3]);H,bH,MH,pH=path(*sub,[[k,q,1]])
  oldH=oldp[:2];assert (len(H),sum(map(w,H)),bH,MH)==(129,138,5,976)
  assert oldH==[131,'845264'] and calc(H,bH,MH,pH)[0]==163
# independently enumerate actual occurrence keys and old policies by replay
sites=collections.defaultdict(list)
def walk(ch,S,b,M,p,steps):
 if b<5 or not p:return
 if b==5:
  if 7<=len(S)<=47 and (M&960)==960 and max(map(w,S))<=2:sites[(tuple(sorted(S)),M)].append((ch,steps,calc(S,b,M,p),p))
  return
 k,q,b1,M1,g,lookup=split(S,b,M,p)
 for y,U in g.items():walk(ch,U,b1,M1,lookup.get(y),steps+[[k,q,y]])
for ch,pr in charts.items():walk(ch,*pr,[])
assert len(sites)==335 and sum(len(x) for x in sites.values())==348
ordered=sorted(sites,key=lambda x:(len(x[0]),'|'.join(x[0]),x[1]))
# compute each actual site with independent policy replay
byid={f'p{i:03d}':x for i,x in enumerate(ordered)}
proved={}
for line in Path('records/sites.tsv').read_text().splitlines():
 s=line.split(' ',9);id=s[0];a=list(map(int,s[1:9]));p=json.loads(s[9]);U,M=byid[id]
 prior=max(t[2][0] for t in sites[U,M]);v=calc(U,5,M,p)[0]
 assert (a[0],a[1],a[2])==(prior,len(U),M),(id,a[:3],prior,len(U),M)
 assert a[3]==v and a[4]==max(prior,v)
 proved[id]=a[4]
assert len(proved)==334 and 'p329' not in proved
U,M=byid['p329'];assert len(U)==46 and sum(map(w,U))==52
assert max(t[2][0] for t in sites[U,M])==90
a=Path('records/p329-upper.tsv').read_text().split(' ',5);assert (int(a[0]),int(a[1]))==(18,101) and calc(U,5,M,json.loads(a[5]))[0]==18
proved['p329']=90
# re-evaluate every occurrence and identify all changed grafts at real observations
grafts=[]
for ch,pr in charts.items():
 S,b,M,p=pr;np=read('plans/'+ch+'.json')
 a=calc(*pr);z=calc(S,b,M,np)
 assert list(a)==led['charts'][ch]['old'] and list(z)==led['charts'][ch]['now']
 for id,(U,M0) in byid.items():
  for ch0,steps,val,_ in sites[U,M0]:
   if ch0!=ch:continue
   S0,b0,M1,nn=path(S,b,M,np,steps)
   zz=calc(S0,b0,M1,nn)
   assert set(S0)==set(U) and M0==M1 and b0==5
   assert zz[0]==proved[id],(id,zz,proved[id])
   if zz[0]>val[0]:grafts.append((id,ch,steps,list(val),list(zz)))
 print('chart',ch,a,z,flush=True)
assert sorted(grafts)==sorted((a['id'],a['chart'],a['path'],a['old'],a['now']) for a in led['grafts'] if a['id']!='H129')
for x in led['choices']:
 y=x['y'];a,b,M,p=path(C,8,768,read('plans/kept.json'),[[133,'8026523',y]])
 k=calc(a,b,M,p)[0];alt=calc(a,b,M,read('plans/a'+str(x['n'])+'.json'))[0]
 assert (k,alt)==(x['kept'],x['alternate'])
 ai,bi,Mi,pi=path(C,8,768,read('plans/installed.json'),[[133,'8026523',y]])
 assert set(ai)==set(a) and calc(ai,bi,Mi,pi)[0]==max(k,alt)
for id,z in led['parents']:
 t=read(f'basis/names-{id}.json');p=read('plans/installed.json' if id==7329 else f'basis/{id}.json')
 assert list(calc(t,8,768,p))==z
print('335 distinct/348 occurrences; 334 exact, one open 90..101; actual grafts, choice, parents and +121 replayed',flush=True)
# independent colour derivation
def labels(T,source,fn):
 raw=[enc(*source,t) for t in T]; lab=sorted(set(raw)); cs=dict(zip(T,[lab.index(a) for a in raw]))
 rows=[(t,int(v),int(c)) for t,v,c in map(str.split,Path(fn).read_text().splitlines())]
 assert set(t for t,_,_ in rows)==set(T) and all(w(t)==v and cs[t]==c for t,v,c in rows)
 return lab, cs
l,cs=labels(T47,old47,'basis/t47.txt');assert l==[0,1,2,10,11,20,21]
mass=[sum(w(t) for t in T47 if cs[t]==i) for i in range(7)];assert mass==[4,6,4,14,9,7,3]
lh,chs=labels(H,oldH,'basis/t129.txt')
# fixed head and lower-only menu at actual cells
for fn in ['shell129','menu129']:
 for h in read('records/'+fn+'.json'):
  p=h['plan'];assert p[:2]==[h['k'],h['q']]
  assert list(calc(H,5,976,p))==h['signed']
  k,q,b,M,g,lp=split(H,5,976,p)
  assert (b,M)==(h['b'],h['M']) and len(g)==len(h['rows'])
  zr=0
  for yy,n,v0,z,*extra in h['rows']:
   U=g[yy];baseline=split(H,5,976,pH)[5].get(yy) if pH[:2]==p[:2] else None
   assert len(U)==n and calc(U,b,M,baseline)[0]==v0 and calc(U,b,M,lp.get(yy))[0]==z
   if extra:assert extra[0]>=z
   zr+=z
  assert zr==h['signed'][0]
assert read('records/shell129.json')[0]['signed']==[177,124,0,5]
print('actual47 and129 colours/weights/fixed and 11 alternative heads replayed',flush=True)
# exact candidate policies from independent literal DP, plus affine and shadow checks
def E(P):
 return sum(len(U)-max(collections.Counter(cs[t] for t in U).values()) for U in groups(T47,*P[:2]).values())
V={};W={}
for b,tag in [(4,'4'),(5,'')]:
 fresh={}
 for l in Path(f'records/fresh{tag}.tsv').read_text().splitlines():
  a=l.split(' ',2);e,v=map(int,a[:2]);p=json.loads(a[2]);assert E(p)==e and calc(T47,b,992,p)[0]==v and len(p[1])<=4;fresh[e]=(v,p)
 cross=[l for l in Path(f'records/cross{tag}.tsv').read_text().splitlines() if l.startswith('GR ')]
 lc=[l.split() for l in Path(f'records/lcs{tag}.tsv').read_text().splitlines() if l.startswith('L ')]
 val=[];wit=[];count=0
 for i,l in enumerate(cross):
  a=l.split(' ',6);e,f,v,cap,n=map(int,a[1:6]);p=json.loads(a[6]);assert e==i and f==fresh.get(e,(-1,None))[0]
  if p: assert len(p[1])>=5
  else: p=fresh[e][1];assert v==f
  assert E(p)==e and calc(T47,b,992,p)[0]==v
  assert int(lc[e][1])==e and int(lc[e][3])<=v
  count+=int(lc[e][2]);val.append(v);wit.append(p)
 assert len(val)==34 and count==172565650
 assert [x['v'] for x in read(f'records/spectrum{tag}.json')['prices']]==val
 V[b]=val;W[b]=wit
 assert max(val)==(104 if b==5 else 57)
 print('physical E row',b,val,flush=True)
assert all(clean(T47,5,992,p) and calc(T47,8,992,p)[0]==V[5][e]+141 for e,p in enumerate(W[5]))
exceptions=[e for e in range(34) if V[4][e]!=V[5][e]-47]
assert exceptions==[0,1,10,22,32]
for e in range(34):
 if e not in exceptions:assert clean(T47,4,992,W[5][e]) and calc(T47,4,992,W[5][e])[0]==V[4][e]
# independently enumerate all pairwise rational ties on upper envelope
values=V[5];knots={Fraction(0)}|{Fraction(values[j]-values[i],j-i) for i in range(34) for j in range(i+1,34) if values[j]>=values[i]}
def winners(x):
 a=[v-i*x for i,v in enumerate(values)]
 return [i for i,v in enumerate(a) if v==max(a)]
sh=[(k,winners(k)) for k in sorted(knots) if k==0 or len(winners(k))>1]
assert sh==[(Fraction(*x['lambda']),x['ties']) for x in read('records/spectrum.json')['shadow']]
print('68 actual E witnesses, LCS caps/counts, clean credit law, exceptions and rational tariff verified',flush=True)
# independent block values and partitions by restricted-growth strings instead of subset recursion
B={};P={}
for b in [3,4,5,6]:
 B[b]={};P[b]={}
 for l in Path(f'records/coarse{b}.tsv').read_text().splitlines():
  x=l.split(' ',6);m,n,bb,v=map(int,x[:4]);p=json.loads(x[6]);S=[t for t in T47 if m>>cs[t]&1]
  assert bb==b and len(S)==n and calc(S,b,992,p)[0]==v
  B[b][m]=v;P[b][m]=p
 assert len(B[b])==127
for m in range(1,128):
 S=[t for t in T47 if m>>cs[t]&1]
 assert B[5][m]==B[4][m]+len(S) and B[6][m]==B[5][m]+len(S)
 assert clean(S,4,992,P[4][m]) or (clean(S,5,992,P[5][m]) and calc(S,4,992,P[5][m])[0]==B[4][m])
sat3=0
for m in range(1,128):
 S=[t for t in T47 if m>>cs[t]&1]
 sat3+=int(clean(S,3,992,P[3][m]) or (clean(S,4,992,P[4][m]) and calc(S,3,992,P[4][m])[0]==B[3][m]))
assert sat3==47
def rg(a):
 if len(a)==7:
  p=tuple(sum(1<<i for i,x in enumerate(a) if x==k) for k in range(max(a)+1))
  yield p
 else:
  for x in range(max(a)+2):yield from rg(a+[x])
parts=list(rg([0]));assert len(parts)==len(set(parts))==877
score=lambda p,b=5:sum(B[b][m] for m in p)
mx={b:[max(score(p,b) for p in parts if len(p)==k) for k in range(1,8)] for b in B}
lat=read('records/lattice.json')
for b in B:assert mx[b]==[x[1] for x in lat['Y'][str(b)]['byK']]
ref=lambda p,q:all(any(a&c==a for c in q) for a in p)
norm=lambda p:tuple(sorted(p))
b3=[p for p in parts if len(p)==3 and score(p)==mx[5][2]]
b4=[p for p in parts if len(p)==4 and score(p)==mx[5][3]]
assert len(b3)==len(b4)==1 and not ref(b4[0],b3[0])
assert max(score(p) for p in parts if len(p)==4 and ref(p,b3[0]))==148
assert max(score(p) for p in parts if len(p)==3 and ref(b4[0],p))==142
# independent join/meet via label adjacency connected components; compare entire distribution
def meet(p,q):return [a&b for a in p for b in q if a&b]
def join(p,q):
 adj=[0]*7
 for block in p+q:
  for i in range(7):
   if block>>i&1:adj[i]|=block
 unseen=127;out=[]
 while unseen:
  s=unseen&-unseen;old=0
  while old!=s:
   old=s
   for i in range(7):
    if s>>i&1:s|=adj[i]
  out.append(s);unseen^=s
 return out
cnt=collections.Counter()
for i,p in enumerate(parts):
 for q in parts[i+1:]:cnt[score(p)+score(q)-score(meet(p,q))-score(join(p,q))]+=1
assert sum(cnt.values())==384126 and (min(cnt),max(cnt))==(-8,34)
assert (sum(v for k,v in cnt.items() if k>0),sum(v for k,v in cnt.items() if k<0),cnt[0])==(342859,7247,34020)
# independent maximal chain by splitting one block, no partition-pair reachability table
def splits(p):
 for m in p:
  x=(m-1)&m
  while x:
   if x&(m&-m) and m^x:yield tuple([u for u in p if u!=m]+[x,m^x])
   x=(x-1)&m
chains=collections.Counter()
def traverse(p,w=0,s=0):
 regret=mx[5][len(p)-1]-score(p)
 w=max(w,regret);s+=regret
 if len(p)==7:chains[w,s]+=1
 else:
  for z in splits(p):traverse(z,w,s)
traverse((127,))
assert sum(chains.values())==56700 and min(w for w,s in chains)==1 and min(s for w,s in chains)==1 and chains[1,1]==2
print('508 block policies and affine horizon; 877 partitions, 384126 defects, 56700 chains independent exact; Regret (1,1) two chains',flush=True)
