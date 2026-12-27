from itertools import permutations,combinations
from pathlib import Path
from math import factorial
from collections import defaultdict,Counter
import os,json
D=Path(__file__).resolve().parent
R24=Path(os.environ['R24'])
def load(p):return json.loads(p.read_bytes())
def obs(md,q,c,t):
 if md=='Y':return (sum(ch in set(t) for ch in q),)
 if md=='G':
  v=[int(i<len(t) and t[i]==x) for i,x in enumerate(q)];return (sum(v),) if len(q)==1 else (sum(v[:c]),sum(v[c:]))
 if md=='L':
  a=[[0]*(len(t)+1) for _ in range(len(q)+1)]
  for i,u in enumerate(q,1):
   for j,v in enumerate(t,1): a[i][j]=max(a[i-1][j],a[i][j-1],a[i-1][j-1]+int(u==v))
  return (a[-1][-1],)
 assert md=='R'
 return tuple(sum(q[i:i+k] in t for i in range(0,len(q)-k+1)) for k in range(len(q),1,-1))
def w(t):return factorial(9-len(t))
def add(A,B):return [a+b for a,b in zip(A,B)]
def evalplan(S,b,mask,plan):
 assert S and b>=0
 if plan is None:
  peak=max(map(w,S));mass=sum(map(w,S))
  if peak*(b+1)>mass:
   return [peak*(b+1)-mass,1,len(S)-1,0]
  for t in S:
   seen=mask;coins=b
   def ask(md,q):
    nonlocal seen,coins
    coins=max(0,coins-1-int(bool(seen&(1<<len(q)))));seen|=1<<len(q);return obs(md,q,0,t)
   digits=[d for d in '0123456789' if ask('Y',d)==(1,)]
   # Build directed total order directly rather than infer a score from a dictionary.
   order={d:set() for d in digits}
   for u,v in combinations(digits,2):
    if ask('L',u+v)==(2,):order[v].add(u)
    else:order[u].add(v)
   result=''.join(sorted(digits,key=lambda s:len(order[s])))
   assert result==t and coins==0
  return [0,0,0,len(S)]
 k,q,children=plan; md={137:'Y',138:'L',139:'R'}.get(k,'G');c=0 if k>=137 else k-128
 assert 1<=len(q)<=9 and q.isdigit() and (md!='G' or ((len(q)==1 and c==0) or 0<c<len(q)))
 fee=1+int(bool(mask&(1<<len(q))));assert fee<=b
 # Check each child is keyed by unique actual response, no clairvoyance.
 groups=defaultdict(list)
 for t in S:groups[obs(md,q,c,t)].append(t)
 sub={}
 for t,x in children:
  y=obs(md,q,c,t);assert t in S and y not in sub;sub[y]=x
 ans=[0]*4
 for y,G in groups.items():ans=add(ans,evalplan(G,b-fee,mask|(1<<len(q)),sub.get(y)))
 return ans
raw=load(D/'records/six-witnesses.json')
six={}
for x in raw:
 if x['signed'][0]>x['prior'] and (x['n'] not in six or six[x['n']]['signed'][0]<x['signed'][0]):six[x['n']]=x
assert set(six)=={27,31,39}
old5=load(R24/'records/true-prefix-program-final.json');old4=load(R24/'records/actual-four.json');new4=load(D/'records/partial-actual-four.json')
covered6=set().union(*(set(x['C']) for x in six.values()))
def split(xs):
 kept=[];drop=[]
 for x in xs:
  S=set(x['C'])
  if S&covered6:assert S<=covered6;drop.append(x)
  else:kept.append(x)
 return kept,drop
keep5,drop5=split(old5);keep4,drop4=split(old4)
assert sorted(x['i'] for x in drop5)==[3,81,85,86,90,91] and not drop4
assert all(not set(x['C'])&covered6 for x in new4)
entries=[(6,'six',x) for x in six.values()]+[(5,'old5',x) for x in keep5]+[(4,'old4',x) for x in keep4]+[(4,'new4',x) for x in new4]
# Represent trie by a mapping on entire observed prefixes, no user strategy oracle.
actions={};edges=set();ends={};got=defaultdict(set)
for i,(b,k,x) in enumerate(entries):
 prefix=();coins=10;M=0
 for md,q,c,y in x['transcript']:
  assert prefix not in ends
  action=(md,q,c)
  assert actions.setdefault(prefix,action)==action
  coins-=1+bool(M&(1<<len(q)));M|=1<<len(q);prefix=prefix+(tuple(y),);edges.add(prefix)
 assert (coins,M)==(b,x['M']) and prefix not in ends and prefix not in actions
 ends[prefix]=i
all_count=all_mass=0
for ell in range(10):
 for seq in permutations([str(i) for i in range(10) if i!=ell],ell):
  t=''.join(seq);all_count+=1;all_mass+=w(t);prefix=()
  while prefix in actions:
   prefix=prefix+(obs(*actions[prefix],t),)
  if prefix in ends:got[ends[prefix]].add(t)
assert (all_count,all_mass)==(986410,3628800)
sums=defaultdict(lambda:[0]*4)
d6=d4=up4=0; seen=set()
for i,(b,k,x) in enumerate(entries):
 assert got[i]==set(x['C']) and not(got[i]&seen);seen|=got[i]
 score=evalplan(sorted(got[i]),b,x['M'],x['plan']);assert score==x['signed'],(i,score,x['signed'])
 sums[k]=add(sums[k],score)
 if k=='six':d6+=score[0]-x['prior']
 if k=='new4':d4+=score[0]-x['old'];up4+=x['upper']-score[0]
assert (len(edges)+1,len(seen),d6,d4,up4)==(741,3092,8,13,877)
assert sums['six']==[362,97,0,0] and sums['new4']==[1657,1040,9,175]
print('ROOT literal independent observed-prefix and signed replay',all_count,all_mass,len(edges)+1,len(seen),dict(sums),'gain',d6,d4,up4)
