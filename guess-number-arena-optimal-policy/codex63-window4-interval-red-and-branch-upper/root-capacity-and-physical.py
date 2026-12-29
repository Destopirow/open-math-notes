from pathlib import Path
from collections import Counter
import random, itertools, math
p=Path(__file__).parent
def f(r,s): return 0 if s==0 else max(3-s,s if s<=r else r-1)
def b(r,k,n):
 if not n:return 0
 if n<=k:return 2*n
 if r==1:return 2*(k-1)+(n==k+1)
 if n>k*r:return k*r-1
 return n+k-math.ceil((n-k)/(r-1))
# Independent unconstrained occupancy recurrence on the entire actual numeric range.
N=129; count=0
for r in range(1,21):
 dp=[0]+[-10**6]*N
 ff=[f(r,s) for s in range(N+1)]
 for k in range(1,31):
  dp=[max(dp[n-s]+ff[s] for s in range(n+1)) for n in range(N+1)]
  assert dp==[b(r,k,n) for n in range(N+1)],(r,k)
  count+=N+1
print('capacity DP pass',count,flush=True)
def lcs(q,t):
 x=[0]*(len(t)+1)
 for c in q:
  z=[0]
  for i,d in enumerate(t,1):z.append(max(z[-1],x[i],x[i-1]+(c==d)))
  x=z
 return x[-1]
def rr(q,t):return tuple(sum(q[i:i+k] in t for i in range(len(q)-k+1)) for k in range(2,len(q)+1))
def gg(q,t,c):return sum(a==d for a,d in zip(q[:c],t[:c])),sum(a==d for a,d in zip(q[c:],t[c:]))
def yy(q,t):return sum(c in t for c in q)
def partition(words,fun,heavy):
 all=Counter(map(fun,words));hi=Counter(map(fun,words[:heavy]));return all,hi
def weight(t):return math.factorial(9-len(t))
rng=random.Random(718204)
checked=0
for pre in ('','wide-'):
 def rows(s):return {int(x[0]):x for x in map(str.split,(p/(pre+s+'.txt')).read_text().splitlines())}
 rim=rows('rim');grid=rows('grid');branch=rows('branch')
 for raw in (p/('wide.txt' if pre else 'states.txt')).read_text().splitlines():
  x=raw.split();J=int(x[0]);m=int(branch[J][1]);names=sorted(x[14:],key=weight,reverse=True);base=weight(names[-1]);extra=weight(names[0])-base;heavy=sum(weight(t)>base for t in names);n=len(names)
  assert all(len(set(t))==len(t) for t in names) and len(set(names))==n
  r,u=map(int,x[8:10]);R=list(map(int,branch[J][4:7]));S=list(map(int,branch[J][7:10]));K,H=map(int,branch[J][2:4]);best=list(map(int,branch[J][10:13]))
  assert r>=max(R) or m>3; assert u>=max(S) or m>3
  for k in range(8):
   q=''.join(str(rng.randrange(10)) for _ in range(9))
   for mode in ('R','G'):
    c=rng.randrange(1,9)
    fun=(lambda t:rr(q,t)) if mode=='R' else (lambda t:gg(q,t,c))
    a,h=partition(names,fun,heavy)
    val=base*sum(f(r,s) for s in a.values())+extra*sum(f(u,s) for s in h.values())
    if mode=='R':assert val<=int(rim[J][3]) and len(a)<=int(rim[J][4]) and len(h)<=int(rim[J][5]),(J,mode,q,val)
    else:
     g=grid[J]
     assert val<=int(g[1] if len(g)>2 else x[7]),(J,mode,q,c,val)
    checked+=1
  for idx,w in enumerate((1,2,m)):
   e=(idx+1)%3;g=(idx+2)%3
   for k in range(10):
    q=''.join(str(rng.randrange(10)) for _ in range(w))
    for fun in (lambda t: yy(q,t),lambda t:lcs(q,t),lambda t:rr(q,t),lambda t:gg(q,t,rng_c)):
     rng_c=rng.randrange(1,max(2,w))
     a,h=partition(names,fun,heavy)
     assert len(a)<=R[idx] and len(h)<=S[idx],(J,w,q,len(a),len(h))
     out=0
     for v,s in a.items():
      t=h.get(v,0)
      hold=4*(base+(extra if t else 0))-base*s-extra*t
      single=lambda k,s:s if s<=k else k-1
      cash=base*single(K,s)+extra*single(H,t)
      out+=max(hold,cash,base*b(R[g],R[e],s)+extra*b(S[g],S[e],t),base*b(R[e],R[g],s)+extra*b(S[e],S[g],t))
     assert out<=best[idx],(J,w,q,out,best[idx])
     checked+=1
print('independent physical reply sample pass',checked,flush=True)
