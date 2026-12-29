from collections import defaultdict,Counter
from itertools import combinations,product
from functools import lru_cache
import json
from fractions import Fraction as F
S=[(t,int(w),int(y)) for t,w,y in map(str.split,open('work/world.txt'))];means=[(''.join(sorted(t)),w) for t,w,y in S]
R=[0,2,4,6,9,12,16,20,25,30]
@lru_cache(None)
def A(d,M):
 return max([1]+[R[w]*A(d-c,M|1<<w) for w in range(1,10) for c in [1+bool(M>>w&1)] if c<=d])
caps=[A(d,768) for d in range(6)]
def points(h):
 return [(F(0),0)]+[(F(1,a),h*(6-d)) for d,a in enumerate(caps)]
planes=set([F(0)])
for h in (1,2):
 for (x,y),(z,t) in combinations(points(h),2):
  if x!=z and (y-t)/(x-z)>=0:planes.add((y-t)/(x-z))
terms=[(l,*[max(y-l*x for x,y in points(h)) for h in (1,2)]) for l in planes]
@lru_cache(None)
def ku(n,h):
 bound=min(l+(n-h)*a+h*b for l,a,b in terms)
 return min(bound.numerator//bound.denominator,sum(min(n+h,k+min(k,h)) for k in caps))
import math
shell=[[0,0,0]]+[list(map(int,r.split()[1:])) for r in open('work/shell.txt')]
other=[0,2,3,4,5,7,11,15,22,30]
@lru_cache(None)
def forms(w):
 c=1+int(w>=8);b=6-c;m=768|1<<w
 ps=[[(F(0),0)]+[(F(1,A(d,m)),h*(b-d)) for d in range(b)] for h in (1,2)]
 choices={F(0)}
 for pp in ps:
  for (x,y),(z,t) in combinations(pp,2):
   v=F(y-t)/(x-z)
   if v>=0:choices.add(v)
 forms=[]
 for a in choices:
  x,y=[max(v-a*t for t,v in pp) for pp in ps]
  den=math.lcm(a.denominator,x.denominator,y.denominator)
  forms.append((int(a*den),int(x*den),int(y*den),den))
 return b,forms
@lru_cache(None)
def stepcap(n,h):
 k0=ku(n,h);o=max(0,(6+1)*(2 if h else 1)-(n+h))
 for w in range(1,10):
  b,ff=forms(w)
  def bound(r,q=0,K=0):
   best=10**9
   for a,x,y,den in ff:
    v=a*(r-q)+(n-h)*x+h*y
    if q:
     d1=b*den-x;d2=2*b*den-y;z=min(h,K);u=min(n-h,K-z)
     if d1>d2:u=min(n-h,K);z=min(h,K-u)
     v+=min(q*a,u*d1+z*d2)
    best=min(best,v//den)
   return best
  o=max(o,bound(other[w]))
  for cut in range(1,w):
   r=(cut+1)*(w-cut+1);gs=bound(r)
   if w<=7:
    for j,K in enumerate(shell[w]):
     cnt=sum(1 for l in range(cut+1) for u in range(w-cut+1) if l+u<=j)
     gs=min(gs,bound(r,cnt,K))
   o=max(o,gs)
  if o>=k0:return k0
 return min(k0,o)
def ub(groups):
 a=sum(ku(g,h) for g,h in groups)
 if a<21970:return a
 return sum(stepcap(g,h) for g,h in groups)
def simple(groups):return sum(sum(min(g+h,k+min(k,h)) for k in caps) for g,h in groups)
def by(f):
 g=defaultdict(lambda:[0,0])
 for t,w,y in S:
  a=g[f(t)];a[0]+=1;a[1]+=w-1
 return sorted(g.values())
genie=by(lambda t:''.join(sorted(t)));b0=ub(genie); print('caps',caps,'genie',genie,b0)
def summar(qs):
 return {'tested':len(qs),'excluded':sum(z[0]<21970 for z in qs),'upper_min':min(x[0] for x in qs),'upper_max':max(x[0] for x in qs),'best':min(qs),'worst':max(qs)}
def part(q,mode):
 a,b=sorted(set(q)) if len(set(q))==2 else (q[0],q[0])
 if mode=='L':
  ab=any(q[i]==a and b in q[i+1:] for i in range(len(q)));ba=any(q[i]==b and a in q[i+1:] for i in range(len(q)))
  return a,b,ab,ba
 x=sum(q[i:i+2]==a+b for i in range(len(q)-1));y=sum(q[i:i+2]==b+a for i in range(len(q)-1));return a,b,int(x>0),int(y>0),int(x==y)
@lru_cache(None)
def obskey(mode,shape):
 if mode=='L':
  a,b,ab,ba=shape
  if a==b:fn=lambda t:int(a in t)
  else:
   def fn(t):
    i=t.find(a);j=t.find(b)
    return int(i>=0 or j>=0)+int(i>=0 and j>=0 and ((i<j and ab) or (j<i and ba)))
 else:
  a,b,x,y,same=shape
  if a==b:fn=lambda t:0
  else:
   def fn(t):
    if x and a+b in t:return 1
    if y and b+a in t:return 1 if same else 2
    return 0
 return ub(by(fn))
out={'deadline_caps':caps,'inventory_genie':[genie,b0], 'genie_per_cell':[ku(n,h) for n,h in genie], 'deadline_only_genie':simple(genie),'yellow_paid_count':10**8+10**9}
for mode in ('R','L'):
 for w in (8,9):
  Q=[]
  for c in '0123456789':
   q=c*w;Q.append([obskey(mode,part(q,mode)),q])
  for a,b in combinations('0123456789',2):
   for m in range(1,2**w-1):
    q=''.join(b if m>>i&1 else a for i in range(w));Q.append([obskey(mode,part(q,mode)),q])
  out[mode+str(w)]=summar(Q);print(mode,w,out[mode+str(w)],flush=True)
print(obskey.cache_info());json.dump(out,open('work/native-bound.json','w'),separators=(',',':'))
