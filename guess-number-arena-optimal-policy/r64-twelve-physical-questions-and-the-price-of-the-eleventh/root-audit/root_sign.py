import collections as C,itertools as I,json,math,hashlib
from pathlib import Path
D=Path(__file__).resolve().parent.parent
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
table={}
for side,g in [('A','80655437'),('B','80655431')]:
 X=[t for t in targets if reply(132,g,t)==(1,2)];assert len(X)==7329
 for f in [f'inputs/{side}.deploy.json',f'cert/{side}.deploy.json',f'cert/{side}.11words.json']:
  p=json.loads((D/f).read_text());v=act(X,8,{8,9},p);score=total(v)
  vals=[];menu=set()
  for y in [(3,2),(4,0),(4,1)]:
   S,j=sub(X,p,y);trace=[];a=act(S,7,{7,8,9},j,trace);vals.append(total(a));table[side,y]=set(S)
   assert all(z>=0 for z in a.values())
   menu.update((k,q) for b,k,q,n,ar in trace if b==6)
  expect=22051 if side=='A' else 22005
  assert score==expect-int('11words' in f)
  assert vals==([152,227,131] if '11words' in f else [152,228,131])
  if f.startswith('cert/'):assert len(menu)==(11 if '11words' in f else 12)
  print(f,score,vals,len(menu),flush=True)
for j in [(3,2),(4,0),(4,1)]:assert table['A',j]=={t.translate(str.maketrans('127','712')) for t in table['B',j]}
print('PASS independent six literal trees, actual fees, 986410 targets, physical menu count')
