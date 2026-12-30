import itertools,math,csv,json,collections
from pathlib import Path
def J(p):return json.loads(Path(p).read_text())
def mass(s):return math.factorial(9-len(s))
def ans(k,q,t):
 if k<137:
  c=k-128
  match=[int(x==y) for x,y in zip(q,t)]
  return sum(match[:c]),sum(match[c:])
 if k==137:return sum(q.count(c) for c in set(t))
 if k==138:
  row=[0]*(len(t)+1)
  for c in q:
   prev=row[:]
   for j,x in enumerate(t,1):row[j]=max(row[j-1],prev[j],prev[j-1]+(c==x))
  return row[-1]
 assert k==139
 return tuple(len([i for i in range(len(q)-w+1) if t.find(q[i:i+w])>=0]) for w in range(2,len(q)+1))
def parts(k,q,C):
 b=collections.defaultdict(list)
 for t in C:b[ans(k,q,t)].append(t)
 return b
A=[];n=0;W=0
for k in range(10):
 for v in itertools.permutations([str(i) for i in range(10) if i!=k],k):
  t=''.join(v);n+=1;W+=mass(t)
  if ans(137,'000344568',t)==9 and ans(132,'80655437',t)==(1,2):A.append(t)
assert (n,W,len(A))==(986410,3628800,7329)
T=sorted(parts(133,'8016513',A)[3,1]);assert T==Path('inputs/names.txt').read_text().split()
groups=parts(131,'841457',T);keys=[(2,1),(1,2),(0,2),(1,0),(2,0),(2,2),(3,1),(1,3),(2,3),(3,0),(3,2),(0,1),(1,1)]
V=[131,119,56,90,79,83,52,20,20,20,20,171,212];assert set(keys)==set(groups)
def evaluate(tree,C,b,used):
 if tree is None:
  t=sorted(C,key=lambda t:(-mass(t),t))[0]; win=b*mass(t)-sum(mass(x) for x in C if x!=t)
  return {x:(b if x==t else -1) if win>0 else 0 for x in C}
 k,q,ts=tree;assert q.isdigit() and 1<=len(q)<=9
 if k<137:assert (len(q)==1 and k==128) or 1<=k-128<len(q)
 cost=2 if len(q) in used else 1;assert b>=cost
 g=parts(k,q,C); children={ans(k,q,t):p for t,p in ts};assert len(children)==len(ts) and all(t in C for t,p in ts)
 ret={}
 for v,ss in g.items():ret.update(evaluate(children.get(v),ss,b-cost,used|{len(q)}))
 assert set(ret)==set(C);return ret
def score(z):return sum(mass(t)*s for t,s in z.items())
C=J('inputs/A.new.json');P=J('inputs/parent.new.json');inc=J('inputs/A.r64.json')
trees=J('cert/trees.json');choices=J('cert/choices.json');opts=[]
checked=0
for i,group in enumerate(keys):
 d={}
 for val,tree in (trees[i] if i<len(trees) else []):
  z=evaluate(tree,groups[group],6,{6,7,8,9});assert score(z)==val
  d[tuple(tree[:2])]=tree;checked+=1
 opts.append(d)
for i,k,q in ((11,139,'58340'),(12,130,'4047')):
 z=next(x for t,x in P[2] if t in groups[keys[i]])
 assert z[:2]==[k,q] and score(evaluate(z,groups[keys[i]],6,{6,7,8,9}))==V[i]
 opts[i][k,q]=z
def install(root,p):
 return root[:2]+[[[t,p if t in T else x]for t,x in root[2]]]
results={'installed':evaluate(inc,A,8,{8,9}),'R66':evaluate(C,A,8,{8,9})}
for b in range(6,14):
 menu=[tuple(x) for x in choices[str(b)]]+[(139,'58340'),(130,'4047')];assert len(set(menu))==b
 p=P[:2]+[[[t,opts[keys.index(ans(*P[:2],t))][menu[keys.index(ans(*P[:2],t))]]]for t,_ in P[2]]]
 results[str(b)]=evaluate(install(C,p),A,8,{8,9})
nextp=J('inputs/next.parent.json');results['G842452']=evaluate(install(C,nextp),A,8,{8,9})
with open('cert/signed.tsv') as f:
 reader=csv.DictReader(f,delimiter='\t');ct=0
 for r in reader:
  t=r['target'];assert mass(t)==int(r['weight'])
  for k,z in results.items():assert z[t]==int(r[k])
  ct+=1
assert ct==7329
for k,z in results.items():print(k,score(z),sum(mass(t)*z[t] for t in T))
rows=0
for i in range(6):
 for d in range(2):
  for l in Path(f'cert/traces{i}{d}').read_text().splitlines():
   a=l.split();_,w,cut,raw,x=map(int,[a[1],a[3],a[6],a[10],a[12]]);q=a[14]
   hist=dict(map(lambda v:map(int,v.split(':')),a[16:]))
   assert sum(hist.values())==10**w==raw and max(hist)==x
   g=parts(139 if d else 128+cut,q,groups[keys[i]])
   assert sum(mass(s[0]) for s in g.values() if len(s)==1)==x
   rows+=1
print('ROOT independent literal complete',n,'names; 11 columns x',ct,'signed targets; named witnesses',checked,'and singleton argmax',rows)

