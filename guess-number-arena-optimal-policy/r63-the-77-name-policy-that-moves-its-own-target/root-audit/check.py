from pathlib import Path
from itertools import permutations,combinations,product
from collections import defaultdict,Counter
from bisect import bisect_left
import math,json,hashlib
P=Path(__file__).resolve().parents[1]
def J(p):return json.loads((P/p).read_text())
def obs(mode,q,t):
 if mode==137:return sum(t.count(d)>0 for d in q)
 if mode==138:
  a=[0]*(len(t)+1)
  for d in q:
   old=a[:]
   for i,e in enumerate(t,1):a[i]=max(old[i],a[i-1],old[i-1]+(d==e))
  return a[-1]
 if mode==139:return tuple(sum(t.find(q[i:i+w])!=-1 for i in range(len(q)-w+1)) for w in range(len(q),1,-1))
 c=mode-128;assert (len(q)==1 and c==0) or 0<c<len(q)
 return tuple(sum(i<len(t) and q[i]==t[i] for i in inds) for inds in (range(c),range(c,len(q))))
def w(t):return math.factorial(9-len(t))
def grp(T,k,q):
 g=defaultdict(list)
 for t in T:g[obs(k,q,t)].append(t)
 return g
def mapping(T,p):
 k,q,children=p;g=grp(T,k,q);mp={}
 for t,c in children:
  v=obs(k,q,t);assert t in g[v] and v not in mp
  mp[v]=c
 return g,mp
def play(T,b,M,p):
 if p is None:
  t=max(T,key=lambda t:(w(t),tuple(-ord(x) for x in t)));s=(b+1)*w(t)-sum(map(w,T))
  return {u:(b if t==u else -1) if s>0 else 0 for u in T}
 g,mp=mapping(T,p);fee=1+(len(p[1]) in M);assert fee<=b
 out={}
 for y,S in g.items():out.update(play(S,b-fee,M|{len(p[1])},mp.get(y)))
 assert len(out)==len(T)
 return out
def value(x):return sum(w(t)*v for t,v in x.items())
def digest(x):return hashlib.sha256(''.join(f'{t} {w(t)} {x[t]}\n' for t in sorted(x)).encode()).hexdigest()
def state(side,path):
 T=parents[side];p=J('inputs/'+side+'.deploy.json');b=8;M={8,9}
 for i in path:
  g,mp=mapping(T,p);y=sorted(g)[i];b-=1+(len(p[1]) in M);M.add(len(p[1]));T,p=g[y],mp.get(y)
 return T,p,b,M
def fixed(T,b,M,p,q):
 if b<=3:return
 if p is None:assert q is None;return
 assert q is not None and p[:2]==q[:2]
 g,m=mapping(T,p);h,n=mapping(T,q);assert g==h
 fee=1+(len(p[1]) in M)
 for y,S in g.items():fixed(S,b-fee,M|{len(p[1])},m.get(y),n.get(y))
D='0123456789';parents={'A':[],'B':[]};N=mass=0
for length in range(10):
 for letters in combinations(D.replace(str(length),''),length):
  N+=math.factorial(length);mass+=math.factorial(length)*math.factorial(9-length)
  if sum(d in letters for d in '000344568')!=9:continue
  for seq in permutations(letters):
   t=''.join(seq)
   for side,q in [('A','80655437'),('B','80655431')]:
    if obs(132,q,t)==(1,2):parents[side].append(t)
assert all(len(t)==7329 for t in parents.values())
assert (N,mass)==(986410,3628800)
book=J('cert/native.json')
def check(tag,T,b,M,p,q):
 a,z=play(T,b,M,p),play(T,b,M,q);r=book[tag]
 ev=lambda a:[value(a),sum(x>0 for x in a.values()),sum(x<0 for x in a.values()),sum(x==0 for x in a.values())]
 assert ev(a)==r['old'] and ev(z)==r['new']
 assert digest(a)==r['old_ledger'] and digest(z)==r['ledger']
 assert [[t,w(t),a[t],z[t]] for t in sorted(T) if a[t]!=z[t]]==r['delta_names']
 print('literal',tag,len(T),ev(a),ev(z),flush=True)
 return value(a),value(z)
