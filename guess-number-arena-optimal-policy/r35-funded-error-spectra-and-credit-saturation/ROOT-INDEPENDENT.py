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
parents=read('basis/basis/physical.json');B=read('basis/basis/B2.json');tr={};Z=[]
for x in parents: Z.append((x['prefix'],read(f"basis/basis/names-{x['n']}.json"),8))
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
from fractions import Fraction
import hashlib
for p in read('basis/pins.json')['files']:
 data=Path(p['local']).read_bytes()
 assert hashlib.sha256(data).hexdigest()==p['sha256']
 assert hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()==p['blob']
C=read('basis/basis/names-865.json')
pr=read('basis/policies/865.json');al=read('basis/controls/865-4765413.json')
def clean(C,b,M,P):
 if P is None:return len(C)==1 and b>=0
 k,q,b1,M1,g,lookup=split(C,b,M,P)
 return all(clean(T,b1,M1,lookup.get(y)) for y,T in g.items())
def groups(C,k,q):
 g=collections.defaultdict(list)
 for t in C:g[enc(k,q,t)].append(t)
 return g
def path(C,b,M,p,steps):
 for k,q,y in steps:
  assert p[:2]==[k,q]
  _,_,b,M,g,lookup=split(C,b,M,p)
  C,p=g[y],lookup.get(y)
 return C,b,M,p
prior_cases={tuple(sorted(x['C'])) for x in read('basis/records/cases.json')}
sites=collections.defaultdict(list)
def visit(C,b,M,p,steps,chart):
 if len(steps)==2:
  if b==6 and M==960 and 7<=len(C)<=46 and len(C)!=31 and max(map(w,C))<=2 and tuple(sorted(C)) not in prior_cases:
   sites[tuple(sorted(C))].append((chart,steps,calc(C,b,M,p)[0]))
  return
 if p is None:return
 k,q,b1,M1,g,lookup=split(C,b,M,p)
 for y,T in g.items():visit(T,b1,M1,lookup.get(y),steps+[[k,q,y]],chart)
led=read('records/ancestors.json');grafts=[]
for chart,old,expected in [('installed',pr,(3685,3690)),('alternative',al,(3668,3670))]:
 new=read('plans/'+chart+'.json')
 A=calc(C,8,768,old);B_=calc(C,8,768,new)
 assert (A[0],B_[0])==expected and B_[1:]==(865,0,0)
 visit(C,8,768,old,[],chart)
 k,q,b,M,g,po=split(C,8,768,old)
 k2,q2,b2,M2,g2,pn=split(C,8,768,new)
 assert (k,q,b,M,g)==(k2,q2,b2,M2,g2)
 for t in led[chart]:
  y=t['y'];T=g[y];a=calc(T,b,M,po.get(y));v=calc(T,b,M,pn.get(y))
  assert [t['n'],t['m'],t['old'],t['now'],t['delta']]==[len(T),sum(map(w,T)),list(a),list(v),v[0]-a[0]]
 assert set(g)=={t['y'] for t in led[chart]}
 print(chart,A,B_,flush=True)
assert len(sites)==43 and sum(len(v)==2 for v in sites.values())==15
assert collections.Counter(t[0] for v in sites.values() for t in v)=={'installed':32,'alternative':26}
def parse(s):a,p=s.split(' ',9)[:9],s.split(' ',9)[9];return list(map(int,a)),json.loads(p)
for i,(T,h) in enumerate(sorted(sites.items(),key=lambda x:(len(x[0]),x[0]))):
 mark,s=Path('records/sites.tsv').read_text().splitlines()[i].split(' ',1)
 assert mark==f's{i:02d}'
 a,p=parse(s);old=max(x[2] for x in h)
 assert a[3]==old+1 and a[4]==calc(T,6,960,p)[0] and max(a[4],old)==a[5]
 for chart,steps,val in h:
  t,b,M,p=path(C,8,768,read('plans/'+chart+'.json'),steps)
  sc=calc(t,b,M,p)[0]
  assert set(t)==set(T) and sc==a[5]
  if sc>val:grafts.append([chart,mark,len(T),sum(map(w,T)),steps,val,sc])
