from pathlib import Path
from collections import defaultdict
from functools import lru_cache
from fractions import Fraction as F
import json,sys,math,hashlib
P=Path(sys.argv[1]);J=lambda n:json.loads((P/n).read_text());JL=lambda n:[json.loads(l) for l in (P/n).read_text().splitlines() if l]
T=(P/'high7.txt').read_text().split()[16:]; M=[math.factorial(9-len(t)) for t in T]; assert len(T)==len(set(T))==86 and sum(M)==108
assert T==J('root10.json')['T']
@lru_cache(None)
def lcs(a,b):
 v=[0]*(len(b)+1)
 for x in a:
  u=[0]
  for k,y in enumerate(b):u.append(v[k]+1 if x==y else max(v[k+1],u[k]))
  v=u
 return v[-1]
@lru_cache(None)
def answer(t,q):
 a,w=q.split('.')
 if a=='Y':return (sum(c in t for c in w),)
 if a=='L':return (lcs(t,w),)
 if a=='R': return tuple(sum(w[i:i+k] in t for i in range(len(w)-k+1))for k in range(len(w),1,-1))
 r=int(a[1:]); h=[int(i<len(t) and c==t[i]) for i,c in enumerate(w)]
 return (sum(h),) if r==0 else (sum(h[:r]),sum(h[r:]))
def part(C,q):
 D=defaultdict(list)
 for i in C:D[answer(T[i],q)].append(i)
 return {a:tuple(D[a])for a in sorted(D)}
def walk(C,node,b=4,used=frozenset([3,4,5,6,8,9])):
 if isinstance(node,str):
  if node=='zero':return {i:0 for i in C}
  return {i:b if T[i]==node else -1 for i in C}
 q,ch=node;m=len(q.split('.')[1]); step=2 if m in used else 1; ps=part(C,q)
 assert {tuple(a)for a,n in ch}==set(ps)
 ans={}
 for a,n in ch:ans.update(walk(ps[tuple(a)],n,max(b-step,0),used|{m}))
 return ans
ALL=tuple(range(86));D=J('wide11.json');w=D['alpha'];z=D['lambda0'];p=[a+z*b for a,b in zip(w,M)]; assert z==3 and sum(w)==25
roots=J('wide11.active')['proof']; Q=set((P/'options11.txt').read_text().splitlines()); rootnames={r[0]for r in roots}
end=JL('endpoint.jsonl');ev=[]
for v in end:
 assert v['tree'][0] in rootnames
 for _,sub in v['tree'][1]:
  if isinstance(sub,list) and len(sub[0].split('.')[1])>2:assert sub[0] in Q
 V=walk(ALL,v['tree']);X=[V[i]for i in ALL];assert X==[s[2]for s in v['signed']] and min(X)>=0
 assert sum(a*b for a,b in zip(X,M))==v['score'];ev.append(X)
assert [v['score'] for v in end]==[106,105];assert min(ev[0])==0 and min(a+b for a,b in zip(*ev))==1
# B10 maximum of each of the five-root's cells. Fifth root's total is certified by pinned B10 layer table.
fifth='G4.5237473'; line=[l.split()for l in (P/'layer.tsv').read_text().splitlines()if l.split()[0]==fifth];assert len(line)==1 and line[0][1:3]==['104','104']
v=[r for r in JL('bonus104.jsonl')if r['tree'][0]==fifth];assert len(v)==1
X=walk(ALL,v[0]['tree']);assert [X[i]for i in ALL]==[s[2]for s in v[0]['signed']] and min(X.values())>=0 and sum(M[i]*X[i]for i in ALL)==104
fifth_caps={C:sum(M[i]*X[i]for i in C)for C in part(ALL,fifth).values()}
R=J('root10.json'); index={tuple(T.index(t)for t in r['T']):r for r in R['cells']}; assert len(index)==len(R['cells'])
near_ids=set(next(v for v in R['records']if v['target']==106)['ids']); face=J('faces.json');near=J('near.json')
counts={};root_caps={};raw_caps={};reduced={};gate=[]
for q,score,cert in roots:
 C0=part(ALL,q);assert len(C0)==len(cert) and sum(cert)==score==329
 tot=0;un=[]
 for C,h in zip(C0.values(),cert):
  if len(C)==1:assert h==3*p[C[0]];tot+=h;continue
  r=index.get(C); k=None if r is None else r['i']; ws=sum(w[i]for i in C);pp=sum(p[i]for i in C)
  cap=pp
  if r is not None:
   rs=face[str(k)]+(near.get(str(k),[])if k in near_ids else [])
   best=max((sum(p[i]*y for i,y in zip(C,s['x'],strict=True))for s in rs if min(s['x'])>=0),default=0)
   cap=min(pp,max(best,z*(r['price']-(2 if k in near_ids else 1))+ws))
  before=cap
  if C in fifth_caps:cap=min(cap,z*fifth_caps[C]+ws)
  mask=sum(1<<i for i in C); raw_caps[mask]=(h,before)
  row=(h,cap,k,tuple(C));assert reduced.setdefault(mask,row)==row
  tot+=max(h,cap)
  if cap>h: un.append(mask)
 root_caps[q]=(tot,un)
assert len(reduced)==42 and sum(h>=b for h,b in raw_caps.values())==34 and sum(h>=cap for h,cap,k,C in reduced.values())==36
for mask,(h,cap,k,C) in reduced.items():
 if cap<=h:continue
 sets={frozenset(T[i])for i in C};lr=1+max(len(T[i])-lcs(T[i],T[j])for i in C for j in C)
 def val(rank):return sum(sorted((p[i]for i in C),reverse=True)[:rank-int(len(C)>rank)])
 gc=8*math.prod(1+len({T[i][j]for i in C if j<len(T[i])})for j in range(9))
 assert max(val(len(sets)),val(lr))<=h
 gate.append([str(mask),k,h,len(sets),lr,val(len(sets)),val(lr),gc,list(C)])
if gate!=JL('wide11.gates'): print('GATE_DIFF',gate,JL('wide11.gates'),file=sys.stderr); raise AssertionError()
assert list(root_caps.values())==[(v[0],v[1])for v in J('wide11.local')['roots'].values()]
assert [v[0]for v in root_caps.values()]==[332,329,334,338,337]
print(json.dumps(dict(parent_endpoint_scores=[v['score']for v in end],endpoint_common='1/2',endpoint_in_family=True,fifth_tree_score=104,fifth_cells=len(fifth_caps),cells=42,base_closed=34,after_fifth_closed=36,remaining=gate,root_caps=root_caps,notes='Uses previously root-audited B10 local peak/near tables and global layer 104 certificate. DP feedback, canonical tree walk and price arithmetic independently reconstructed; six R/G gates remain open.'),indent=2))
