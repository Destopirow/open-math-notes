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
perm=str.maketrans('12','21')
gains=[];count=[0,0,0,0];changed=oldsum=newsum=names=mass=0;changed_profile=[0,0,0]
for x in parents:
 n=x['n'];C=read(f'basis/names-{n}.json');old=read(f'basis/tree-{n}.json');new=read(f'policies/{n}.json')
 a=calc(C,8,768,old);b=calc(C,8,768,new);assert a[0]==x['floor']
 assert set(t.translate(perm) for t in C)==set(C)
 count=[u+v for u,v in zip(count,b)]
 gains.append(b[0]-a[0])
 print(n,a,b,flush=True)
 _,_,ob,om,oc,op=split(C,8,768,old);_,_,nb,nm,nc,np=split(C,8,768,new)
 same=old[:2]==new[:2]
 assert same or old[0]==new[0] and old[1].translate(perm)==new[1]
 for key,T in oc.items():
  S=nc[key];assert set(S)==set(T if same else [t.translate(perm) for t in T])
  va=calc(T,ob,om,op.get(key));vb=calc(S,nb,nm,np.get(key));assert vb[0]>=va[0]
  if vb[0]>va[0]:
   changed+=1;oldsum+=va[0];newsum+=vb[0];names+=len(S);mass+=sum(map(w,S));changed_profile=[u+v for u,v in zip(changed_profile,vb[1:])]
 if n==7329:
  assert new[:2]==[133,'8026523']
  for key,query,goal in [(31,'4046',1069),(22,'60475',578)]:
   S=nc[key];p=np[key];assert p[1]==query;z=calc(S,nb,nm,p);print('mixed',key,len(S),z,collections.Counter(enc(old[0],old[1],t) for t in S),flush=True);assert z[0]==goal
assert gains==[22,0,9,195]
assert (changed,oldsum,newsum,names,mass,changed_profile)==(18,26864,27090,8867,9287,[8830,4,33])
print('signed full parent',gains,count,changed,oldsum,newsum,names,mass,changed_profile,flush=True)
for z in read('records/local-index.json'):
 C=read(f"basis/names-{z['parent']}.json");b=8;M=768
 for k,q,y in z['path']:
  C=[t for t in C if enc(k,q,t)==y];b-=1+(M>>len(q)&1);M|=1<<len(q)
 local=read(f"local/{z['sample']}.json");assert (b,M)==(5,992);assert C==local['C']
 v=calc(C,b,M,local['result']['plan']);assert v==tuple(local['result']['signed']) and v[0]==z['lower'];print('local',z['sample'],v,flush=True)
de=read('records/deep.json');C=read('basis/names-865.json');b=8;M=768
for k,q,y in de['path']:
 C=[t for t in C if enc(k,q,t)==y];b-=1+(M>>len(q)&1);M|=1<<len(q)
assert (b,M,len(C),sum(map(w,C)))==(6,960,47,50)
child=[[t for t in C if enc(139,'53461',t)==y] for y in (0,1)]
assert [len(T) for T in child]==[16,14]
for p in ['shared-fresh','shared-paid']:
 r=read(f'records/{p}.json');assert r['trees'][0][:2]==r['trees'][1][:2]
 v=[calc(T,5,992,P) for T,P in zip(child,r['trees'])];assert v==list(map(tuple,r['signed']))
 print(p,v,flush=True)
q='257463157';parts=collections.Counter(enc(139,q,t) for t in C);singleton=[t for t in C if parts[enc(139,q,t)]==1];assert (len(singleton),sum(map(w,singleton)))==(11,11)
P=read('policies/865.json');S=read('basis/names-865.json');b=8;M=768
for k,q,y in de['path']:
 k1,q1,b,M,cells,plans=split(S,b,M,P);assert (k1,q1)==(k,q.translate(perm))
 S=cells[y];P=plans[y]
assert set(S)=={t.translate(perm) for t in C}
assert calc(S,b,M,P)==(156,47,0,0)
print('47 true feasible',calc(S,b,M,P),'singleton witness',len(singleton),sum(map(w,singleton)),flush=True)
