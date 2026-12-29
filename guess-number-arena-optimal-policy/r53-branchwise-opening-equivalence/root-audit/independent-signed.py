import json,math,collections,itertools
from pathlib import Path
d=Path(__file__).resolve().parents[1]; W=[]
for l in range(10):
 for t in itertools.permutations([str(x) for x in range(10) if x!=l],l):W.append(''.join(t))
def wt(t):return math.factorial(9-len(t))
assert len(W)==986410 and sum(map(wt,W))==math.factorial(10)
def observe(k,q,t):
 if k==137:return sum(c in t for c in q)
 if k==138:
  prev=[0]*(len(t)+1)
  for a in q:
   nxt=[0]
   for j,b in enumerate(t,1):nxt.append(max(nxt[-1],prev[j],prev[j-1]+(a==b)))
   prev=nxt
  return prev[-1]
 if k==139:return tuple(sum(q[i:i+l] in t for i in range(len(q)-l+1)) for l in range(len(q),1,-1))
 cut=k-128
 if len(q)==1:return int(t[:1]==q)
 z=[a==b for a,b in zip(q,t)]
 return sum(z[:cut]),sum(z[cut:])
p=json.loads((d/'inputs/r52-native.json').read_text())
mp=str.maketrans('1245','4512'); trans=lambda s:s.translate(mp)
def tree(p):
 if p is None:return None
 k,q,ch=p;return [k,trans(q),[[trans(t),tree(a)] for t,a in ch]]
H=[]
for y,g,P in [('000344568','80655437',p),('000012368','80622137',tree(p))]:
 C=[t for t in W if observe(137,y,t)==9 and observe(132,g,t)==(1,2)]
 assert len(C)==7329
 def score(C,b,M,P):
  if not P:
   V=sum(map(wt,C));best=max(map(wt,C));s=(b+1)*best-V
   return (s,1,len(C)-1,0) if s>0 else (0,0,0,len(C))
  k,q,ch=P;w=len(q);assert 1<=w<=9 and (k in [137,138,139] or (w==1 and k==128) or 128<k<128+w)
  fee=1+(w in M);assert b>=fee
  G=collections.defaultdict(list)
  for t in C:G[observe(k,q,t)].append(t)
  by={}
  for t,a in ch:
   assert t in C
   z=observe(k,q,t);assert z not in by;by[z]=a
  vals=[score(v,b-fee,M|{w},by.get(z)) for z,v in G.items()]
  return tuple(map(sum,zip(*vals)))
 H.append(score(C,8,{8,9},P))
assert H==[(21989,7301,7,21)]*2;print('native signed independent:',H)
x=json.loads((d/'cert/opening-policy.json').read_text())['8'][0]
def word(m):return ''.join(str(i)*v for i,v in enumerate(m))
A={z['r']:z['original'] for z in x['menu']};B={z['s']:z['translated'] for z in x['menu']}
out=[]
for m,plan in [(x['source_vector'],A),(x['other_vector'],B),(x['other_vector'],A)]:
 q=word(m);G=collections.defaultdict(list)
 for t in W:
  r=observe(137,q,t);a=plan.get(r,'hold')
  key=(r,None) if a=='hold' else (r,observe(137 if a[0]=='Y' else 128,a[1],t))
  G[key].append(t)
 s=sum(max(0,((10 if a is None else 9)*max(map(wt,C)))-sum(map(wt,C))) for (r,a),C in G.items());out.append(s)
assert out==[3497760,3497760,3235680];print('full-root individual-name signed:',out)
