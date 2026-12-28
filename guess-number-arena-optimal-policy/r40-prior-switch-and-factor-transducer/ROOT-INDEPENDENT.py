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

from fractions import Fraction as Q
D={}
def walk(n,path,C,b,M,p):
 if len(C)>=2 and b>=6:D[n,path]=C,b,M,p
 if p is not None and b>6:
  b1,M1,g,cs=split(C,b,M,p)
  for y,T in g.items():walk(n,path+(y,),T,b1,M1,cs.get(y))
L=read('records/ledger.json');R=read('up/r39-ledger.json')
old=[];new=[]
for i,n in enumerate([1507,817,865,7329]):
 C=Z[i][1];p=read('up/'+('r37-7329' if n==7329 else f'installed-{n}')+'.json');walk(n,(),C,8,768,p);old.append(calc(C,8,768,p))
 q=read(f'plans/installed-{n}.json')if n in [1507,817]else p;new.append(calc(C,8,768,q))
assert old==list(map(tuple,L['basis']))==list(map(tuple,R['final']))
assert new==list(map(tuple,L['final']))==[(5702,1507,0,0),(3725,817,0,0),(3691,865,0,0),(21908,7301,7,21)]
P=Path('records');I=read(P/'evidence.json');z=b''.join(base64.b64decode((P/x).read_bytes())for x in I['pieces']);assert hashlib.sha256(z).hexdigest()==I['compressed'];E=json.loads(gzip.decompress(z));assert len(E)==78 and {k:hashlib.sha256(v.encode()).hexdigest()for k,v in E.items()}==I['hashes']
S={k:v for k,v in D.items() if k[0] in [817,1507] and v[1:3]==(6,864)}
assert len(S)==54
def decode(a,w):return (137+a%10 if a%10<3 else 128 if w==1 else 126+a%10),str(a//10).zfill(w)
def subset(C,m):return [t for i,t in enumerate(C)if m>>i&1]
def groups(C,k,q):
 g=collections.defaultdict(list)
 for t in C:g[enc(k,q,t)].append(t)
 return list(g.values())
def checkscan(C,b,M,file):
 lines=E[file].splitlines();pts={};wits=[]
 for line in lines:
  if line.startswith('price '):
   _,w0,a,u,lo,hi,m=line.split();w0,a,u,lo,hi,m=map(int,[w0,a,u,lo,hi,m]);assert lo<=hi<=u;pts[w0,a]=lo,hi,m
  elif line.startswith('witness '):
   _,w0,a,s=line.split(' ',3);w0,a=int(w0),int(a);p=json.loads(s);assert tuple(p[:2])==decode(a,w0);v=calc(C,b,M,p)[0];assert pts[w0,a][0]==v;wits.append((v,p))
 return pts,wits
gains=[];count=0;stat=collections.Counter()
for n,path,N,W,v,lo,hi,mode,first in L['front']:
 C,b,M,p=S[n,tuple(path)];assert (len(C),sum(map(w,C)),calc(C,b,M,p)[0])==(N,W,v)
 assert v<=lo<=hi;stat[n,mode,lo==hi]+=1
 if mode=='budget cap':assert v==max(0,(b+1)*max(map(w,C))-W,(b-1)*W)
 if first:
  tag='_'.join(map(str,path));pts,ws=checkscan(C,b,M,f'm{n}-{tag}.out');best=max([v]+[x[0]for x in ws])
  if mode=='paid automaton':
   _,ws=checkscan(C,b,M,f'z{tag}.out');best=max([best]+[x[0]for x in ws])
   for line in E[f'p{tag}.out'].splitlines():
    if not line.startswith('paid '):continue
    a,B,F,floor,l,h,rank,lcs,pool,seen,post,pp=line[5:].split(' ',11);a,B,F,l,h=map(int,[a,B,F,l,h]);q=json.loads(pp);assert l<=h;cc=subset(C,a)
    if q is not None:
     assert not(F>>len(q[1])&1) and calc(cc,B,1022^F,q)[0]==l;count+=1
     if a==(1<<N)-1 and B==6 and F==158:best=max(best,l)
  assert best==lo
 if lo>v:gains.append([n,path,N,W,v,lo])
assert gains==L['grafts'] and len(gains)==12 and count==459
assert sum(r[-1]-r[-2]for r in gains)==25
for n,path,*_ in gains:assert all(n!=m or path==q or not(path==q[:len(path)]or q==path[:len(q)])for m,q,*_ in gains)
assert sum(new[i][0]-old[i][0]for i in range(4))==25
assert L['global']==[R['global'][0]+25,R['global'][1]] and L['fixed4']==R['fixed4']
print('54 true M864 sites, 12 disjoint gains, 459 paid witnesses:',stat,flush=True)
for a in L['seven']:
 C,b,M,p=D[817,(a['y'],)];assert (len(C),sum(map(w,C)),b,M)==(a['N'],a['W'],7,800)
 assert calc(C,b,M,p)[0]==a['wide7']==a['all'] and 5*sum(map(w,C))==a['paidCap']<a['all']
 f=('a'if a['y']==10 else 's')+str(a['y'])+'.out';pts,ws=checkscan(C,b,M,f);assert max(x[0]for x in ws)==a['otherFresh']
 for j,x in enumerate(a['non7Winners']):
  k,q=decode(x['z'],x['w']);k7,q7=decode(a['wide7code'],7)
  assert (sorted(map(sorted,groups(C,k,q)))==sorted(map(sorted,groups(C,k7,q7))))==a['matchesWidth7'][j]
 print('seven',a['y'],a['otherFresh'],a['wide7'],a['all'],flush=True)
# Enumerate physical menu support independently by unordered partitions, not the author's subset recurrence.
from functools import lru_cache
@lru_cache(None)
def partitions(S):
 if not S:return ((),)
 a=S&-S;r=S^a;x=r;out=[]
 while True:
  out.extend((a|x,)+P for P in partitions(r^x))
  if x==0:break
  x=(x-1)&r
 return tuple(out)
for rec,tilt in zip(L['menus'],read('records/tilt.json')):
 n=rec['n'];y=11 if n==48 else 21;k,q=(129,'1016')if n==48 else (131,'1082')
 C,b,M,p=D[817,(1,y)];B=groups(C,k,q);m=len(B);star=1<<(m-1);full=2*star-1
 vs={};H={};possible={}
 for line in E[f'd{y}.out'].splitlines():
  if line.startswith('witness '):
   _,a,ps=line.split(' ',2);a=int(a);ps=json.loads(ps);assert len(ps)==m
   for p in ps:
    if p:assert tuple(p[:2])==decode(a,6)
   vs[a]=[calc(c,5,944,p)[0]for c,p in zip(B,ps)]
 for line in E[f'd{y}.out'].splitlines():
  if line.startswith('threshold '):
   _,S,t,l,h,a,z=line.split();S,t,l,h,a,z=map(int,[S,t,l,h,a,z]);v=vs[a]
   assert l==h==sum(v[j]for j in range(m-1)if S>>j&1) and v[-1]>=t;H[S,t]=l
  if line.startswith('possible '):
   _,a,mult,*vals=line.split();a=int(a);v=[int(x.split(':')[0])for x in vals];assert v==vs[a];possible[a]=v
 assert len(H)==rec['thresholdRows'] and len(vs)==rec['witnesses']
 def support(P):
  base=sum(H[x,0]for x in P if not x&star)
  if not any(x&star for x in P):yield 0,base
  else:
   s=next(x^star for x in P if x&star)
   for (S,t),v in H.items():
    if S==s:yield t,v+base
 def add(d,t,v):d[t]=max(d.get(t,-10**9),v)
 U={};F={}
 for k in range(1,m+1):
  d={}
  for P in partitions(full):
   if len(P)<=k:
    for t,v in support(P):add(d,t,v)
  U[k]=d
  for a,vec in possible.items():
   e={}
   for s in range(full+1):
    v=sum(vec[j]for j in range(m-1)if s>>j&1)
    for P in partitions(full^s):
     if len(P)<k:
      for t,u in support(P):add(e,t+(vec[-1]if s&star else 0),u+v)
   F[k,a]=e
 def val(d,x):return max(t*x+b for t,b in d.items())
 # Compare every exact intersection within each envelope to the reported piecewise-affine hull; include endpoints.
 def points(d):
  r={Q(1,4),Q(4)}
  for t,v in d.items():
   for s,u in d.items():
    if s!=t:
     q=Q(v-u,s-t)
     if Q(1,4)<=q<=4:r.add(q)
  return r
 def chk(d,lines):
  ld={x[2]:x[3]for x in lines};p=sorted(points(d)|points(ld))
  for x in p+[(a+b)/2 for a,b in zip(p,p[1:])]:assert val(d,x)==val(ld,x)
 for k,d in U.items():chk(d,tilt['unrestricted'][str(k)])
 for (k,a),d in F.items():chk(d,tilt['forced'][str(a)][str(k)])
 for lo,hi,li,ri,v in tilt['optimal-singleton-extension']:
  q=Q(lo);r=Q(hi);test=[(q+r)/2]+([q]if li else [])+([r]if ri else [])
  for x in test:
   ss=[a for a in possible if val(F[1,a],x)==val(U[1],x)]
   assert [sorted(a for a in ss if val(F[k,a],x)==val(U[k],x))for k in U]==v
 print('prior',n,'thresholds',len(H),'word witnesses',len(vs),'exact rational support and forced hull validated',flush=True)
print('PASS independent literal and affine prior envelope')
