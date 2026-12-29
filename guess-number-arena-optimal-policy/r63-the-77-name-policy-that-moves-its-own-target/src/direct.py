"""Separate author-side literal audit; deliberately imports no shared scorer, catalog or target generator."""
import itertools, math, collections, hashlib, json, random
from pathlib import Path
d=Path(__file__).resolve().parents[1]
def read(p):return json.loads((d/p).read_text())
def reply(k,w,t):
 if k<137:
  c=k-128
  assert (len(w)==1 and c==0) or 1<=c<len(w)
  return sum(w[i]==t[i] for i in range(min(c,len(t)))),sum(w[i]==t[i] for i in range(c,min(len(w),len(t))))
 if k==137:return sum(1 for d in w if d in set(t))
 if k==139:
  return tuple(sum(w[i:i+n] in t for i in range(len(w)+1-n)) for n in range(2,len(w)+1))
 # Longest strictly increasing subsequence on indices in the injective target, not the witness engine algorithm.
 import bisect
 a=[]
 for x in w:
  if x not in t:continue
  v=t.index(x);i=bisect.bisect_left(a,v)
  if i==len(a):a.append(v)
  else:a[i]=v
 return len(a)
def div(X,k,q):
 g={}
 for t in X:g.setdefault(reply(k,q,t),[]).append(t)
 return g
def weight(t):return math.factorial(9-len(t))
def settle(X,b,used,P):
 if not P:
  g=min(X,key=lambda t:(-weight(t),t))
  yes=(b+1)*weight(g)>sum(weight(x) for x in X)
  return {t:(b if t==g else -1) if yes else 0 for t in X}
 k,w,cs=P;sub=div(X,k,w);kids={}
 for rep,p in cs:
  assert rep in X
  o=reply(k,w,rep);assert o not in kids;kids[o]=p
 pay=1+int(len(w)in used);assert pay<=b
 return {t:s for o,S in sub.items()for t,s in settle(S,b-pay,used|{len(w)},kids.get(o)).items()}
def dig(X,b,stock,p):
 a=settle(X,b,stock,p);return sum(weight(t)*s for t,s in a.items()),hashlib.sha256(''.join(f'{t} {weight(t)} {a[t]}\n'for t in sorted(a)).encode()).hexdigest()
alphabet='0123456789'; universe=[];hist=collections.Counter()
for n in range(1,10):
 for seq in itertools.permutations(alphabet.replace(str(n),''),n):
  t=''.join(seq);hist[n]+=1
  if set('034568')<=set(t):universe.append(t)
# n=0 gives the empty target, absent after the observed full-membership answer.
assert sum(hist.values())+1==986410 and sum(math.factorial(9-i)*m for i,m in hist.items())+math.factorial(9)==3628800 and len(universe)==378000
native=read('cert/native.json');o={}
for side,w in [('A','80655437'),('B','80655431')]:
 C=div(universe,132,w)[1,2];assert len(C)==7329
 for name,file in [('old','inputs/'+side+'.deploy.json'),('new','cert/'+side+'.deploy.json')]:
  M={8,9};p=read(file);v,h=dig(C,8,M,p);n=native[side+'.deploy'];assert n[name][0]==v and h==n['ledger' if name=='new'else'old_ledger']
  S=C;b=8;trace=[]
  for r in [(1,1),(0,0),(0,0)]:
   k,x,ch=p;pay=1+(len(x)in M);trace.append([k,x,r,b,pay]);M=M|{len(x)};b-=pay;dst=div(S,k,x)[r];p=next(v for t,v in ch if reply(k,x,t)==r);S=dst
  assert len(S)==77 and b==5 and M=={4,6,7,8,9}
  s,h=dig(S,b,M,p);assert h==native[side+'.77']['ledger' if name=='new'else'old_ledger'];o[side,name]=[s,trace,p[:2]]
  if side=='B' and name=='old':B=S
assert o['A','new'][0]==o['B','new'][0]==156
assert min(reply(138,t,v)for t in B for v in B)==4
root=read('inputs/split.json');br=div(universe,132,'80655431')[1,2]
p=read('inputs/B.deploy.json')
for rr in [(1,1),(0,0)]:
 k,x,ch=p;br=div(br,k,x)[rr];p=next(v for t,v in ch if reply(k,x,t)==rr)
assert len(br)==375 and set(div(br,*root[:2])[(0,0)])==set(B)
for f,expect in [('inputs/split.json',735),('cert/split.deploy.json',742)]:
 assert dig(br,6,{6,7,8,9},read(f))[0]==expect
# Independently check pad-9 partition equivalence and run encoding; 17 hard tests plus reproducible random strings.
rng=random.Random(6337);words=['131313131','000000000','60448','253187425','042576318','999999999','9']+[''.join(rng.choices(alphabet,k=rng.randrange(1,10)))for _ in range(200)]
def part(labels):return [tuple(v)for v in sorted(labels.values(),key=lambda x:x[0])]
for w in words:
 x=w.ljust(9,'9')
 for k in [138,139]+list(range(129,128+len(w)))+([128]if len(w)==1 else []):
  k2=129 if k==128 else k
  assert part(div(B,k,w))==part(div(B,k2,x))
 for t in B:
  a=reply(139,w,t);edges=[w[i:i+2]in t for i in range(len(w)-1)];runs=[];z=0
  for e in edges+[False]:
   if e:z+=1
   elif z:runs.append(z);z=0
  h=tuple(sum(max(0,n+2-j) for n in runs) for j in range(2,len(w)+1))
  assert a==h
for (s,n),m in o.items():print(s,n,m)
print('Anchor: original known-target 10; first width9→9 (post-opening d=0); fresh width8→8; immediately repeating opening width9 from 9→7; G7→7 then G6→6 then G4→5 then G5→4; fresh width3→3 or repeated width9→2 from 4.')
print('Literal replay of all four signed 7,329-name ledgers, both 375 trees, actual 77, native credit anchor, LCS diameter, and RED/run and pad-9 tests: PASS.')
