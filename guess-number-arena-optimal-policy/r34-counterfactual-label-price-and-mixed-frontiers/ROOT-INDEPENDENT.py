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
assert gain==[6,0,12,8] and len(changed)==9
assert sum(x[2] for x in changed)==3350 and sum(x[3] for x in changed)==3543 and sum(x[4] for x in changed)==10471 and sum(x[5] for x in changed)==10497
print('Nine disjoint branches',changed,'total',sum(gain),flush=True)
def base(n):
 if n in (865,1507):return read(f'basis/names-{n}.json'),8,768
 assert n in (1259,1132)
 S=[t for t in read('basis/names-7329.json') if enc(133,'8026523',t)==(11 if n==1259 else 1)]
 assert len(S)==n
 return S,7,896
def path(C,b,M,P):
 for k,q,y in P:
  C=[t for t in C if enc(k,q,t)==y];b-=1+(M>>len(q)&1);M|=1<<len(q)
 return C,b,M
for n,q,v in [(865,'4765413',3668),(1507,'203543',5653),(1259,'825264',3330),(1132,'280584',3189)]:
 C,b,M=base(n);r=calc(C,b,M,read(f'controls/{n}-{q}.json'));assert r[0]==v;print('alternate',n,r,flush=True)
def groups(C,k,q):
 g=collections.defaultdict(list)
 for t in C:g[enc(k,q,t)].append(t)
 return g
def mix(C,k,q,old):
 g=groups(C,k,q);e=0;c=-sum(w(t)**2 for t in C)
 for U in g.values():
  a=collections.Counter()
  for t in U:a[enc(*old,t)]+=w(t)
  e+=sum(a.values())-max(a.values());c+=sum(a.values())**2
 return e,c
for y,N,v in [(11,257,945),(12,125,524)]:
 C,b,M=path(*base(865),[(131,'4765413',y)])
 assert len(C)==N
 old=(131,'4365413')
 r=read(f'records/menu-{y}.json')
 for z in r['rows']:
  assert mix(C,z['k'],z['q'],old)==(z['e'],z['c'])
  assert calc(C,b,M,z['tree'])[0]==z['v']
 g=read(f'controls/guard-{y}.json')
 assert calc(C,b,M,g)[0]==(923 if y==11 else 495)
 _,_,_,_,cells,plans=split(*base(865),read('controls/865-4765413.json'))
 assert calc(C,b,M,plans[y])[0]==v
 print('menu',y,len(r['rows']),v,flush=True)
for z in read('records/cases.json'):
 C,b,M=path(*base(z['parent']),z['path'])
 assert len(C)==len(z['C']) and set(C)==set(z['C']) and (b,M)==(z['b'],z['M'])
 assert calc(C,b,M,z['plan'])[0]==z['v']
 if 'first' in z:
  for k,name in [('r','reveal'),('m','mixed')]:
   P=z['first'][name];assert calc(C,b,M,P)[0]==z['first'][k]
   assert (mix(C,*P[:2],z['old'])[0]==0)==(k=='r')
 if 'revealed' in z:
  g=groups(C,*z['old']);assert len(g)==len(z['revealed'])
  oracle=0
  for y,v,P in z['revealed']:
   assert calc(g[y],b,M,P)[0]==v;oracle+=v
 else:oracle=None
 if 'oldP' in z:assert calc(C,b,M,z['oldP'])[0]==z['oldValue']
 if 'freeReveal' in z:
  P=z['freeReveal'];assert not M>>len(P[1])&1 and mix(C,*P[:2],z['old'])[0]==0 and calc(C,b,M,P)[0]==33
 print('local',z['id'],len(C),z['v'],'oracle',oracle,flush=True)
 if z['id']=='12/12':
  Path('targets31.txt').write_text('\n'.join(C)+'\n')
for id in ['11/1','11/2','11/3','12/12','12/13']:
 C,b,M=path(*base(865),[(131,'4765413',int(id.split('/')[0])),(130,'300574' if id.startswith('11') else '846527',int(id.split('/')[1]))])
 R=read('records/colored-'+id.replace('/','-')+'.json');N=len(C);full=(1<<N)-1;old=(131,'4365413')
 # Author color order is first listed name, not the first in the sorted world.
 ordered=next((z['C'] for z in read('records/cases.json') if z['id']==id),None)
 if ordered:C=ordered
 black=enc(*old,C[0]);labels=[int(enc(*old,t)!=black) for t in C]
 A=[[len(t)-obs('L',t,0,u)[0] for u in C] for t in C];D=max(map(max,A));F=[sum(1<<j for j,v in enumerate(row) if v==D) for row in A]
 cl={full}
 for x in F:cl|={y&x for y in cl}
 assert (N,D,len(cl))==(R['N'],R['diam'],R['intersectionCount'])
 def stats(s):return tuple(sum(bool(s>>i&1) and labels[i]==k and (not h or w(C[i])==2) for i in range(N)) for k in (0,1) for h in (0,1))
 shapes=set()
 for s in cl-{0}:
  l=sum(1<<i for i,x in enumerate(F) if x&s==s)
  if l:assert not l&s;shapes.add((stats(l),stats(s)))
 expected={tuple(map(tuple,z)) for z in R['shapes']}
 if shapes!=expected:shapes={(a[2:]+a[:2],b[2:]+b[:2]) for a,b in shapes}
 assert shapes==expected
 print('colored distance',id,N,D,len(cl),len(shapes),flush=True)
