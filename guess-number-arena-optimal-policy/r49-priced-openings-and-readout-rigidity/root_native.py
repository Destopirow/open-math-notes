import json,numpy as np
from collections import Counter,defaultdict
from itertools import combinations,product
from fractions import Fraction as F
from functools import lru_cache
from math import factorial
S=json.load(open('inputs/names.json'))
weights=[factorial(9-len(t))for t in S]
# alternate exact Hamming shell convolution (no edit enumeration)
shell={}
for w in range(1,8):
 n=10**w;f=np.bincount([int(t[:w])for t in S],minlength=n).reshape((10,)*w).astype(np.int32);a=np.zeros_like(f);b=np.zeros_like(f)
 for j in range(w):
  b+=a.sum(axis=j,keepdims=True,dtype=np.int32)-a
  a+=f.sum(axis=j,keepdims=True,dtype=np.int32)-f
 shell[w]=(int(f.max()),int((f+a).max()),int((f+a+b).max()))
assert shell[6]==(7,59,348) and shell[7]==(2,19,129)
assert shell=={int(z[0]):tuple(map(int,z[1:]))for z in map(str.split,open('cert/shell.txt'))}
print('Hamming shell independent:',shell,flush=True)
# Arity bound recomputed from every matching-edge pattern.
red={}
for w in range(1,10):
 red[w]=len({tuple(sorted(len(x)for x in ''.join(p).split('0') if x))for p in product('01',repeat=w-1)})
non={w:max(red[w],w+1) for w in red}; R={w:max(non[w],max((c+1)*(w-c+1)for c in range(w)))for w in red}
assert list(R.values())==[2,4,6,9,12,16,20,25,30]
@lru_cache(None)
def A(b,used):
 z=[1]
 for w in range(1,10):
  c=1+(w in used)
  if c<=b:z.append(R[w]*A(b-c,used|frozenset([w])))
 return max(z)
@lru_cache(None)
def envelopes(b,used):
 ps={h:[(F(0),0)]+[(F(1,A(d,used)),h*(b-d))for d in range(b)]for h in (1,2)}
 lam={F(0)}
 for p in ps.values():
  for (x,y),(u,v) in combinations(p,2):
   if x!=u and (y-v)/(x-u)>=0:lam.add((y-v)/(x-u))
 return [(l,max(y-l*x for x,y in ps[1]),max(y-l*x for x,y in ps[2]))for l in lam]
used=frozenset([8,9])
@lru_cache(None)
def cell(n1,n2):
 return int(min(l+n1*a+n2*b for l,a,b in envelopes(6,used)))
gen=defaultdict(Counter)
for t,h in zip(S,weights):gen[frozenset(t)][h]+=1
assert sorted(cell(v[1],v[2])for v in gen.values())==[837]*3+[17493]
print('independent inventory upper 20004',flush=True)
@lru_cache(None)
def step(n1,n2):
 cap=cell(n1,n2);stop=max(0,7*(2 if n2 else 1)-n1-2*n2);ub=stop
 for w in range(1,10):
  b=6-(1+(w in used)); E=envelopes(b,used|frozenset([w]))
  def one(r,q=0,k=0):
   bounds=[]
   for l,u,v in E:
    # choose K largest nonnegative residuals; count actual free terms once.
    residuals=sorted([(b-u,n1),(2*b-v,n2)],reverse=True); remaining=k; bonus=F(0)
    for residual,num in residuals:
     use=min(remaining,num);bonus+=use*residual;remaining-=use
    bounds.append((r-q)*l+n1*u+n2*v+min(q*l,bonus))
   return int(min(bounds))
  ub=max(ub,one(non[w]))
  for c in range(1,w):
   r=(c+1)*(w-c+1);vals=[one(r)]
   if w<=7:
    for j,k in enumerate(shell[w]):
     q=sum(a+b<=j for a in range(c+1)for b in range(w-c+1));vals.append(one(r,q,k))
   ub=max(ub,min(vals))
  if ub>=cap:return cap
 return min(ub,cap)
@lru_cache(None)
def upper(groups):
 s=sum(cell(*g)for g in groups)
 return s if s<21970 else sum(step(*g)for g in groups)
def partition(keys):
 d=defaultdict(Counter)
 for key,h in zip(keys,weights):d[key][h]+=1
 return tuple(sorted((v[1],v[2])for v in d.values()))
# direct per-target adjacent memberships, count physical spellings grouped by the actual weighted partition multiset.
ed={a+b:np.array([a+b in t for t in S],dtype=np.int8) for a,b in product('0123456789',repeat=2)}
pres={a:np.array([a in t for t in S],dtype=np.int8)for a in '0123456789'}
order={a+b:np.array([a in t and b in t and t.index(a)<t.index(b)for t in S],dtype=np.int8)for a,b in product('0123456789',repeat=2)}
for mode in ('R','L'):
 for w in (8,9):
  hist=Counter(); cache={}
  for a,b in combinations('0123456789',2):
   for bits in product((a,b),repeat=w):
    if len(set(bits))<2:continue
    q=''.join(bits)
    if mode=='R':
     ab=q.count(a+b);ba=q.count(b+a);shape=(a,b,ab>0,ba>0,ab==ba)
     if shape not in cache:cache[shape]=upper(partition((ab>0)*ed[a+b]+(ba>0)*ed[b+a]*(1 if ab==ba else 2))) # zero/nonzero/equal
    else:
     ab=q.find(a)<q.rfind(b);ba=q.find(b)<q.rfind(a);shape=(a,b,ab,ba)
     if shape not in cache:cache[shape]=upper(partition((pres[a]|pres[b]) + ab*order[a+b] + ba*order[b+a]))
    hist[cache[shape]]+=1
  for a in '0123456789':hist[upper(partition(ed[a+a] if mode=='R' else pres[a]))]+=1
  ref=json.load(open('cert/native-bound.json'))[mode+str(w)]
  # Exact red arities (not weakened) may only strengthen upper; compare certified threshold.
  print(mode,w,sum(hist.values()),sum(n for u,n in hist.items()if u<21970),min(hist),max(hist),flush=True)
  assert sum(hist.values())==ref['tested'] and sum(n for u,n in hist.items()if u<21970)>=ref['excluded'] and max(hist)<=ref['upper_max']