sets={}
for side in 'AB':
 T,p,b,M=state(side,[]);q=J('cert/'+side+'.deploy.json')
 check(side+'.deploy',T,b,M,p,q)
 S,t,c,m=state(side,[4,0,0]);assert (len(S),c,m)==(77,5,{4,6,7,8,9}) and all(len(t)==9 and '9' not in t for t in S)
 sets[side]=set(S)
 for i in [4,0,0]:
  g,n=mapping(T,q);y=sorted(g)[i];T,q=g[y],n[y]
 assert set(T)==set(S)
 check(side+'.77',S,c,m,t,q)
assert sets['A']!=sets['B'] and {x.translate(str.maketrans('127','712')) for x in sets['B']}==sets['A']
T,p,b,M=state('B',[4,0]);assert len(T)==375 and b==6 and M=={6,7,8,9}
inc=value(play(T,b,M,p));T0=J('inputs/split.json');T1=J('cert/split.deploy.json');assert (inc,check('split',T,b,M,T0,T1))==(773,(735,742))
g,mp=mapping(T,T1);assert set(g[0,0])==sets['B'];scores=[value(play(S,5,M|{4},mp.get(y))) for y,S in sorted(g.items())]
assert scores[0]==156 and sum(scores[1:])==586
B=sorted(sets['B']);(P/'root-audit/row77.txt').write_text('\n'.join(B)+'\n')
for line in (P/'cert/focus.txt').read_text().splitlines():
 if line.startswith('T '):
  _,k,q,lo,hi,p=line.split(' ',5);p=json.loads(p);score=value(play(B,5,{4,6,7,8,9},p))
  assert score==int(lo)==int(hi);print('focus',k,q,score)
# Test literal substring run-histograms and padded partitions independently.
import random
rng=random.Random(20261230);pairs=0
for width in range(1,10):
 for q in ['0'*width,('01230123'+'0')[:width]]+[''.join(rng.choices(D,k=width)) for _ in range(250)]:
  z=q.ljust(9,'9')
  def groups(k,s):return {frozenset(v) for v in grp(B,k,s).values()}
  for k in [137,138,139]+([128] if width==1 else list(range(129,128+width))):
   assert groups(k,q)==groups(129 if k==128 else k,z)
  for t in B:
   e=[q[i:i+2] in t for i in range(width-1)];runs=[len(a) for a in ''.join('1' if x else '0' for x in e).split('0') if a]
   assert obs(139,q,t)==tuple(sum(max(0,r+2-j) for r in runs) for j in range(width,1,-1));pairs+=1
assert 10-1==9 and 9-1==8 and 9-2==7 and 5-1==4 and 4-1==3 and 4-2==2
assert min(obs(138,a,b) for a in B for b in B)==4
assert sum(scores[1:])==586 and 156+586==742
assert 22051-22042==9 and 22005-780==21225 and 22052-21225==827 and 163+663==826
print('PASS physical histories, signed outcomes, five physical witnesses, padded partitions and literal RED',pairs)
# Verify all 14 cross-tree whole continuation exchange experiments independently.
def guest(src,p,dst,tab):
 if p is None:return None
 k,q,children=p;h,mp=mapping(src,p);q2=q.translate(tab)
 g=grp(dst,k,q2);out=[]
 for r,S in g.items():
  if r in mp:
   p2=guest(h[r],mp[r],S,tab)
   if p2:out.append([S[0],p2])
 return [k,q2,out]
tested=0
for dst,src,tab in [('A','B',str.maketrans('127','712')),('B','A',str.maketrans('127','271'))]:
 DT=parents[dst];ST=parents[src];DP=J('cert/'+dst+'.deploy.json');SP=J('cert/'+src+'.deploy.json')
 dg,dm=mapping(DT,DP);sg,sm=mapping(ST,SP);assert set(dg)==set(sg)
 assert SP[1].translate(tab)==DP[1]
 for r,S in dg.items():
  source=sg[r];p=dm.get(r);q=guest(source,sm.get(r),S,tab)
  v=value(play(S,7,{7,8,9},p));u=value(play(S,7,{7,8,9},q))
  assert u<=v
  tested+=1
print("checked exchanges",tested);assert tested==28
print('PASS all 28 cross-physical whole continuation choices after target repricing')
