from pathlib import Path
from itertools import groupby,permutations
from collections import defaultdict,Counter
from math import factorial
import json,random
def J(f):return json.loads(Path(f).read_text())
S=J('inputs/names.json');W={t:factorial(9-len(t)) for t in S};Q=J('inputs/r49-policy.json');MIX=J('inputs/r49-mixed.json');P=J('cert/mixed-tree.json')
def obs(k,q,t):
 assert q.isdigit() and 1<=len(q)<=9 and (k in (137,138,139) or len(q)==1 and k==128 or 128<k<128+len(q))
 if k==137:return sum(c in t for c in q)
 if k==138:
  a=[0]*(1+len(t))
  for x in q:
   b=[0]
   for j,c in enumerate(t):b.append(max(a[j+1],b[-1],a[j]+(c==x)))
   a=b
  return a[-1]
 if k==139:return tuple(sum(q[j:j+l] in t for j in range(len(q)-l+1)) for l in range(2,len(q)+1))
 c=k-128;match=[x==y for x,y in zip(q,t)];return (sum(match[:c]),sum(match[c:]))
def edges(T,p):
 k,q,reps=p;G=defaultdict(list);out={}
 for t in T:G[obs(k,q,t)].append(t)
 for t,z in reps:
  assert t in T;r=obs(k,q,t);assert r not in out;out[r]=z
 return G,out
def native(T,p,b,used):
 if p is None:
  val=(b+1)*max(W[t] for t in T)-sum(W[t] for t in T)
  return (val,1,len(T)-1,0) if val>0 else (0,0,0,len(T))
 k,q,_=p;v=b-1-(len(q) in used);assert v>=0;G,H=edges(T,p)
 return tuple(map(sum,zip(*(native(U,H.get(r),v,used|{len(q)}) for r,U in G.items()))))
def simulate(T,p,b,used,spent,earn,trace):
 # A route may contain a reference name absent after the signal; attach by response only.
 if len(T)==1:
  earn[b]+=W[T[0]];trace[T[0]]=b;return
 if not p:
  earn[0]+=sum(W[t] for t in T)
  for t in T:trace[t]=0
  return
 k,q,reps=p;fee=1+(len(q) in used)
 if b<fee:simulate(T,None,b,used,spent,earn,trace);return
 G=defaultdict(list);H={obs(k,q,t):z for t,z in reps}
 for t in T:G[obs(k,q,t)].append(t)
 for r,U in G.items():simulate(U,H.get(r),b-fee,used|{len(q)},spent+fee,earn,trace)
sw=str.maketrans('12','21')
def conj(p):
 if p is None:return
 k,q,reps=p;return [k,q.translate(sw),[[t.translate(sw),conj(z)] for t,z in reps]]
B=conj(Q)
def verifyColor(L,layout):
 assert len(L)==len(S) and set(L)==set(range(len(layout))) and set(layout)<={0,1}
 earn=Counter();trace={};groups=[]
 for c,g in enumerate(layout):
  x=Counter();T=[t for t,i in zip(S,L) if i==c];simulate(T,(Q,B)[g],6,{8,9},0,x,trace);earn+=x;groups.append([c,g,len(T),sum(k*v for k,v in x.items())])
 assert len(trace)==7329 and sum(earn.values())==7632
 return sum(k*v for k,v in earn.items()),sorted(earn.items()),groups
old,new=native(S,MIX,8,{8,9}),native(S,P,8,{8,9});inc=native(S,Q,8,{8,9})
assert old[0]==21416 and new[0]==21486 and inc[0]==21980
roots=[]
for z in (MIX,P):
 G,H=edges(S,z);rows=[]
 for k,T in sorted(G.items()):rows.append([k,len(T),sum(W[t] for t in T),native(T,H.get(k),7,{7,8,9})[0]])
 roots.append(rows)
assert all(a[:3]==b[:3] for a,b in zip(*roots))
vals=[tuple(map(int,l.split())) for l in Path('work/palette.txt').read_text().splitlines()]
exact=[]
for k,value in vals:
 L=list(map(int,Path('work/colors-%d.txt'%k).read_text().split()))
 v,h,_=verifyColor(L,[0]*k);assert v==value
 exact.append([k,v,h])
assert vals[19:21]==[(20,21880),(21,22090)]
layout,L=[list(map(int,l.split())) for l in Path('cert/adaptive-palette16.txt').read_text().splitlines()]
v,h,groups=verifyColor(L,layout);assert (len(layout),sum(layout),v)==(16,8,22019)
ret={'r49_real':inc,'nonconjugate_before':old,'nonconjugate_after':new,'aligned_branches':[[*a,b[3]] for a,b in zip(*roots)],'canonical':[15465785,21318993],'fixed4':[1200826,1260467],'native_delta':0,'fixed_tree_palettes':exact,'two_tree_16':[v,h,groups]}
Path('work/results.json').write_text(json.dumps(ret,separators=(',',':'))+'\n')
print('literal real',inc,old,new,'external',vals[19],vals[20],v,h)
