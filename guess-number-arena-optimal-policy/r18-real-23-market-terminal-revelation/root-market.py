import json,gzip,base64,glob,itertools,math,collections
from pathlib import Path
from fractions import Fraction
P=Path('../r17');D=json.loads((P/'results.json').read_text());A=json.loads(Path('../r10/author-index.json').read_text())
def part(k):
 o=[]
 for f,h,n in D['parts'][k]:
  b=(P/f).read_text()
  if f.endswith('.gz64'):b=''.join(gzip.decompress(base64.b64decode(l)).decode() for l in b.splitlines())
  o += list(map(json.loads,b.splitlines()))
 return o
S=dict(part('seed')+part('pivots')); Reg=dict(part('registry')); F=dict(part('front')); N={r[1]:r for r in part('native')}; Final=dict(part('final'))
loc={(j,k):(i,pi) for i,(_,sites) in Reg.items() for j,k,pi,*_ in sites}
C={}
for fn in glob.glob('consequences-*.gz64'):
 for l in open(fn):
  for t,k,v in json.loads(gzip.decompress(base64.b64decode(l))): C[t,str(k)]=v
def lcs(a,b):
 d=[0]*(len(b)+1)
 for x in a:
  pre=0
  for i,y in enumerate(b,1):
   old=d[i];d[i]=max(d[i],d[i-1],pre+(x==y));pre=old
 return d[-1]
def reply(op,q,k,t):
 if op=='Y':return sum(x in t for x in q)
 if op=='L':return lcs(q,t)
 if op=='R':return tuple(sum(q[i:i+n] in t for i in range(len(q)-n+1)) for n in range(2,len(q)+1))
 if op=='G':return (sum(x==y for x,y in zip(q[:k],t[:k])),sum(x==y for x,y in zip(q[k:],t[k:])))
 raise ValueError(op)
def score(names,q):
 cells=collections.defaultdict(list)
 for t in names: cells[reply(*q,t)].append(math.factorial(9-len(t)))
 return sum(max(0,2*max(w)-sum(w)) for w in cells.values())
def prim(rows,ambient=None):
 V=set() if ambient is None else set(ambient); B=set(); impossible=False
 for debt,credits in rows:
  cc=dict(credits);V.update(cc);s=sum(cc.values())-debt
  if s<0:impossible=True;continue
  for m in range(1, len(cc)+1):
   for z in itertools.combinations(cc,m):
    if sum(cc[i] for i in z)>s and all(sum(cc[i] for i in z if i!=j)<=s for j in z):B.add(frozenset(z))
 if impossible:return None
 b=[]
 for a in sorted(B,key=lambda x:(len(x),sorted(x))):
  if not any(z<=a for z in b):b.append(a)
 remain=set().union(*b) if b else set()
 n=0;ways=1;components=[]
 while remain:
  x={min(remain)}
  while True:
   new=x.union(*(z for z in b if z&x))
   if new==x:break
   x=new
  remain-=x;v=sorted(x);eq=[z for z in b if z<=x]
  hist=[0]*(len(v)+1)
  for j in range(len(v)+1):
   for p in itertools.combinations(v,j):
    if all(set(p)&z for z in eq):hist[j]+=1
  k=next(i for i,x in enumerate(hist) if x);n+=k;ways*=hist[k];components.append((tuple(v),hist))
 return n,str(ways),set(b),dict(components)
def checkcover(rows,r,ambient=None):
 p=prim(rows,ambient)
 if p is None:assert 'bad' in r;return
 assert p[:2]==(r['minimum'],r['count']), (p[:2],r['minimum'],r['count'])
 assert p[2]=={frozenset(x) for x,i in r['prime']}
 assert p[3]=={tuple(v):h for v,h,_ in r['components']}
 allvars=set().union(*(set(dict(c)) for _,c in rows)) if rows else set()
 if ambient is not None:assert allvars<=set(ambient)
 assert all(sum(v for i,v in c if i in r['pick'])>=d for d,c in rows)
# Explicitly replay every separately registered mode witness (including controls outside the market).
lc=rc=0
ix=json.loads(Path('index.json').read_text())
for f,_,_ in ix['L']:
 for ln in open(f):
  i,v,q,r=json.loads(ln);names=Reg[i][0].split(',')
  assert (score(names,['L',q,0]) if q else 0)==v
  lc+=1
for f,_,_ in ix['scout']:
 for ln in open(f):
  i,v,q=json.loads(ln)
  assert score(Reg[i][0].split(','),['R',q,0])==v
  rc+=1
