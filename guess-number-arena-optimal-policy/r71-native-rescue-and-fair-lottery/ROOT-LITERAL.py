import itertools,json,math,hashlib
from collections import defaultdict
from pathlib import Path
W=lambda t:math.factorial(9-len(t))
def feedback(k,q,t):
 if k<=136:
  cut=k-128
  hits=[int(a==b) for a,b in zip(q,t)]
  return sum(hits[:cut]),sum(hits[cut:])
 if k==137:return sum(a in t for a in q)
 if k==138:
  prev=[0]*(len(t)+1)
  for a in q:
   cur=[0]
   for j,b in enumerate(t):cur.append(max(cur[-1],prev[j+1],prev[j]+(a==b)))
   prev=cur
  return prev[-1]
 assert k==139
 return tuple(sum(q[i:i+n] in t for i in range(len(q)-n+1)) for n in range(len(q),1,-1))
def go(node, names, coins, used):
 if node is None:
  guess=max(names,key=lambda n:(W(n),tuple(-ord(c) for c in n)))
  if (coins+1)*W(guess)<=sum(map(W,names)):return dict.fromkeys(names,0)
  return {n:coins if n==guess else -1 for n in names}
 k,q,children=node
 assert 1<=len(q)<=9 and q.isdigit()
 if k<=136:assert (len(q)==1 and k==128) or 0<k-128<len(q)
 rem=coins-(2 if len(q) in used else 1);assert rem>=0
 groups=defaultdict(list)
 for n in names:groups[feedback(k,q,n)].append(n)
 branches={}
 for sample,child in children:
  assert sample in names
  f=feedback(k,q,sample)
  assert f not in branches
  branches[f]=child
 ans={}
 for key,group in groups.items():ans.update(go(branches.get(key),group,rem,used|{len(q)}))
 return ans
def summary(a):return [sum(W(n)*v for n,v in a.items()),sum(v>0 for v in a.values()),sum(v<0 for v in a.values()),sum(v==0 for v in a.values())]
names=[];count=mass=0
for l in range(10):
 for p in itertools.permutations([x for x in '0123456789' if x!=str(l)],l):
  count+=1;mass+=math.factorial(9-l);t=''.join(p)
  if set('034568')<=set(t) and feedback(132,'80655437',t)==(1,2):names.append(t)
assert (count,mass,len(names))==(986410,3628800,7329)
paths=['inputs/A.r70.json','cert/A.native.json','cert/A.rescue.json','cert/A.mixed-ticket.json']
trees=[json.loads(Path(p).read_text()) for p in paths]
score=[go(t,names,8,{8,9}) for t in trees]
for p,s in zip(paths,score):
 print(p,summary(s),hashlib.sha256(''.join(f'{t} {W(t)} {v}\n' for t,v in sorted(s.items())).encode()).hexdigest())
assert [summary(s) for s in score]==[[22060,7319,3,7],[22063,7325,1,3],[22062,7326,0,3],[22061,7326,0,3]]
assert min(score[2][n]+score[3][n] for n in names)==1
assert all(score[2][n]>=0 and score[3][n]>=0 for n in names)
# Derive exact boards, not author list.
seq=[(133,'8016513',(1,1)),(131,'815164',(0,0)),(130,'4860',(0,1)),(132,'246850381',(2,2))]
late=[n for n in names if all(feedback(k,q,n)==r for k,q,r in seq)]
assert len(late)==19 and sum(map(W,late))==21 and all(score[2][n]==score[3][n] for n in names if n not in late)
assert summary({n:score[2][n] for n in late})==[19,16,0,3]
assert summary({n:score[3][n] for n in late})==[18,16,0,3]
print('late names:',','.join(sorted(late)))
for n in sorted(late):print(n,W(n),score[2][n],score[3][n])
twin=[]
for r,word in [((0,1),'670'),((1,2),'5708')]:
 path=[(133,'8016513',(0,1)),(130,'01608',(0,1)),(132,'286104',r),(130,word,(0,1))]
 twin.append({n:score[0][n] for n in names if all(feedback(k,q,n)==v for k,q,v in path)})
assert len(twin[0])==len(twin[1])==8
tr=str.maketrans('0658','6580')
assert {t.translate(tr):v for t,v in twin[0].items()}==twin[1]
assert len(set(feedback(139,'276160531',t) for t in twin[0]))==8
print('PASS independent literal, native +3, both tickets, true late/twin boards')
# Find the six disjoint first small boards directly from R70.
sites=[]
def walk(p,group,coins,used,path):
 if all(score[0][n]>0 for n in group):return
 if len(group)<=20:
  sites.append((path,group,coins,used));return
 assert p is not None
 k,q,children=p
 branch={feedback(k,q,t):child for t,child in children}
 groups=defaultdict(list)
 for n in group:groups[feedback(k,q,n)].append(n)
 for v,g in sorted(groups.items()):
  walk(branch.get(v),g,coins-1-(len(q) in used),used|{len(q)},path+[(k,q,v)])
walk(trees[0],names,8,{8,9},[])
assert [len(g) for _,g,_,_ in sites]==[8,8,16,15,19,13]
union=set(itertools.chain.from_iterable(g for _,g,_,_ in sites))
assert len(union)==79
for n in names:
 if n not in union:assert score[0][n]==score[1][n]==score[2][n]
for i,(path,g,b,u) in enumerate(sites):
 print('site',i,'coins',b,'stock',sorted(set(range(1,10))-u),'old/native/rescue',[summary({n:s[n] for n in g}) for s in score[:3]])
p,g,b,u=sites[2]
node=trees[1]
for k,q,v in p:
 assert node[:2]==[k,q]
 node=next(child for n,child in node[2] if feedback(k,q,n)==v)
assert node[:2]==[134,'430002408'] and summary({n:score[1][n] for n in g})==[25,16,0,0]
print('PASS disjoint observable sites, untouched exterior, exact 16-name GREEN graft')
for i in range(2):
 for row in Path('cert/f'+str(i)).read_text().splitlines():
  _,f,ideal,loss,total,tree=row.split(' ',5)
  if int(ideal):continue
  f=int(f);actual=go(json.loads(tree),list(twin[i]),4,{w for w in range(1,10) if not f>>(w-1)&1})
  assert min(actual.values())>=1
  tax=sum(W(n)*max(twin[i][n]-v,0) for n,v in actual.items())
  assert (tax,summary(actual)[0])==(int(loss),int(total))
print('PASS all eight twin physical Pareto witnesses')
for i,(_,g,b,u) in enumerate(sites):
 h=Path('work/node'+str(i)).read_text().splitlines()
 assert list(map(int,h[0].split()))==[b,sum(1<<(w-1) for w in range(1,10) if w not in u)]
 assert {n:int(v) for n,v in (line.split() for line in h[1:])}=={n:score[0][n] for n in g}
print('PASS all six generated input files exactly match independently reconstructed histories')
