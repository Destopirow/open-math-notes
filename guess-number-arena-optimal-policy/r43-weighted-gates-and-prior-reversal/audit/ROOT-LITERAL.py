from pathlib import Path
import json,itertools,collections,math,base64,gzip,hashlib
def read(p):return json.loads(Path(p).read_text())
def wt(t):return math.factorial(9-len(t))
def obs(m,q,c,t):
 if m=='Y':return (sum(d in t for d in q),)
 if m=='G':
  x=[int(i<len(t) and t[i]==d) for i,d in enumerate(q)]
  return (sum(x),) if len(q)==1 else (sum(x[:c]),sum(x[c:]))
 if m=='R':return tuple(sum(q[i:i+l] in t for i in range(len(q)-l+1)) for l in range(len(q),1,-1))
 assert m=='L'
 row=[0]*(len(t)+1)
 for d in q:
  nxt=[0]
  for j,e in enumerate(t):nxt.append(max(nxt[-1],row[j+1],row[j]+(d==e)))
  row=nxt
 return (row[-1],)
def dec(k):return {137:('Y',0),138:('L',0),139:('R',0)}.get(k,('G',k-128))
def enc(k,q,t):return int(''.join(map(str,obs(*dec(k)[:1],q,dec(k)[1],t))) or '0')
def groups(C,k,q):
 g=collections.defaultdict(list)
 for t in C:g[enc(k,q,t)].append(t)
 return g
def split(C,b,M,P):
 k,q,cs=P;m,c=dec(k);assert q.isdigit() and 1<=len(q)<=9 and (m!='G' or (c==0 if len(q)==1 else 1<=c<len(q)))
 z=b-1-(M>>len(q)&1);assert z>=0
 g=groups(C,k,q);p={}
 for rep,ch in cs:
  assert rep in C;key=enc(k,q,rep);assert key not in p;p[key]=ch
 return z,M|1<<len(q),g,p
def calc(C,b,M,P):
 if P is None:
  v=(b+1)*max(map(wt,C))-sum(map(wt,C))
  return (v,1,len(C)-1,0) if v>0 else (0,0,0,len(C))
 z,M1,g,p=split(C,b,M,P)
 return tuple(map(sum,zip(*(calc(G,z,M1,p.get(y)) for y,G in g.items()))))
from fractions import Fraction as Q
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent/'packet')
phys=next(x for x in read('inputs/physical.json') if x['n']==1507)
names=read('inputs/names-1507.json');C=[];N=W=0
for l in range(10):
 for a in itertools.permutations('0123456789'.replace(str(l),''),l):
  t=''.join(a);N+=1;W+=wt(t)
  if all(obs(m,q,c,t)==tuple(y) for m,q,c,y in phys['prefix']):C.append(t)
assert (N,W)==(986410,3628800) and set(C)==set(names)
b=10;M=0
for m,q,c,y in phys['prefix']: b-=1+(M>>len(q)&1); M|=1<<len(q)
assert (b,M)==(8,768)
old=read('inputs/installed-1507.json');new=read('plans/installed-1507.json')
assert calc(names,b,M,old)==(5713,1507,0,0) and calc(names,b,M,new)==(5715,1507,0,0)
def changed(P1,P2,path=()):
 if P1==P2:return []
 if path in [(11,11),(11,20)]:return [path]
 assert P1[:2]==P2[:2] and [t for t,_ in P1[2]]==[t for t,_ in P2[2]]
 return [r for (t,u),(_,v) in zip(P1[2],P2[2]) for r in changed(u,v,path+(enc(P1[0],P1[1],t),))]
assert set(changed(old,new))=={(11,11),(11,20)}
e=read('records/evidence.json');z=b''.join(base64.b64decode(Path(f).read_bytes()) for f in e['chunks'])
assert hashlib.sha256(z).hexdigest()==e['gzip']
D=json.loads(gzip.decompress(z));assert {f:hashlib.sha256(v.encode()).hexdigest()for f,v in D.items()}==e['files']
ledger=read('records/ledger.json')
assert ledger['before']==[5713,1507,0,0] and ledger['after']==[5715,1507,0,0]
assert ledger['others']==read('inputs/r42-price-ledger.json')['priorSigned'][1:]
assert ledger['candidate']==[15465706,21318993] and ledger['fixed4']==[1200826,1260467]
def target_route(y,P):
 C=names;b=8;M=768
 for r in (11,y):
  b,M,g,p=split(C,b,M,P);C=g[r];P=p[r]
 return C,b,M,P
def fee_policies(head):
 for ext in ['full','exact','sol']:
  q=D.get(head+'.'+ext)
  if q is not None:return [(int(f),int(l),int(u),json.loads(t)) for _,f,l,u,t in (row.split(' ',4)for row in q.splitlines())]
 raise KeyError(head)
