from pathlib import Path
import json,itertools,collections,math,gzip,base64,hashlib
# Independent literal rules, no native kernel import.
def read(p):return json.loads(Path(p).read_text())
def w(t):return math.factorial(9-len(t))
def obs(m,q,c,t):
 if m=='Y':return (sum(d in t for d in q),)
 if m=='G':
  x=[int(i<len(t) and t[i]==d) for i,d in enumerate(q)]
  return (sum(x),) if len(q)==1 else (sum(x[:c]),sum(x[c:]))
 if m=='R':return tuple(sum(q[i:i+l] in t for i in range(len(q)-l+1)) for l in range(len(q),1,-1))
 assert m=='L';v=[0]*(len(t)+1)
 for d in q:
  u=[0]
  for j,e in enumerate(t):u.append(max(u[-1],v[j+1],v[j]+(d==e)))
  v=u
 return (v[-1],)
def dec(k):return {137:('Y',0),138:('L',0),139:('R',0)}.get(k,('G',k-128))
def enc(k,q,t):return int(''.join(map(str,obs(dec(k)[0],q,dec(k)[1],t))) or '0')
def split(C,b,M,P):
 k,q,cs=P;m,c=dec(k);assert q.isdigit() and 1<=len(q)<=9 and (m!='G' or (c==0 if len(q)==1 else 1<=c<len(q)))
 b1=b-1-(M>>len(q)&1);assert b1>=0;M1=M|1<<len(q);g=collections.defaultdict(list)
 for t in C:g[enc(k,q,t)].append(t)
 p={}
 for rep,ch in cs:
  assert rep in C;v=enc(k,q,rep);assert v not in p;p[v]=ch
 return b1,M1,g,p
def calc(C,b,M,P):
 if P is None:
  v=(b+1)*max(map(w,C))-sum(map(w,C));return (v,1,len(C)-1,0) if v>0 else (0,0,0,len(C))
 b1,M1,g,p=split(C,b,M,P);return tuple(map(sum,zip(*(calc(T,b1,M1,p.get(y)) for y,T in g.items()))))
parents=read('up/basis/physical.json');B=read('up/basis/B2.json');Z=[];tr={}
for x in parents:Z.append((x['prefix'],read(f"up/basis/names-{x['n']}.json"),8))
for x in B:Z.append((x['transcript'],x['C'],4))
for i,(pr,C,b0) in enumerate(Z):
 d=tr;b=10;M=0
 for mode,q,c,y in pr:
  act=mode,q,c;assert d.setdefault('action',act)==act;d=d.setdefault(tuple(y),{});b-=1+(M>>len(q)&1);M|=1<<len(q)
 assert not d and b==b0;d['end']=i
seen=collections.defaultdict(set);N=mass=0
for L in range(10):
 for p in itertools.permutations('0123456789'.replace(str(L),''),L):
  t=''.join(p);N+=1;mass+=w(t);d=tr
  while d:
   if 'end'in d:seen[d['end']].add(t);break
   d=d.get(obs(*d['action'],t))
assert (N,mass)==(986410,3628800)
for i,(_,C,_) in enumerate(Z):assert seen[i]==set(C) and len(C)==len(seen[i])
print('world',N,mass,[len(C)for _,C,_ in Z],flush=True)

# Recompute both complete strategies and all three actual cells without native observer.
L=read('records/ledger.json');R=read('up/r40-ledger.json')
old=[];new=[]
for i,n in enumerate([1507,817,865,7329]):
 C=Z[i][1];p=read('up/'+('r37-7329' if n==7329 else f'installed-{n}')+'.json')
 q=read('plans/installed-1507.json') if n==1507 else p
 old.append(calc(C,8,768,p));new.append(calc(C,8,768,q))
assert old==list(map(tuple,L['before']))==[(5702,1507,0,0),(3725,817,0,0),(3691,865,0,0),(21908,7301,7,21)]
assert new==list(map(tuple,L['after']))==[(5713,1507,0,0),(3725,817,0,0),(3691,865,0,0),(21908,7301,7,21)]
C=Z[0][1];P=read('up/installed-1507.json');Q=read('plans/installed-1507.json')
grafts={(11,11),(11,20),(11,21)}
def compare(C,b,M,p,q,path=()):
 if path in grafts:return
 if p is None or q is None:
  assert p==q;return
 assert p[:2]==q[:2]
 b1,M1,g,ps=split(C,b,M,p);_,_,h,qs=split(C,b,M,q);assert g==h
 for y,T in g.items():compare(T,b1,M1,ps.get(y),qs.get(y),path+(y,))
compare(C,8,768,P,Q)
def at(C,b,M,P,path):
 for y in path:
  b,M,g,ps=split(C,b,M,P);C=g[y];P=ps.get(y)
 return C,b,M,P
def sw(t):return t.translate(str.maketrans('12','21'))
def sep(C,b,M,p,a,z):
 cost=0
 while p is not None:
  k,q,cs=p;b1,M1,g,ps=split(C,b,M,p)
  cost+=b-b1;x=enc(k,q,a);y=enc(k,q,z)
  if x!=y:return cost
  C,b,M,p=g[x],b1,M1,ps.get(x)
 return 0
