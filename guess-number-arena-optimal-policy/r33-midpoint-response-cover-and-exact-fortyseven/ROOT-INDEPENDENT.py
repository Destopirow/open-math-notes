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
ledger=read('records/ancestors.json')
gain=[];changed=[]
for x in parents:
 n=x['n'];C=read(f'basis/names-{n}.json');old=read(f'predecessor/{n}.json');new=read(f'policies/{n}.json');l=next(y for y in ledger if y['n']==n)
 a=calc(C,8,768,old);b=calc(C,8,768,new);assert list(a)==l['oldSigned'] and list(b)==l['signed']
 gain.append(b[0]-a[0]);print(n,a,b,flush=True)
 _,_,ob,om,oc,op=split(C,8,768,old);_,_,nb,nm,nc,np=split(C,8,768,new)
 assert old[:2]==new[:2] and oc==nc
 for r in l['steps']:
  y=r['y'];T=oc[y];va=calc(T,ob,om,op.get(y));vb=calc(T,nb,nm,np.get(y))
  assert (len(T),sum(map(w,T)),list(va),list(vb),vb[0]-va[0])==(r['N'],r['m'],r['prior'],r['now'],r['delta'])
  assert vb[0]>=va[0]
  if vb[0]>va[0]:changed.append((n,y,len(T),sum(map(w,T)),va[0],vb[0]))
assert gain==[4,0,9,26] and len(changed)==8
print('Eight real disjoint branches',changed,'total',sum(gain),flush=True)
G=read('records/game47.json');perm=str.maketrans('12','21')
def route(path,plan=None):
 S=read('basis/names-865.json');b=8;M=768
 for k,q,y in path:
  if plan:
   k0,q0,b,M,c,p=split(S,b,M,plan);assert (k,q)==(k0,q0);S=c[y];plan=p.get(y)
  else:
   S=[t for t in S if enc(k,q,t)==y];b-=1+(M>>len(q)&1);M|=1<<len(q)
 return S,b,M,plan
C,b,M,_=route(G['oldPath'])
S,b2,M2,p=route(G['newPath'],read('policies/865.json'))
assert C==G['C'] and (b,M,b2,M2)==(6,960,6,960) and set(S)=={t.translate(perm) for t in C}
assert len(C)==47 and sum(map(w,C))==50 and p==G['installed']['plan']
for key,expected in [('fresh',158),('paid',148),('runnerUpFeasible',157)]:
 v=calc(C,b,M,G[key]['plan']);assert v==(expected,47,0,0);print(key,v,flush=True)
assert calc(S,b,M,p)==(158,47,0,0)
print('installed swap',calc(S,b,M,p),flush=True)
_,_,b1,M1,c,plans=split(C,b,M,G['fresh']['plan'])
for t,n,v in G['fresh']['depth']:
 y=enc(139,'25346',t);assert len(c[y])==n and calc(c[y],b1,M1,plans.get(y))[0]==v
# Independent mix and alternate control replays
for T,q in [(865,'4765413'),(1507,'203543'),(1259,'825264'),(1132,'280584')]:
 z=read(f'charts/witness-{T}-{q}.json');A=read(f'basis/names-{T if T in (865,1507) else 7329}.json')
 bb,mm=8,768
 if T in (1259,1132):
  A=[t for t in A if enc(133,'8026523',t)==(11 if T==1259 else 1)];bb,mm=7,896
 v=calc(A,bb,mm,z['plan']);assert v[0]=={865:3648,1507:5629,1259:3307,1132:3168}[T];print('alternate',T,v,flush=True)
for z in read('records/mixed.json'):
 A=[t for t in read('basis/names-7329.json') if enc(133,'8026523',t)==z['reply']]
 new=collections.defaultdict(list)
 for t in A:new[enc(*z['new'],t)].append(t)
 assert len(new)==z['newRank']
 for r in z['cross']:
  T=new[r['reply']];old=collections.defaultdict(list)
  for t in T:old[enc(*z['old'],t)].append(t)
  assert (T[0],len(T),sum(map(w,T)))==(r['first'],r['n'],r['mass'])
  assert sorted((k,len(U),sum(map(w,U))) for k,U in old.items())==sorted(map(tuple,r['old']))
print('mixing tables PASS',flush=True)
# independent distance and closed endpoint relation calculation
N=len(C);mask=(1<<N)-1
dist=[[len(t)-obs('L',t,0,u)[0] for u in C] for t in C]
diam=max(map(max,dist));assert diam==5
nb=[sum(1<<j for j,v in enumerate(row) if v==diam) for row in dist]
cl={mask}
for x in nb:cl|={y&x for y in cl}
assert len(cl)==29
shape=set()
for low in cl-{0}:
 high=sum(1<<i for i,x in enumerate(nb) if low&x==low)
 if high:
  closed=mask
  for i in range(N):
   if high>>i&1:closed&=nb[i]
  assert closed==low
  shape.add((high.bit_count(),low.bit_count()))
assert shape=={(1,1),(1,2),(1,4),(2,1),(3,3)} or shape=={(1,1),(2,1),(4,1),(1,2),(3,3)}
def compositions(n,k):
 if k==1:
  if n>0: yield (n,)
  return
 for i in range(1,n-k+2):
  for r in compositions(n-i,k-1):yield (i,)+r
def bound(a):
 s=a.count(1)
 return 150+s+min(3,s)-sum(i-6 for i in a if i>7)
assert [max(map(bound,compositions(47,k))) for k in range(1,6)]==[109,116,123,130,137]
assert max(bound((a,b)+r) for x,y in shape for a in range(1,x+1) for b in range(1,y+1) for r in compositions(47-a-b,4))==137
assert len({''.join(sorted(t)) for t in C})==4
print('Independent deletion diameter',diam,len(cl),shape,'LCS <=137; Y <=130',flush=True)