def mass(C):return sum(map(wt,C))
priorcell=None
for idx,expected in [(11,(134,140,356,358)),(20,(105,114,305,305))]:
 C,b,M,P=target_route(idx,old);C2,b2,M2,P2=target_route(idx,new)
 assert (len(C),mass(C),calc(C,b,M,P)[0],calc(C,b,M,P2)[0])==expected
 assert (C,b,M)==(C2,b2,M2);assert b==6 and M==864
 assert {t.translate(str.maketrans('12','21')) for t in C}==set(C)
 st=ledger['stages'][str(idx)];z,M,g,p=split(C,b,M,P2)
 assert (z,M)==(5,992) and st['q']==P2[1] and st['k']==P2[0]
 assert set(g)=={r['reply'] for r in st['groups']}
 rows=[]
 for r in st['groups']:
  S=g[r['reply']];assert (len(S),mass(S))==(r['n'],r['mass'])
  head=f"h{idx}-{r['head']}"
  assert r['head'] in S
  a=[]
  for f,l,u,T in fee_policies(head):
   if T is None:
    assert head=='h11-3065184' and f==2;T=[137,'22222',[]]
   assert 1+(M>>len(T[1])&1)==f and u==l
   assert calc(S,z,M,T)==(l,len(S),0,0)
   a.append(l)
  assert a==[r['fresh'],r['paid']]
  rows.append((mass(S),*a))
  if idx==20 and len(S)==18:priorcell=S
 V=[sum(r[i] for r in rows) for i in (1,2)]+[sum(max(r[1:])for r in rows)]
 assert V==st['sums']
 frontier={}
 for choice in itertools.product([0,1],repeat=len(rows)):
  p=sum(n*v for (n,_,_),v in zip(rows,choice));k=sum((f,a)[v]for (n,f,a),v in zip(rows,choice))
  frontier[p]=max(k,frontier.get(p,-1))
 assert sorted(frontier.items())==[tuple(r) for r in st['fixedFeeFrontier']]
 print(idx,'physical names mass',len(C),mass(C),'old/new',expected[2:],'fee sums',V,'all paid masses',len(frontier),'maximizers',[i for i,v in frontier.items()if v==V[2]],flush=True)
 Path('../root-'+str(idx)+'.in').write_text(''.join(t+' '+str(wt(t))+'\n'for t in C))
assert len(priorcell)==18
S=priorcell;assert S[1]=='806142753' and S[6]=='806241753'
# Freeze decisions at terminal leaves, including the decision not to guess. Use real prior on which the policy was generated.
def payoff(C,b,M,P,w):
 if P is None:
  best=min(C,key=lambda t:(-w[t],t))
  return {t:(b if t==best else -1) if (b+1)*w[best]>sum(w[x]for x in C)else 0 for t in C}
 z,M,g,p=split(C,b,M,P)
 return {t:v for y,G in g.items()for t,v in payoff(G,z,M,p.get(y),w).items()}
pbank=[{},{}];vals={}
def signedplanes(tag,rows,extra,base=1):
 weights={t:base+(i+1 in extra)for i,t in enumerate(S)}
 v=[]
 for f,l,u,T in rows:
  assert T is not None and 1+(992>>len(T[1])&1)==f and l==u
  co=payoff(S,5,992,T,weights);assert sum(co[t]*weights[t]for t in S)==l
  pbank[f-1][tag]=[co[t]for t in S];v.append(l)
 vals[tag]=v
signedplanes('base',fee_policies('h20-806142735'),[])
for i in range(1,19):
 for label,base in [(str(i),1),('half'+str(i),2)]:
  rows=[(int(f),int(l),int(u),json.loads(t))for _,f,l,u,t in (row.split(' ',4)for row in D['tilt/'+label+'.sol'].splitlines())]
  signedplanes(label,rows,[i],base)
for label,base in [('both',1),('seam',2)]:
 rows=[(int(f),int(l),int(u),json.loads(t))for _,f,l,u,t in (row.split(' ',4)for row in D['tilt/'+label+'.sol'].splitlines())]
 signedplanes(label,rows,[2,7],base)
assert [vals[k]for k in ['base','2','7','both','seam']]==[[44,45],[48,47],[48,47],[50,50],[94,94]]
for j,wanted in enumerate([[(44,4,2),(44,2,4)],[(45,2,2),(44,3,3)]]):
 assert set(wanted)<={(sum(v),v[1],v[6])for v in pbank[j].values()}
prior=read('records/prior.json')
for i,r in enumerate(prior['rays']):
 for fee,pieces in enumerate(r['halves']):
  target=[vals['base'][fee],Q(vals['half'+str(i+1)][fee],2),vals[str(i+1)][fee]]
  for j,(a,b,tag) in enumerate(pieces):
   v=pbank[fee][tag];assert (sum(v),v[i])==(a,b)
   for k in (j,j+1):assert a+Q(k,2)*b==target[k]
for face in prior['bonusSimplexes']:
 for j,key in enumerate(['fresh','paid']):
  v=pbank[j][face['witness'][j]];assert sum(v)==44+j
  assert [v[i-1]for i in face['support']]==face[key]
  assert all(sum(v)+v[i-1]==vals[str(i)][j]for i in face['support'])
print('Independent signed affine witnesses: 39 priors, four planes; 18 rays; four multi-weight simplexes; convex chord proof',flush=True)
print('PASS literal universe, unchanged tree outside two routes, old/new signs, 36 fee policies, exact mass frontiers, prior witnesses')
