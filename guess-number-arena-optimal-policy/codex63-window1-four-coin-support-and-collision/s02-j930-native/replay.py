"""Independent native replay. Python 3.10+. No imported competition or research code."""
from itertools import permutations,product
from collections import defaultdict,Counter
import json,math
A={"j":930,"id":1480,"sec":"raw","site":1279521,"ref":1279521,"M":1008,"C":["810265437","810275436","810275463","810625437","810675423","810675432","810725436","810725463","810765423","810765432","821605437","821675403","821675430","821705436","821705463","821765403","821765430","827105436","827105463","827165403","827165430","827605413","827605431","827615403","827615430","870125436","870125463","870165423","870165432","870215436","870215463","870265413","870265431","870615423","870615432","870625413","870625431"],"pi":"8702154639","old":31,"upper":55,"n":37,"m":3,"transcript":[["Y","000344568",0,[9]],["G","80655437",4,[1,0]],["G","40354",3,[0,0]],["G","0364354",4,[0,2]],["G","862036",3,[1,0]],["G","8203",3,[2,0]]]}
CAN=["012345678","012345687","012375648","012375684","012435678","012435687","012475638","012475683","012735648","012735684","012745638","012745683","031425678","031425687","031475628","031475682","031725648","031725684","031745628","031745682","034125678","034125687","034175628","034175682","034715628","034715682","034725681","042135678","042135687","042175638","042175683","042315678","042315687","042375681","042715638","042715683","042735681"]
def tr(s):return ''.join(A['pi'][int(x)] for x in s)
def obs(a,t):
 o,q,c=a
 if o=='Y':return (sum(x in t for x in q),)
 if o=='G':
  z=[x==y for x,y in zip(q,t)]
  return (sum(z[:c]),sum(z[c:])) if c else (sum(z),)
 if o=='R':return tuple(sum(q[i:i+l] in t for i in range(len(q)-l+1)) for l in range(len(q),1,-1))
 assert o=='L'
 d=[0]*(len(t)+1)
 for x in q:
  p=d;d=[0]
  for i,y in enumerate(t):d.append(max(d[-1],p[i+1],p[i]+(x==y)))
 return (d[-1],)
def group(C,a):
 g=defaultdict(list)
 for t in C:g[obs(a,t)].append(t)
 return g
def debit(b,M,a):
 o,q,c=a;w=len(q)
 assert o in ('Y','G','R','L') and 1<=w<=9 and q.isdigit()
 assert (1<=c<w if o=='G' and w>1 else c==0)
 return max(0,b-1-((M>>w)&1)),M|(1<<w)
def weight(t):return math.factorial(9-len(t))
D='0123456789'
C=[''.join(v) for k in range(10) for v in permutations(D.replace(str(k),''),k)]
assert (len(C),sum(map(weight,C)))==(986410,3628800)
b,M=10,0;trail=[]
for o,q,c,y in A['transcript']:
 a=(o,q,c);b,M=debit(b,M,a)
 C=[t for t in C if obs(a,t)==tuple(y)]
 trail.append([a,y,len(C),sum(map(weight,C)),b,M])
assert b==4 and M==1008 and C==A['C']==sorted(map(tr,CAN)) and all(weight(x)==1 for x in C)
# A score of zero is implemented by testing L t for the remaining candidates in lexical order.
# All targets have length nine, so a nonfull reply eliminates the tested word.
def replay(first,children):
 b1,m1=debit(b,M,first);dist={};rows=[]
 for y,S in sorted(group(C,first).items()):
  if len(S)==1 and y not in children:
   dist[S[0]]=b1;rows.append([y,S,'submit',b1]);continue
  a=children[y];b2,m2=debit(b1,m1,a);assert b2==1
  for z,B in group(S,a).items():
   for t in B:
    if len(B)==1:dist[t]=b2;continue
    bb,mm=b2,m2
    for guess in sorted(B):
     q=('L',guess,0);bb,mm=debit(bb,mm,q)
     if obs(q,t)==(9,):break
    assert guess==t and bb==0
    dist[t]=bb
  rows.append([y,S,a,sum(dist[t] for t in S)])
 assert sorted(dist)==C
 return dict(score=sum(dist.values()),hist=sorted(Counter(dist.values()).items()),first=first,branches=rows,perName=dist)
old=('L',tr('257'),0)
prior={obs(old,tr(CAN[i])):('G',tr(q),c) for i,q,c in [(0,'042145678',3),(2,'012375681',5),(14,'034745628',4)]}
oldR=replay(old,prior)
assert oldR['score']==A['old']==31
new=('G','070260063',5);assert debit(4,M,new)==(2,M)
def menu():
 for w in [1,2,3]:
  for p in product(D,repeat=w):
   q=''.join(p)
   for c in range(int(w>1),w):yield ('G',q,c)
   for o in 'LRY':yield (o,q,0)
def value(a,S):return sum(len(B)==1 for B in group(S,a).values())
newR=replay(new,{y:max(menu(),key=lambda a:value(a,S)) for y,S in group(C,new).items() if len(S)>1})
assert newR['score']==32
print(json.dumps(dict(trail=trail,priorFeasible=oldR,proposal=newR,delta=newR['score']-oldR['score']),separators=(',',':')))
