"""Named lower certificates. Literal substring counts and ordinary subsequence DP."""
from collections import Counter,defaultdict
import math,json,itertools
from pathlib import Path
from jobs import load
def weight(t):return math.factorial(9-len(t))
def reply(a,t):
 m,q=a.split('.')
 if m=='Y':return (sum(x in t for x in q),)
 if m=='L':
  F=[0]*(len(t)+1)
  for x in q:
   G=[0]
   for i,y in enumerate(t):G.append(F[i]+1 if x==y else max(F[i+1],G[-1]))
   F=G
  return (F[-1],)
 if m=='R':
  return tuple(sum(q[i:i+s] in t for i in range(len(q)-s+1)) for s in range(len(q),1,-1))
 assert m[0]=='G';c=int(m[1]);A=[int(i<len(t) and t[i]==v) for i,v in enumerate(q)]
 return (sum(A[:c]),sum(A[c:])) if c else (sum(A),)
def menu(w):
 for i in range(10**w):
  for m in ('Y','L','R','G0' if w==1 else 'G1')+(('G2',) if w==3 else ()):
   yield m+'.'+str(i).zfill(w)
def split(T,q):
 z=defaultdict(list)
 for t in T:z[reply(q,t)].append(t)
 return dict(sorted(z.items()))
def terminal(T,b,safe=False):
 t=max(T,key=weight);v=(b+1)*weight(t)-sum(map(weight,T))
 if v<=0 or (safe and len(T)>1):return 0,'zero'
 return v,t
def act(T,b,q,safe=False):
 S=split(T,q);A=[(r,*terminal(C,b,safe)) for r,C in S.items()]
 return sum(v for _,v,_ in A),[q,[[list(r),y] for r,_,y in A]]
def opt2(T,widths,safe=False):
 val,ans=terminal(T,2,safe)
 if len(T)==1:return val,ans
 bound=sum(map(weight,T))
 if val<bound:
  for w in widths:
   for q in menu(w):
    v,a=act(T,1,q,safe)
    if v>val:val,ans=v,a
    if val>=bound:return val,ans
 return val,ans
def ordered(T,i,j,safe=False):
 cache={};seen=set();best=-1;patterns=[]
 for q in menu(i):
  P=split(T,q);key=tuple(sorted(tuple(C) for C in P.values()))
  if key in seen:continue
  seen.add(key);val=0;A=[]
  for r,C in P.items():
   k=tuple(C)
   if k not in cache:cache[k]=opt2(C,[j],safe)
   v,a=cache[k];val+=v;A.append([list(r),a])
  patterns.append([[list(C) for C in key],q,val])
  if val>best:best,ans=val,[q,A]
 return best,ans,patterns
def trace(t,tree,b,stock):
 # Deduct cost from inventory at the actual node. zero means the lawful zero continuation.
 while type(tree)==list:
  q,cases=tree;w=len(q.split('.')[1]);assert 1<=w<=9
  b=max(0,b-(1 if w in stock else 2));stock=stock-{w}
  r=reply(q,t);a=[x for s,x in cases if tuple(s)==r];assert len(a)==1
  tree=a[0]
 return 0 if tree=='zero' else b if tree==t else -1
def record(T,tree,b,stock,v):
 rows=[[t,weight(t),trace(t,tree,b,set(stock))] for t in T]
 assert sum(w*s for t,w,s in rows)==v
 return dict(score=v,b=b,fresh=stock,tree=tree,signed=rows)
def dispatch(T,physical):
 """Find a permutation taking an inherited canonical posterior to a supplied literal one.
 No use of this function is evidence of a particular ancestor unless given its real set."""
 P=set(physical); assert len(T)==len(P)
 def signature(x,S):
  return tuple(sorted(Counter((len(t),t.find(x)) for t in S).items()))
 D='0123456789';M={a:[b for b in D if signature(a,T)==signature(b,P)] for a in D}
 def step(f,g):
  if len(f)==10:return ''.join(f[x] for x in D)
  a=min((x for x in D if x not in f),key=lambda x:len(M[x]))
  for b in M[a]:
   if b in g:continue
   f[a]=b;g.add(b)
   if Counter(''.join(f.get(x,'?') for x in t) for t in T)==Counter(''.join(x if x in g else '?' for x in t) for t in P):
    v=step(f,g)
    if v:return v
   del f[a];g.remove(b)
  return None
 return step({},set())
def rename(tree,perm):
 if type(tree)==str:return tree if tree=='zero' else ''.join(perm[int(c)] for c in tree)
 q,ar=tree;m,x=q.split('.');return [m+'.'+rename(x,perm),[[r,rename(a,perm)] for r,a in ar]]
def policy(T,q,value):
 total=0;A=[]
 for r,C in split(T,q).items():
  v,a=opt2(C,[1,2,3]);total+=v;A.append([list(r),a])
 assert total==value,(q,total,value)
 return record(T,[q,A],4,[1,2,3],total)
def details(B):
 S=[]
 for j,first,r,W in [(9398,'G1.07',(0,1),[3,1]),(7778,'L.765',(1,),[2,1]),(7778,'L.675',(1,),[2,1])]:
  T=split(B[j]['T'],first)[r];v=terminal(T,3)[0]
  assert sorted(W+[len(first.split('.')[1])])==[1,2,3]
  assert len(T)==4
  ans=[]
  for i,k,safe in [(W[0],W[1],False),(W[1],W[0],False),(W[0],W[1],True),(W[1],W[0],True)]:
   val,tree,P=ordered(T,i,k,safe)
   ans.append(dict(order=[i,k],safe=safe,partitions=P,**record(T,tree,3,W,val)))
  assert [a['score'] for a in ans]==([5,2,4,2] if j==9398 else [35,23,31,20]),[a['score'] for a in ans]
  S.append(dict(j=j,first=first,reply=list(r),names=T,stop=v,paid_cap=sum(map(weight,T)),orders=ans))
 return S
def signed(B,paths):
 seen=set()
 for f in paths:
  for x in map(str.split,open(f)):
   j=int(x[0]);value=int(x[2]);q=x[3]
   if q=='-':continue
   assert j not in seen;seen.add(j);T=B[j]['T'];l=B[j]['r'][1]
   result=policy(T,q if '.' in q else 'R.'+q,value)
   print(j,l,value,dict(Counter(s for t,w,s in result['signed'])),flush=True)
   yield dict(j=j,low=l,**result)
def dump(x):return json.dumps(x,separators=(',',':'))+'\n'
if __name__=='__main__':
 import sys
 B=load()
 if 'cells' in sys.argv:
  S=details(B);Path('examples.json').write_text(dump(S))
  for x in S:print(x['j'],x['names'],[(a['tree'][0],a['score'])for a in x['orders']])
 else:
  L=['attain.out','more.out','small.out']+sys.argv[1:]
  Path('policies.jsonl').write_text(''.join(dump(x) for x in signed(B,L)))
