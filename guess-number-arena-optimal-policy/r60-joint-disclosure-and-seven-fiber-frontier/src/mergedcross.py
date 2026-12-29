from rules import *
from functools import lru_cache
import random
p=Path(sys.argv[1]);out=Path(sys.argv[2]);r=[]
def edges(t):return sum(1<<(10*int(c)+int(d)) for c,d in zip(t,t[1:]))
def bits(m):
 while m:
  v=m&-m;m-=v;yield v.bit_length()-1
def pair(t):return '%d%d'%divmod(t,10)
@lru_cache(maxsize=20000)
def pathlen(es):
 if not es:return 0
 d=[0]*10;dsu=list(range(10));support=set()
 def root(i):
  while dsu[i]!=i:i=dsu[i]
  return i
 for e in es:
  a,b=divmod(e,10);support.update((a,b));dsu[root(a)]=root(b);d[a]+=1;d[b]-=1
 comp={}
 for i in support:
  r=root(i);comp[r]=comp.get(r,0)+max(0,d[i])
 return len(es)+sum(max(1,x) for x in comp.values())-1
def hitting(C,K,usepath=True,report=False):
 visited=set();rec=0;E0=(1<<100)-1
 def go(used,remaining):
  nonlocal rec
  rec+=1
  if used in visited:return
  visited.add(used);n=used.bit_count()
  if n>K or (n>=K-2 and usepath and pathlen(tuple(bits(used)))>K):return
  cand=[c for c in C if not c&used]
  if not cand:return used
  if n==K:return
  # Lower bound from a greedily packed disjoint subfamily.
  pp=0;j=0
  for c in cand:
   if not c&pp:pp|=c;j+=1
   if n+j>K:return
  q=cand[0]
  for e in bits(q):
   v=go(used|(1<<e),remaining-1)
   if v is not None:return v
 sol=go(0,K)
 return sol,rec
def solve(row):
 ad,b,M,v,k,q,n,*T=row.split();n=int(n);old=[obs(int(k),q,t) for t in T];old=[(-1,-1) if l in [(0,0),(1,0)] else l for l in old];EE=list(map(edges,T));rep={}
 for i in range(n):
  for j in range(i):
   if old[i]!=old[j]:
    mask=EE[i]^EE[j];rep.setdefault(mask,(j,i))
 clauses=sorted(rep,key=lambda c:(c.bit_count(),c));minimal=clauses
 print(ad,'n',n,'raw clauses',len(clauses),'sorted input',len(minimal),flush=True)
 # Iterative counterexamples to weak edge cover; produces small immutable obstructing families.
 active=[];steps=[];found=False
 for _ in range(120):
  x,c=hitting(active,8);steps.append(c)
  if x is None:found=True;break
  bad=[a for a in minimal if not a&x]
  if not bad:break
  active.append(bad[0]);active.sort(key=lambda c:(c.bit_count(),c))
 if found:
  for a in list(reversed(active)):
   y,_=hitting([k for k in active if k!=a],8)
   if y is None:active.remove(a)
 x,vis=hitting(active,8);print(ad,'hitting result','blocked' if x is None else list(map(pair,bits(x))),'kernel',len(active),'nodes',vis,flush=True)
 # Select an old-response-different clique with d<=diam. Individual target-response LCS scores would occupy too short an integer interval to all be distinct.
 G={};cn=[set() for t in T]
 for i in range(n):
  for j in range(i):
   if old[i]!=old[j] and abs(len(T[i])-len(T[j]))<=4:G[(j,i)]=max(len(T[i]),len(T[j]))-obs(138,T[i],T[j])
 def find(lim):
  for a in cn:a.clear()
  for (i,j),d in G.items():
   if d<=lim:cn[i].add(j);cn[j].add(i)
  def sub(ch,rem):
   if len(ch)==lim+2:return ch
   if len(rem)<lim+2-len(ch):return None
   while rem:
    i=min(rem);rem.remove(i);v=sub(ch+[i],rem&cn[i])
    if v is not None:return v
  return sub([],set(range(n)))
 witness=None
 for lim in range(1,5):
  clique=find(lim)
  if clique:witness=[(T[i],old[i]) for i in clique];break
 print(ad,'clique',lim,witness,flush=True)
 info={'address':ad,'source':[int(k),q],'n':n,'mass':sum(map(wt,T)),'RED_edge_obstruction':x is None,'pairs':[[T[rep[c][0]],T[rep[c][1]]] for c in active],'edge_masks':[str(c) for c in active],'branch_nodes':vis,'lcs_diameter':lim,'lcs_witness':witness}
 return info
for row in p.read_text().splitlines():r.append(solve(row))
out.write_text(json.dumps(r,sort_keys=True)+'\n')