cells={};deltas=[]
FO=read('records/focus.json')
for row in L['summary']:
 y=row['y'];T,b,M,p=at(C,8,768,P,(11,y));U,B,F,q=at(C,8,768,Q,(11,y))
 assert (T,b,M)==(U,B,F) and (b,M)==(6,864)
 assert (len(T),sum(map(w,T)))==(row['N'],row['W'])
 assert set(T)=={sw(t)for t in T} and all(w(t)==w(sw(t))for t in T)
 v=calc(T,b,M,p)[0];z=calc(T,b,M,q)
 assert v==row['old'] and z==tuple(row['signed']) and z[0]==row['lower']
 delta=z[0]-v;deltas.append(delta)
 fixed=[t for t in T if t==sw(t)];F0=sum(map(w,fixed));assert F0==row['fixedMass']
 assert calc(T,b,M,None)[0]==0 and row['strictValue']==5*F0
 if fixed:
  a=row['fixedWitness'];assert not {'1','2'}&set(a)
  assert not(M>>len(a)&1)
  gp=collections.defaultdict(list)
  for t in T:gp[obs('R',a,0,t)].append(t)
  assert all(gp[obs('R',a,0,t)]==[t] for t in fixed)
 else:assert row['fixedWitness'] is None
 counts=[0]*7
 for t in T:
  t2=sw(t)
  if t<t2:counts[sep(T,b,M,q,t,t2)]+=2*w(t)
 assert counts==row['separatedAtCost']
 base=5*F0+2*(sum(map(w,T))-F0);ss=[sum(counts[1:i+1])for i in (1,2,3)]
 assert base==row['symmetricQueryCap'] and ss==row['S123'] and base+sum(ss)==row['timingUpper']>=z[0]
 print('actual',y,len(T),sum(map(w,T)),v,z[0], 'fixed',F0,'separation',counts,flush=True)
 cells[y]=T
 if y==21:
  assert q[:2]==FO['head']==[139,'8075643']
  b1,M1,g,ps=split(T,b,M,q);total=0
  for r in FO['rows']:
   rep=r['representative'];key=enc(*q[:2],rep);sub=g[key];cp=ps.get(key)
   assert len(sub)==r['size'] and calc(sub,b1,M1,cp)[0]==r['signed']==r['upper']
   total+=r['signed']
   if r['size']==16:
    assert b1==5 and M1==992 and cp==FO['focus']['witness'] and cp[:2]==[139,'015743657']
    assert len({obs('R',cp[1],0,t) for t in sub})>1
    Path('root-focus.in').write_text(''.join(f'{t} {w(t)}\n' for t in sub))
  assert total==FO['exactFixedHead']==221
assert deltas==[1,0,10] and sum(deltas)==new[0][0]-old[0][0]==11==L['delta']
assert L['global']==[R['global'][0]+11,R['global'][1]]==[15465704,21318993] and L['fixed4']==R['fixed4']
print('PASS independent whole universe, graft isolation, exact signed head lower, symmetry and pair split',flush=True)
# Independently count word classes by enumerating edge-class words and multiplying adjacency matrices
# (not DP over (last,may,must) prefix). Each edge is absent, possible, or forced.
bounds=read('records/bounds.json');Cyl=read('records/cylinder.json')
from functools import lru_cache
for row in bounds:
 y=row['y'];T=cells[y]; rate={}
 # Read frozen raw evidence, not live author results.
 ev=read('records/evidence.json')
 packed=b''.join(base64.b64decode(Path(p).read_bytes()) for p in ev['chunks'])
 assert hashlib.sha256(packed).hexdigest()==ev['gzip']
 data=json.loads(gzip.decompress(packed)); assert len(data)==35 and {k:hashlib.sha256(v.encode()).hexdigest() for k,v in data.items()}==ev['files']
 for ln in data[f'p{y}.out'].splitlines():
  s=ln.split()
  if s[0]=='rate':rate[int(s[1])]=int(s[2])
 assert len(rate)==30
 adj={k:[[] for _ in range(10)]for k in range(3)}
 for a in range(10):
  for b in range(10):
   n=sum(str(a)+str(b) in t for t in T);typ=0 if n==0 else 2 if n==len(T) else 1
   adj[typ][a].append(b)
 @lru_cache(None)
 def sig(x,n):
  s=tuple(sum(((x>>i)&((1<<k)-1))==((1<<k)-1) for i in range(n-k+1)) for k in range(1,n+1))
  return s
 limit={11:422,20:358,21:219}[y];counts={}
 def visit(depth,vec,f,m):
  if depth in (4,5,7,8):
   width=depth+1;count=sum(vec)
   if count:
    opts=[i for i in range(depth) if m>>i&1 and not(f>>i&1)]
    labels=set()
    for bits in itertools.product((0,1),repeat=len(opts)):
     x=f+sum(v<<i for v,i in zip(bits,opts));labels.add(sig(x,depth))
    tot,checked=counts.get(width,(0,0));counts[width]=(tot+count,checked+count*(rate[len(labels)]>limit))
  if depth==8:return
  for t in range(3):
   nv=[0]*10
   for i,n in enumerate(vec):
    for j in adj[t][i]:nv[j]+=n
   if any(nv):visit(depth+1,nv,f|((t==2)<<depth),m|((t>0)<<depth))
 visit(0,[1]*10,0,0)
 for wi,_,checked,skipped in Cyl[str(y)]:
  assert counts[wi]==(10**wi,checked) and skipped+checked==10**wi
 print('paid cylinders independent edge-class matrix',y,counts,flush=True)
print('PASS independent cylinder coverage')
