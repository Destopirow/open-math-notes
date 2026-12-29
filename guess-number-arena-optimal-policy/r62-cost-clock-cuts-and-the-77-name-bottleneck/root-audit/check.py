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
  # patience sorting over target positions; hidden names are injective
  loc={d:i for i,d in enumerate(t)}; a=[]
  for d in q:
   if d in loc:
    k=bisect_left(a,loc[d])
    if k==len(a):a.append(loc[d])
    else:a[k]=loc[d]
  return len(a)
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
D='0123456789';parents={'A':[],'B':[]}
for length in range(10):
 for letters in combinations(D.replace(str(length),''),length):
  if sum(d in letters for d in '000344568')!=9:continue
  for seq in permutations(letters):
   t=''.join(seq)
   for side,q in [('A','80655437'),('B','80655431')]:
    if obs(132,q,t)==(1,2):parents[side].append(t)
assert all(len(t)==7329 for t in parents.values())
book=J('cert/native.json')
def check(tag,T,b,M,p,q):
 a,z=play(T,b,M,p),play(T,b,M,q); r=book[tag]
 ev=lambda a:[value(a),sum(x>0 for x in a.values()),sum(x<0 for x in a.values()),sum(x==0 for x in a.values())]
 assert ev(a)==r['old'] and ev(z)==r['new'],(tag,ev(a),ev(z),r['old'],r['new'])
 assert digest(a)==r['old_ledger'] and digest(z)==r['ledger']
 assert [[t,w(t),a[t],z[t]] for t in sorted(T) if a[t]!=z[t]]==r['deltas']
 print('literal signed',tag,len(T),ev(a),ev(z),flush=True)
for side in 'AB':
 T,p,b,M=state(side,[]);check(side,T,b,M,p,J('cert/'+side+'.deploy.json'))
 for suf in ('401','404'):
  tag=side+'_'+suf;T,p,b,M=state(side,list(map(int,suf)))
  check(tag,T,b,M,p,J('cert/'+tag+'.closed.json'))
T,p,b,M=state('B',[4,0]);assert len(T)==375 and b==6 and M=={6,7,8,9}
sp=J('inputs/split.json');q=J('cert/split.deploy.json');check('split',T,b,M,sp,q)
g,m=mapping(T,sp);g2,m2=mapping(T,q);assert g==g2
sizes=[];bounds=[]
for i,y in enumerate(sorted(g)):
 S=g[y];old=m.get(y);new=m2.get(y);o=value(play(S,5,M|{4},old));u=value(play(S,5,M|{4},new));sizes.append((len(S),sum(map(w,S)),o,u))
 (P/"root-audit"/f"row{i}.txt").write_text("\n".join(sorted(S))+"\n")
 if i in (1,4):check('split'+str(i),S,5,M|{4},old,J('cert/split'+str(i)+'.closed.json'))
 if i>=5:
  parts=(P/'cert'/f'split{i}.compact').read_text().split(' ',5);q3=json.loads(parts[5]);assert value(play(S,5,M|{4},q3))==int(parts[2])==int(parts[3])
 # independently check GREEN column and Y/LCS arity.
 dims=[len({t[j:j+1] for t in S})>1 for j in range(9)]
 gmax=max((1+sum(dims[:c]))*(1+sum(dims[c:w])) for w in [4,5,6,7,8,9] for c in range(1,w))
 ymax=len({''.join(sorted(t)) for t in S});lmax=1+max(max(len(a),len(b))-obs(138,a,b) for a in S for b in S)
 if i in (1,2,3,4):
  r=J('cert/scope.json')['roles']['split'+str(i)];assert (gmax,ymax,lmax)==(r['green_arity_bound'],r['Y_colors'],r['LCS_colors'])
 print('literal row',i,y,sizes[-1],(gmax,ymax,lmax))
assert sizes==[(77,77,149,149),(140,151,183,188),(21,22,57,57),(24,24,62,62),(79,88,148,152),(12,12,39,39),(4,4,16,16),(13,16,50,50),(5,6,22,22)]
assert sum(x[3] for x in sizes)==735
scope=J('cert/scope.json')
u=sum(r['root'][1] for r in scope['roles'].values());assert u==663
assert 149+u==812 and 172+u==835 and 818-u==155 and 814-u==151
print('PASS independent literal trees, row arities, scope arithmetic')
