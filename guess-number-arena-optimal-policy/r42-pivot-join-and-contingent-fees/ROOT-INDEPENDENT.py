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
phys=next(x for x in read('inputs/physical.json') if x['n']==1507)
b=10;M=0;names=read('inputs/names-1507.json');n=mass=0;C=[]
for L in range(10):
 for a in itertools.permutations('0123456789'.replace(str(L),''),L):
  t=''.join(a);n+=1;mass+=wt(t)
  if all(obs(mode,q,c,t)==tuple(y)for mode,q,c,y in phys['prefix']):C.append(t)
assert (n,mass)==(986410,3628800) and sorted(C)==sorted(names)
for mode,q,c,y in phys['prefix']:b-=1+(M>>len(q)&1);M|=1<<len(q)
assert (b,M)==(8,768)
# Preserve ancestor list order for normalized partition labels.
C=names
P=read('inputs/installed-1507.json');assert calc(C,b,M,P)==(5713,1507,0,0)
for y in (11,21):
 b,M,g,p=split(C,b,M,P);C=g[y];P=p[y]
assert (len(C),b,M)==(68,6,864) and all(wt(t)==1 for t in C) and calc(C,b,M,P)==(221,68,0,0)
Path('root-focus.in').write_text(''.join(t+' 1\n' for t in C))
print('whole universe/physical 1507 and nested 68 route; installed signatures PASS',flush=True)
swap=str.maketrans('12','21')
def sw(t):return t.translate(swap)
assert {sw(t) for t in C}==set(C) and all(t!=sw(t)for t in C)
e=read('records/evidence.json');blob=b''.join(base64.b64decode(Path(x).read_bytes()) for x in e['chunks']);assert hashlib.sha256(blob).hexdigest()==e['gzip'];D=json.loads(gzip.decompress(blob));assert {k:hashlib.sha256(v.encode()).hexdigest()for k,v in D.items()}==e['files']
L=read('records/price-ledger.json');assert L['canonical']==[15465704,21318993] and L['installedDelta']==0 and L['fixed4']==[1200826,1260467]
for root in L['roots']:
 q=root['q'];g=groups(C,139,q);tot=[0,0,0]
 rows=[]
 for r in root['branches']:
  S=g[enc(139,q,r['t'])];assert len(S)==r['n']
  out=[]
  for row,fee in zip(D[q+'-'+r['t']+'.row'].splitlines(),(1,2)):
   rep,n,kind,v,tree=row.split(' ',4);Tree=json.loads(tree);assert rep==r['t'] and int(n)==len(S)
   if Tree is not None:assert 1+(992>>len(Tree[1])&1)==fee
   sv=calc(S,5,992,Tree);assert sv==(int(v),len(S),0,0)
   out.append(int(v))
  assert out==[r['fresh'],r['paid']]
  for k,x in enumerate(out+[max(out)]):tot[k]+=x
  rows.append((len(S),*out))
 assert tot==root['actual']
 print('signed independent fee policies',q,tot,rows,flush=True)
 if q=='8075643':table=rows;assert all({sw(t)for t in S}==set(S)for S in g.values())
 if q=='0156743':assert {sw(t)for t in C}==set(C)
 if q=='8075643':
  # Check explicit non-fixed fresh and paid alternatives on the indifferent cell.
  s=next(S for S in g.values()if len(S)==12)
  assert all(t!=sw(t)for t in s)
  def part(S,q,m):
   v=collections.defaultdict(set)
   for t in S:v[obs(*dec(m)[:1],q,dec(m)[1],t)].add(t)
   return frozenset(map(frozenset,v.values()))
  from collections import defaultdict
  short=defaultdict(set);fixed=defaultdict(dict)
  for width in range(1,5):
   for letters in itertools.product('0123456789',repeat=width):
    u=''.join(letters)
    for code in [137,138,139]+([128] if width==1 else list(range(129,128+width))):
     pp=part(s,u,code);short[width].add(pp)
     if u==sw(u):fixed[width].setdefault(pp,(u,code))
  def resolves(H,width):
   return any(all(len(H&i)<=1 for i in pp) for o in range(1,5)if o!=width for pp in short[o])
  good=[[(w,co)for pp,(w,co)in fixed[i].items()if all(resolves(H,i)for H in pp)]for i in range(1,5)]
  assert list(map(len,good))==[0,0,1,0] and all(resolves(H,3)for H in part(s,'463',139))
  # existence of one-step fresh then final singleton yielding 36 on 12 names.
  assert all(resolves(H,4)for H in part(s,'0157',139))
  print('literal independent fixed R463 and nonfixed R0157 fresh witnesses, only invariant width3 class',good,flush=True)
points=collections.defaultdict(lambda:-1)
opts=[]
for choice in itertools.product((0,1),repeat=len(table)):
 p=sum(n*x for (n,_,_),x in zip(table,choice));v=sum((f,a)[x]for (n,f,a),x in zip(table,choice));points[p]=max(points[p],v)
 if v==221:opts.append(choice)
assert sorted(points.items())==list(map(tuple,L['fixedHeadExactPaidMass']))
assert len(opts)==2
pairs=set()
for ch in opts:
 paid=sum(n*x for (n,_,_),x in zip(table,ch))
 # forced cells: invariant upper fresh 3n, paid 2n; tie 12 allows invariant fresh only.
 for tie_inv in (False,True):
  if any(tie_inv and n==12 and x for (n,_,_),x in zip(table,ch)):continue
  pairs.add((paid,68-12*tie_inv))
assert pairs=={(16,56),(16,68),(28,68)}
h=lambda p:-p*math.log2(p)-(1-p)*math.log2(1-p)
print('33 exact fees; optimal incidences',sorted(pairs),'I min',56/68*h(16/56),'deterministic',h(16/68),flush=True)
# Analyze independently frozen complete root gate rows and adjudications.
ranks={}
for w,count in zip((1,2,3,4,7),(0,0,64,191,6749)):
 rows=[x.split()for x in D[f'g21-{w}.out'].splitlines() if x.startswith('candidate ')]
 assert len(rows)==count
 for tag,ww,q,m,old in rows:
  assert int(ww)==w and int(old)>=220
  ranks[(w,int(q),int(m))]=int(old)
priced={}
for line in D['ref220.out'].splitlines():
 if line.startswith('look '):
  _,w,q,m,prior,z=line.split();key=tuple(map(int,(w,q,m)));assert ranks[key]==int(prior) and int(z)<=int(prior);assert key not in priced;priced[key]=int(z)
assert ranks.keys()==priced.keys()
survivors={key:z for key,z in priced.items() if z>=220}
assert len(survivors)==5
print('complete gate receipt bijection',len(priced),'five survivors',survivors,flush=True)
print('PASS independent route, all signed fee witnesses, exact incidence and gate receipt bijection')