assert lc==747 and rc==224
terms={int(k):v for (t,k),v in C.items() if t=='terminal'}
for i,(T,raw,U,v,u,best) in terms.items():
 names=Reg[i][0].split(',')
 assert T==max(S[i]['floor'],*v) and raw==max(v) and U==max(u)<=T
 assert all(a<=b for a,b in zip(v,u))
 assert all(a<=b for a,b in zip(u,S[i]['u'])) and all(a>=b for a,b in zip(v,S[i]['v']))
 for k,q in enumerate(best):
  if q is not None: assert score(names,q)==v[k],(i,q,score(names,q),v[k])
  else:assert v[k]==0
 # raw R exact after independent direct check below; L span roof suffices where old L cap > T
 d=max(len(a)-lcs(a,b) for a in names for b in names)
 assert min(S[i]['u'][1],sum(sorted((math.factorial(9-len(t)) for t in names),reverse=True)[:d+1]))<=T,(i,d,T)
oldunion=[];newop=[];newtrue=[];slots=set();nr=0
for j,z in D['after']['cert']:
 M=C['market',str(j)];rowN=0;rows=[];names=A['J'][j][0].split(',');gates={a[0]:a for a in F[j]['gates']}
 for g,K,c,cap,q in F[j]['roots']:
  upper=c;lower=c;actual=c; old={};phys={};fs=[]
  for k in K:
   _,I,l,u,*_=gates[k];site=loc.get((j,k));i,pi=site if site else (None,None)
   if i is None:lo,hi=l,u;val=l
   else:
    lo=max(l,*S[i]['v']);hi=min(u,max(l,*S[i]['u']))
    val=max(l,terms[i][0]) if i in terms else lo
    val=min(u,val)
   lower+=lo;upper+=hi;actual+=val
   if hi>lo and i is not None:old[i]=old.get(i,0)+hi-lo
   if hi>val and i is not None:phys[i]=phys.get(i,0)+hi-val
   fs.append((k,i,I,pi,lo,hi,val))
  roof=min(cap,upper,N[j][4])
  if roof<=z['target']:continue
  r=C['row',f'{j}:{rowN}']; rowN+=1;nr+=1
  assert (g,q,c,cap,roof,upper,actual)==(r['g'],r['q'],r['c'],r['cap'],r['roof'],r['raw'],r['value'])
  assert actual<=roof and all((i in terms) or lo==hi for k,i,I,pi,lo,hi,val in fs)
  assert all(val<=gates[k][3] and val>=lo for k,i,I,pi,lo,hi,val in fs)
  assert dict(r['op'])==old and dict(r['p'])==phys
  assert list(map(list,fs))==r['fib']
  groups=collections.defaultdict(list)
  for a,t in enumerate(names):groups[reply(*q,t)].append(a)
  G={tuple(g) for g in groups.values()};seen=set()
  for k,i,I,pi,lo,hi,val in fs:
   assert tuple(I) in G and tuple(I) not in seen;seen.add(tuple(I))
   if i is not None:
    renamed=sorted(''.join(pi[int(x)] for x in names[t]) for t in I)
    # pi can encode inverse convention; accept only a single consistent bijective physical equality
    inv=''.join(str(pi.index(str(x))) for x in range(10));other=sorted(''.join(inv[int(x)] for x in names[t]) for t in I)
    assert sorted(Reg[i][0].split(',')) in (renamed,other)
  rows.append((roof,upper,actual,list(old.items()),list(phys.items())))
 assert rowN==z['live'];target=z['target'];value=max(target,*(a[2] for a in rows));assert value==M['value'] and Final[j]['v']==target and max(Final[j]['paid'])<=target
 op=[(u-target,o) for roof,u,v,o,p in rows if roof>target];pold=[(u-target,p) for roof,u,v,o,p in rows if roof>target];opnew=[(u-value,o) for roof,u,v,o,p in rows if roof>value];pnew=[(u-value,p) for roof,u,v,o,p in rows if roof>value]
 sv={i for _,o in op for i,k in o};slots.update(sv)
 checkcover(op,M['optimistic']);checkcover(pold,M['physicalAtOld'],sv);checkcover(opnew,M['optimisticAtValue'],sv);checkcover(pnew,M['physicalAtValue'],sv)
 oldunion+=op;newop+=opnew;newtrue+=pnew
joint=C['joint','0'];checkcover(oldunion,joint['op']);checkcover(newop,joint['optimisticAtValue'],slots);checkcover(newtrue,joint['at'],slots)
assert nr==842 and len(terms)==733 and len(slots)==733
print('PASS',nr,len(terms),len(slots),joint['op']['minimum'],joint['optimisticAtValue']['minimum'],joint['at']['minimum'],'literal L/R scout',lc,rc)
