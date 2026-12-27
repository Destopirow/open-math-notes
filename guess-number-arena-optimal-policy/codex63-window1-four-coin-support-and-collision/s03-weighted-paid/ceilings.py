from itertools import permutations,product
from collections import defaultdict,Counter
import json,math,sys
A=json.load(open('atlas.json'))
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

def menu():
 for w in [1,2,3]:
  for p in product(D,repeat=w):
   q=''.join(p)
   for c in range(int(w>1),w):yield ('G',q,c)
   for o in 'LRY':yield (o,q,0)

def mass(T):return sum(map(weight,T))
def top(T):return max(map(weight,T))
def price(T,b):return max(0,(b+1)*top(T)-mass(T))
def bound(T,r,k):
 W=sorted(map(weight,T),reverse=True)
 return max(2*sum(W[:i])+sum(W[i:i+(k-i)*r]) for i in range(k+1))
def census():
 tree={};exact=defaultdict(list)
 for z in A:
  p=tree;b=10;M=0
  for o,q,c,y in z['transcript']:
   a=(o,q,c);b,M=debit(b,M,a)
   assert p.setdefault('q',a)==a
   p=p.setdefault(tuple(y),{})
  assert (b,M)==(4,1008) and not p
  p['id']=z['j']
 n=m=0
 for w in range(10):
  for d in permutations(D.replace(str(w),''),w):
   t=''.join(d);n+=1;m+=weight(t);p=tree
   while p and 'q' in p:p=p.get(obs(p['q'],t))
   if p:exact[p['id']].append(t)
 assert (n,m)==(986410,3628800)
 for z in A:assert sorted(exact[z['j']])==sorted(z['C'])
 print('verified',n,m,len(A),sum(len(z['C']) for z in A))
def ceilings():
 for z in A:
  C=z['C'];j=z['j'];old=37 if j==1896 else z['old']
  d=max(len(t)-obs(('L',t,0),u)[0] for t in C for u in C)
  r=max(len(group(C,a)) for a in menu())
  supports=len({tuple(sorted(t)) for t in C})
  y1=bound(C,r,supports)
  y2=sum(max(price(B,2),max(sum(price(U,1) for U in group(B,a).values()) for a in menu())) for B in group_support(C))
  print(j,old,r,supports,d,y1,y2,bound(C,r,d+1),flush=True)
def group_support(C):
 g=defaultdict(list)
 for t in C:g[tuple(sorted(t))].append(t)
 return g.values()
if __name__=='__main__':census();ceilings()
