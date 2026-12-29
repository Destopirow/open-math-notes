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
rec=read('cert/signed.json');AB={};full=[]
for side,w in [('A','80655437'),('B','80655431')]:
 C=div(universe,132,w)[1,2];assert len(C)==7329
 for tag,filename in [('old','inputs/'+side+'.deploy.json'),('new','cert/'+side+'.deploy.json'),('11','cert/'+side+'.11words.json')]:
  p=read(filename);v,h=dig(C,8,{8,9},p);r=rec[side+('.11words' if tag=='11' else '.whole')];key='old'if tag=='old'else'new';assert v==r[key][0] and h==r[key+'_sha']
  bins=div(C,*p[:2]);qs=set();V=[]
  for b,y in enumerate([(3,2),(4,0),(4,1)],11):
   T=sorted(bins[y]);assert T==sorted((d/'work'/(side+str(b))).read_text().split());j=next(t for rep,t in p[2]if reply(*p[:2],rep)==y)
   AB[side,b]=T
   v,hs=dig(T,7,{7,8,9},j);V.append(v)
   if tag!='11':
    R=rec[side+str(b)];assert v==R[key][0] and hs==R[key+'_sha']
   if tag!='old':
    first=div(T,*j[:2]);second={reply(*j[:2],t):z for t,z in j[2]}
    for key2,cell in first.items():
     if len(cell)==1:assert key2 not in second;continue
     nextp=second[key2];qs.add(tuple(nextp[:2]));assert len(j[1])!=len(nextp[1]) and len(nextp[1])<=6;res=div(cell,*nextp[:2]);third={reply(*nextp[:2],t):z for t,z in nextp[2]}
     for rr,S in res.items():
      if len(S)>1:
       last=third[rr];assert len({len(j[1]),len(nextp[1]),len(last[1])})==3 and len(last[1])<=6 and len(div(S,*last[:2]))==len(S)
    assert len(second)==sum(len(x)>1 for x in first.values())
  if tag!='old':assert len(qs)==(12 if tag=='new' else 11)
  print(side,tag,V,sum(V),len(qs),h);full.append(h)
for b in (11,12,13):assert set(AB['A',b])=={t.translate(str.maketrans('127','712'))for t in AB['B',b]}
# Independent physical partition spotcheck versus stored compressed fresh catalogs and edge-padding.
import struct
rng=random.Random(6401)
for b in (11,12,13):
 T=AB['A',b];f=open(d/'work'/('A%d.cat'%b),'rb')
 for w in range(1,7):
  count,=struct.unpack('=i',f.read(4));picks=set(rng.sample(range(count),min(count,167)))
  for j in range(count):
   k,z,m,a=struct.unpack('=iiii',f.read(16));key=f.read(len(T))
   if j not in picks:continue
   q=str(z).zfill(w);v={};check=bytes(v.setdefault(reply(k,q,t),len(v)) for t in T);assert check==key and len(v)==a
   q2=q.ljust(9,'9');k2=129 if k==128 else k;v={};assert check==bytes(v.setdefault(reply(k2,q2,t),len(v)) for t in T)
 assert not f.read(1)
print('Independent author-side permutations, literal observations, exact fees, minimum-menu physical deployments, paid padding spotchecks: PASS')