assert sorted(grafts)==sorted(read('records/grafts.json'))
print('43 sites; 32/26 occurrences; 15 overlap; grafts',grafts,flush=True)
for id,expected in [(39,(125,124,142,64)),(41,(161,154,191,91))]:
 tab=[s.split() for s in Path(f'inputs/{id}.txt').read_text().splitlines()]
 T,b,M,p=path(C,8,768,al,[[131,'4765413',11],[130,'300574',1 if id==39 else 2]])
 assert b==6 and M==960 and len(T)==id and T==[t for t,_,_ in tab]
 color={t:int(enc(131,'4365413',t)==21) for t in T}
 assert all(w(t)==int(v) and color[t]==int(c) for t,v,c in tab)
 mass=sum(map(w,T));assert mass==(39 if id==39 else 50)
 def error(p):
  r=0
  for U in groups(T,*p[:2]).values():
   z=[sum(w(t) for t in U if color[t]==c) for c in (0,1)]
   r+=min(z)
  return r
 fresh=[parse(s) for s in Path(f'records/fresh-{id}.tsv').read_text().splitlines()]
 for e,(a,p) in enumerate(fresh):
  assert a[:3]==[6,e,0] and calc(T,6,960,p)[0]==a[4]==a[5] and error(p)==e and not (960>>len(p[1])&1)
 values=[]
 for s in Path(f'records/funded-{id}.tsv').read_text().splitlines():
  if not s.startswith('PRICE '):continue
  s=s.split(' ',9);e,f,v=map(int,s[1:4]);p=json.loads(s[9]);assert e==len(values) and f==fresh[e][0][5] and v>=f
  if v>f:assert p and (960>>len(p[1])&1)
  p=p or fresh[e][1]
  if id==41 and e==24:
   _,p=parse(Path('records/seventh-41.tsv').read_text());assert calc(T,7,960,p)[0]==202
  assert error(p)==e
  assert calc(T,6,960,p)==(v,id,0,0)
  assert calc(T,9,960,p)==(v+3*mass,id,0,0)
  values.append(v)
 assert len(values)==(9 if id==39 else 25)
 blocks=[[],[]]
 for s in Path(f'records/direct-{id}.tsv').read_text().splitlines():
  a,p=parse(s);c,b,e,goal,v,u=a[:6]
  S=[t for t in T if c==2 or color[t]==c]
  assert v==u and calc(S,b,960,p)[0]==v
  if c==2:
   assert v==(values[0] if e==0 else max(values))
  else: blocks[c].append(v)
 assert all(len(x)==2 for x in blocks)
 assert (max(values),values[0],sum(x[1] for x in blocks),sum(x[0] for x in blocks))==expected
 print('blocks',id,blocks,flush=True)
 horizon={}
 for s in Path(f'records/horizons-{id}.tsv').read_text().splitlines():
  a,p=parse(s);b,e,_,goal,v,u=a[:6]
  assert v==u and calc(T,b,960,p)[0]==v
  if e==0 and p:assert error(p)==0
  if e==-1 and p:assert error(p)>0
  horizon[b,e]=(v,p)
 expected_h={39:{2:(4,1),3:(18,17),4:(47,46),5:(86,85)},41:{2:(4,4),3:(26,22),4:(62,55),5:(111,104)}}[id]
 for b,(v,u) in expected_h.items():assert (horizon[b,-2][0],horizon[b,0][0])==(v,u)
 for e in (-2,0):
  v,p=horizon[5,e]
  assert clean(T,5,960,p)
  if id==39:
   assert clean(T,4,960,p) and calc(T,4,960,p)[0]==horizon[4,e][0]
  else:assert v+mass==expected[0 if e==-2 else 1]
 print('finite horizons and clean threshold',id,expected_h,flush=True)
 # exact upper-envelope ties over all pairwise crossings
 knots={Fraction(0)}
 for i,v in enumerate(values):
  for j,k in enumerate(values):
   if j>i and k>=v:knots.add(Fraction(k-v,j-i))
 def winners(l):
  z=[v-l*e for e,v in enumerate(values)];return [i for i,v in enumerate(z) if v==max(z)]
 changes=[]
 for i,x in enumerate(sorted(knots)):
  xx=sorted(knots)
  a=winners(x);after=winners((x+xx[i+1])/2 if i+1<len(xx) else x+1)
  if x==0 or a!=after:changes.append({'lambda':f'{x.numerator}/{x.denominator}','at':a,'after':after})
 ref=next(x for x in read('records/shadow-prices.json') if x['id']==id)
 assert changes==ref['changes']
 print(id,'mass',mass,'funded',values,'changes',changes,flush=True)
