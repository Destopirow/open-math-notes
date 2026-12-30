import collections as C,itertools as I,json,math,hashlib
from pathlib import Path
D=Path(__file__).resolve().parents[1]
# literal independent interpreter from root R65, different RED order and LCS update

def reply(k,q,t):
 if k<137:
  cut=k-128
  e=[int(a==b) for a,b in zip(q,t)]
  return (sum(e[:cut]),sum(e[cut:]))
 if k==137:return sum(t.count(a)>0 for a in q)
 if k==139:return tuple(sum(q[i:i+n] in t for i in range(len(q)-n+1)) for n in range(2,len(q)+1))
 v=[0]*(len(t)+1)
 for a in q:
  old=0
  for j,b in enumerate(t,1):
   z=v[j];v[j]=old+1 if a==b else max(v[j],v[j-1]);old=z
 return v[-1]
def part(X,k,q):
 d=C.defaultdict(list)
 for t in X:d[reply(k,q,t)].append(t)
 return d
def wt(t):return math.factorial(9-len(t))
def act(X,b,used,node,trace=None):
 if not node:
  t0=min(X,key=lambda t:(-wt(t),t))
  return {t:(b if t==t0 else -1) if (b+1)*wt(t0)>sum(map(wt,X)) else 0 for t in X}
 k,q,children=node
 assert q and len(q)<=9
 n=b-1-(len(q) in used);assert n>=0
 G=part(X,k,q);P={}
 for r,c in children:
  assert r in X
  key=reply(k,q,r);assert key not in P;P[key]=c
 if trace is not None:trace.append((b,k,q,len(X),len(G)))
 out={}
 for o,S in G.items():out.update(act(S,n,used|{len(q)},P.get(o),trace))
 return out
def total(x):return sum(wt(t)*v for t,v in x.items())
def sub(X,p,y):
 k,q,cs=p;g=part(X,k,q);s=g[y];return s,next(c for t,c in cs if reply(k,q,t)==y)

X=[]
n=mass=Y=0
for length in range(10):
 for tup in I.permutations('0123456789'.replace(str(length),''),length):
  t=''.join(tup);n+=1;mass+=wt(t)
  if reply(137,'000344568',t)==9:
   Y+=1
   if reply(132,'80655437',t)==(1,2):X.append(t)
assert (n,mass,Y,len(X))==(986410,3628800,378000,7329)
io=lambda p:json.loads((D/p).read_text())
A=io('inputs/A.r64.json');W=io('inputs/A.w6.json');N=io('cert/A.new.json')
T,inc=sub(X,A,(3,1));assert sorted(T)==(D/'inputs/names.txt').read_text().split()
_,w=sub(X,W,(3,1));_,new=sub(X,N,(3,1))
boards=part(T,131,'841457');assert len(boards)==13
p0=act(T,7,{7,8,9},inc);p1=act(T,7,{7,8,9},w);p2=act(T,7,{7,8,9},new)
g0=act(X,8,{8,9},A);g1=act(X,8,{8,9},W);g2=act(X,8,{8,9},N)
assert [total(v) for v in [p0,p1,p2,g0,g1,g2]]==[1077,1071,1073,22051,22045,22047]
assert all(g1[t]==g2[t]==g0[t] for t in X if t not in T)
assert all(p1[t]==p2[t] for key,S in boards.items() if key not in [(0,1),(1,1)] for t in S)
assert [sum(wt(t)*p2[t] for t in boards[k]) for k in [(0,1),(1,1)]]==[171,212]
assert sum(wt(t)*p2[t] for k,S in boards.items() if k not in [(0,1),(1,1)] for t in S)==690
assert [sum(v>0 for v in g2.values()),sum(v<0 for v in g2.values()),sum(v==0 for v in g2.values())]==[7319,3,7]
assert all(reply(130,'4047',t)==reply(130,'40470',t) for t in boards[1,1])
for file,key,k,q,target in [('z0',(0,1),139,'58340',171),('z1',(1,1),130,'4047',212),('q34',(0,1),139,'5834',154),('r70',(1,1),130,'40470',198)]:
 G=part(boards[key],k,q);done=set();scores=[]
 for row in (D/'cert'/file).read_text().splitlines():
  _,_,_,rep,_,n,_,m,_,low,up,_,oracle,policy=row.split(' ',13)
  key2=reply(k,q,rep);S=G[key2];assert key2 not in done
  assert len(S)==int(n) and sum(map(wt,S))==int(m)
  v=total(act(S,5,{6,7,8,9,len(q)},json.loads(policy)))
  assert v==int(low)==int(up);done.add(key2);scores.append(v)
 assert done==set(G) and sum(scores)==target
 print(file,len(G),scores,target)
print('PASS actual universe, signed policies, stock, unaffected siblings, four fixed questions and same literal replies')

