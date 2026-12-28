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
parents=[1507,817,865,7329];I={n:read(f'predecessor/inputs/shell-{n}.json') for n in parents};R={n:read(f'predecessor/certificates/shell-{n}.json') for n in parents}
A=sum(I.values(),[]);B=read('predecessor/inputs/B2-four.json');tr={}
for i,z in enumerate(A+B):
 d=tr;b=10;M=0
 for mode,q,c,r in z['transcript']:
  a=(mode,q,c);assert d.setdefault('action',a)==a
  d=d.setdefault(tuple(r),{});b-=1+(M>>len(q)&1);M|=1<<len(q)
 assert not d and b==(7 if i<len(A) else 4)
 if 'M' in z:assert M==z['M']
 d['end']=i
seen=collections.defaultdict(set);N=mass=0
for L in range(10):
 for t0 in itertools.permutations('0123456789'.replace(str(L),''),L):
  t=''.join(t0);N+=1;mass+=w(t);d=tr
  while d:
   if 'end' in d:seen[d['end']].add(t);break
   d=d.get(obs(*d['action'],t))
assert (N,mass)==(986410,3628800)
for i,z in enumerate(A+B):assert seen[i]==set(z['C']) and len(seen[i])==len(z['C'])
print('literal world',N,mass,len(A),sum(len(z['C']) for z in A),sum(len(z['C']) for z in B))
used=set();gains={};oldsum=newsum=changed=names=mass=0;profiles=[0,0,0];gross=0;debt=0;np=0
for n in parents:
 patches=read(f'records/patches-{n}.json')
 if n==817:patches.append(read('records/physical133-graft.json'))
 lookup={(r['y'],tuple(map(tuple,r['prefix']))):r for r in patches};assert len(lookup)==len(patches);done=set();gains[n]=0
 for z,r in zip(I[n],R[n]):
  C=z['C'];P=r['plan'] or z['plan'];old=z['floor']+max(0,r['delta']);source=calc(C,7,z['M'],P)
  assert source[0]==(r['sv'][0] if r['plan'] else z['seedScore'])
  def graft(C,b,M,P,h):
   id=(z['y'],h)
   if id in lookup:
    t=lookup[id]; assert id not in done;done.add(id);assert (b,M,len(C),C[0],calc(C,b,M,P)[0])==(t['b'],t['M'],t['N'],t['sample'],t['prior'])
    assert not set(C)&used;used.update(C)
    v=calc(C,b,M,t['plan']);assert list(v)==t['signed'] and v[0]>t['prior']
    return t['plan']
   if P is None:return None
   k,q,b1,M1,cells,p=split(C,b,M,P);ch=[]
   for y,T in cells.items():
    u=graft(T,b1,M1,p.get(y),h+((k,q,y),))
    if u is not None:ch.append([T[0],u])
   return [k,q,ch]
  Q=graft(C,7,z['M'],P,());v=calc(C,7,z['M'],Q)
  if v[0]>old:
   oldsum+=old;newsum+=v[0];changed+=1;names+=len(C);mass+=sum(map(w,C));gains[n]+=v[0]-old;gross+=v[0]-source[0];debt+=old-source[0];profiles=[x+y for x,y in zip(profiles,v[1:])]
 assert len(done)==len(lookup);np+=len(done)
assert (oldsum,newsum,changed,names,mass,profiles,gross,debt,np)==(23744,23816,14,8010,8350,[7954,14,42],75,3,36)
assert gains=={1507:2,817:10,865:4,7329:56}
print('signed replay',oldsum,newsum,changed,names,mass,profiles,gross,debt,np,gains)
site=read('physical-133.json')['C'];p=read('records/133-witness.json')['plan'];assert calc(site,7,800,p)==(596,133,0,0)
k,q,b1,M1,cells,plans=split(site,7,800,p);assert (k,q)==(139,'0861543')
print('133 witness',calc(site,7,800,p),'replies',[calc(T,b1,M1,plans.get(y))[0] for y,T in cells.items()])
for j,z in enumerate(read('predecessor/certificates/paid.json')):
 C=site
 for k,q,y in z['prefix']:C=[t for t in C if enc(k,q,t)==y]
 P=read('records/forty-lower.json')['plan'] if j else read('predecessor/certificates/paid-lower.json')[0]['plan']
 v=calc(C,5,992,P);assert v==((92,40,0,0) if j else (68,25,0,0))
 if j:
  q=read('records/forty-eleven.json');T=[C[i] for i in q['A']];assert T==[t for t in C if enc(130,'0208',t)==11];assert calc(T,4,1008,q['plan'])==(22,11,0,0)
 print('five-credit witness',len(C),v)
