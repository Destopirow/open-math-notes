from pathlib import Path
import itertools, math, json, bisect, hashlib, collections
R=Path(__file__).resolve().parent; R=R/'frozen' if (R/'frozen').is_dir() else R
def load(f):return json.loads((R/f).read_text())
def weight(t):return math.factorial(9-len(t))
def answer(k,q,t):
 assert q and len(q)<=9 and q.isascii() and q.isdigit()
 if 128<=k<=136:
  c=k-128
  assert (c==0 and len(q)==1) or 0<c<len(q)
  z=[int(i<len(t) and t[i]==d) for i,d in enumerate(q)]
  return sum(z[:c]),sum(z[c:])
 if k==137:return sum(q.count(d) for d in set(t))
 if k==138:
  loc={d:i for i,d in enumerate(t)};tail=[]
  for d in q:
   if d not in loc:continue
   x=loc[d];i=bisect.bisect_left(tail,x)
   if i==len(tail):tail.append(x)
   else:tail[i]=x
  return len(tail)
 assert k==139
 S={t[i:j] for i in range(len(t)) for j in range(i+2,len(t)+1)}
 cnt=collections.Counter(len(q[i:j]) for i in range(len(q)) for j in range(i+2,len(q)+1) if q[i:j] in S)
 return tuple(cnt[i] for i in range(len(q),1,-1))
def buckets(q,kind,names):
 d=collections.defaultdict(list)
 for t in names:d[answer(kind,q,t)].append(t)
 return d
def metrics(z):return sum(weight(t)*v for t,v in z.items()),sum(v>0 for v in z.values()),sum(v<0 for v in z.values()),sum(v==0 for v in z.values())
def score(P,C,b,U,override=None,occ=None):
 assert C and b>=0
 if P is None:
  x=sorted(C,key=lambda t:(-weight(t),t))[0]
  if override and set(C)==set(override['terminal_group']):
   assert b==override['remaining'] and override['submit'] in C
   x=override['submit'];occ.append((tuple(sorted(C)),b))
  if override and set(C)==set(override['terminal_group']):act=True
  else:act=b*weight(x)>sum(weight(t) for t in C if t!=x)
  return {t:(b if t==x else -1) if act else 0 for t in C}
 k,q,ch=P;B=b-1-int(len(q) in U);assert B>=0
 cells=buckets(q,k,C);table={}
 for x,child in ch:
  assert x in C
  lab=answer(k,q,x);assert lab not in table;table[lab]=child
 out={}
 for label,group in cells.items():
  out.update(score(table.get(label),group,B,U|{len(q)},override,occ))
 assert len(out)==len(C)
 return out
def walk(C,path,b=8,U=frozenset({8,9})):
 for k,q,label in path:
  C=buckets(q,k,C)[label];b-=1+(len(q) in U);U=U|{len(q)}
 return C,b,U
def digest(z):return hashlib.sha256(''.join(f'{t} {weight(t)} {z[t]}\n' for t in sorted(z)).encode()).hexdigest()
A=[];count=mass=y=0
for length in range(10):
 for p in itertools.permutations('0123456789'.replace(str(length),''),length):
  t=''.join(p);count+=1;mass+=weight(t)
  if answer(137,'000344568',t)!=9:continue
  y+=1
  if answer(132,'80655437',t)==(1,2):A.append(t)
assert (count,mass,y,len(A))==(986410,3628800,378000,7329)
route=[(133,'8016513',(1,1)),(131,'815164',(0,0)),(130,'4860',(0,1))]
P,b,u=walk(A,route);assert (len(P),b,u)==(129,5,{4,6,7,8,9})
assert [(len(g),sum(map(weight,g))) for _,g in sorted(buckets('04',129,P).items())]==[(45,45),(39,42),(27,29),(18,22)]
paths=[[(133,'8016513',(0,0)),(130,'31608',(0,2))],[(133,'8016513',(1,0)),(131,'386264',(1,0)),(130,'1368',(1,1))],[(133,'8016513',(1,0)),(131,'386264',(0,1)),(130,'8623',(0,0))],[(133,'8016513',(3,0)),(130,'833624',(1,1))]]
boards=[set(walk(A,p)[0]) for p in paths]
assert list(map(len,boards))==[59,49,68,61]
S=set.union(*boards);assert len(S)==237 and not S.intersection(P)
for mode,pre,post in [('native',22070,22089),('rescue',22069,22088),('positive',22057,22076)]:
 old=score(load(f'inputs/A.{mode}.json'),A,8,{8,9});new=score(load(f'cert/A.{mode}.new.json'),A,8,{8,9})
 assert metrics(old)[0]==pre and metrics(new)[0]==post
 assert all(old[t]==new[t] for t in A if t not in S)
 assert [sum(weight(t)*(new[t]-old[t]) for t in T) for T in boards]==[13,2,1,3]
 assert all(new[t]>0 for t in S)
 print(mode,metrics(old),metrics(new),digest(new))
ref=score(load('cert/A.positive.new.json'),A,8,{8,9})
assert sum(weight(t)*ref[t] for t in P)==174
one=score(load('cert/A.onewrong.new.json'),A,8,{8,9});assert metrics(one)==(22077,7328,1,0)
assert all(one[t]==ref[t] for t in A if t not in P)
for f in ['129.G14.twozero.json','129.G140.twozero.json']:
 z=score(load('cert/'+f),P,5,u);print(f,metrics(z),digest(z));assert metrics(z)==((170 if 'G14.' in f else 164),127,0,2)
V=[]
for m in load('cert/lottery.json'):
 seen=[];z=score(load('cert/'+m['tree']),P,5,u,m,seen);assert len(seen)==1 and metrics(z)==(175,128,1,0);assert digest(z)==m['sha256'];print('ticket',m['submit'],metrics(z),digest(z));V.append(z)
exp={t:sum(v[t] for v in V) for t in P};assert min(exp.values())==4 and sum(weight(t)*k for t,k in exp.items())==700
assert {t for t,k in exp.items() if k==5}=={'046251873','046257381','046351278','046351872'}
for row in (R/'cert/lottery-scores.tsv').read_text().splitlines()[1:]:
 t,w,*v=row.split();vals=list(map(int,v)); assert int(w)==weight(t) and vals==[z[t] for z in V]+[exp[t],sum(z[t]>0 for z in V)]
assert min(sum(z[t]>0 for z in V) for t in P)==3
assert sum(weight(t)*(exp[t] if t in exp else 4*ref[t])for t in A)==4*22077
print('PASS independent literal: 986410 full names; 237 disjoint real targets, 7092 unchanged per contract; 129 four exact lottery tickets, expected floor 1; no-loss G14 witness; A signed alternative not native.')
