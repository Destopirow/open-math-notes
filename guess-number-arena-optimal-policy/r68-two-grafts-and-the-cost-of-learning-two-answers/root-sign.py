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

from copy import deepcopy
import ast
A0=J("inputs/A.r64.json")
P0=next(p for t,p in A0[2] if t in T)
assert P0[:2]==[130,"4046"]
def patched(root,C,patch):
    r=deepcopy(root)
    observed=parts(*root[:2],C)
    assert all(t in C for t,_ in r[2])
    assert set(observed)=={ans(*root[:2],t) for t,_ in r[2]}
    assert set(patch)<=set(observed)
    for ent in r[2]:
        t=ent[0]
        g=ans(*r[:2],t)
        if g in patch:ent[1]=patch[g]
    return r
results={}; parents={}; trees={}
for tag,changes in J("cert/choices.json").items():
    base=J("inputs/next.parent.json") if tag.startswith("alt") else P0
    pp=patched(base,T,{ast.literal_eval(k):v for k,v in changes.items()})
    if tag=="decoder-as-native":pp=J("cert/decoder.parent.json")
    new=patched(A0,A,{(3,1):pp})
    z=evaluate(new,A,8,{8,9})
    parents[tag]=evaluate(pp,T,7,{7,8,9})
    assert all(z[t]==parents[tag][t] for t in T)
    if "inc" in results:assert all(z[t]==results["inc"][t] for t in A if t not in T)
    results[tag]=z; trees[tag]=new
assert trees["graft"]==J("cert/A.new.json")
expected=[(22051,1077),(22040,1066),(22042,1068),(22052,1078),(22052,1078),(22053,1079),(22031,1057)]
assert [(score(results[k]),score(parents[k])) for k in results]==expected
rows=0
with open("cert/signed.tsv") as f:
    for r in csv.DictReader(f,delimiter="\t"):
        t=r["target"];assert t in A and mass(t)==int(r["weight"])
        for k,z in results.items():assert z[t]==int(r[k])
        rows+=1
assert rows==len(A)
for k,rs in results.items():print(k,score(rs),score(parents[k]))
g0=parts(*P0[:2],T)
for tag,group in [("graft-00",(0,0)),("graft-11",(1,1))]:
    assert all(results[tag][t]==results["inc"][t] for t in A if t not in g0[group])
    assert score({t:results[tag][t]-results["inc"][t] for t in g0[group]})==1
for t in A:assert results["graft"][t]==results["graft-00"][t]+results["graft-11"][t]-results["inc"][t]
print("independent complete 986410 names; 7 columns x",rows,"signed rows; disjoint grafts +1,+1, all siblings unchanged")
