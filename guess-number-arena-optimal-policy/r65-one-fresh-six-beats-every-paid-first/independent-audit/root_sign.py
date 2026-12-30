import collections as C,itertools as I,json,math,hashlib
from pathlib import Path
D=Path(__file__).resolve().parents[1]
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
targets=[];mass=sz=0
for n in range(10):
 for v in I.permutations(''.join(x for x in '0123456789' if x!=str(n)),n):
  t=''.join(v);sz+=1;mass+=wt(t)
  if set('034568')<=set(t):targets.append(t)
assert (sz,mass,len(targets))==(986410,math.factorial(10),378000)

X=[t for t in targets if reply(132,'80655437',t)==(1,2)]
assert len(X)==7329
old=json.loads((D/'inputs/A.r64.json').read_text())
T,p=sub(X,old,(3,1))
assert len(T)==276 and sum(wt(t)==2 for t in T)==20 and sorted(T)==(D/'cert/names.txt').read_text().split()
base=act(T,7,{7,8,9},p);whole=act(X,8,{8,9},old)
assert total(base)==1077 and total(whole)==22051
for w,parent,whole_score,change_num in [(5,1027,22001,153),(6,1071,22045,178)]:
 a=json.loads((D/f'cert/parent.w{w}.json').read_text())
 q=json.loads((D/f'cert/A.w{w}.json').read_text())
 s=act(T,7,{7,8,9},a);v=act(X,8,{8,9},q)
 assert total(s)==parent and total(v)==whole_score and all(v[t]==whole[t] for t in X if t not in T)
 assert sum(base[t]!=s[t] for t in T)==change_num and all(s[t]>0 for t in T)
 assert {k:v[k] for k in T}==s
 assert len(part(T,*a[:2]))==(9 if w==5 else 13)
 if w==6:
  S=part(T,*a[:2]); assert [(len(S[y]),sum(map(wt,S[y])),sum(wt(t)*s[t] for t in S[y])) for y in [(0,1),(1,1)]]==[(46,53,171),(62,66,210)]
 print(w,parent,whole_score,change_num,flush=True)
print("PASS independent full policy, exact costs and sibling equality")
