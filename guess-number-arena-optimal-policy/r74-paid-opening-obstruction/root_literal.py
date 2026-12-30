import itertools, json, math, hashlib, collections, pathlib
D=pathlib.Path(__file__).parent
def f(k,q,t):
 if k<137:
  c=k-128
  m=[a==b for a,b in zip(q,t)]
  return sum(m[:c]),sum(m[c:])
 if k==137:return sum(x in t for x in q)
 if k==138:
  # Distinct target symbols: LIS on emitted target positions.
  import bisect
  row=[]
  for x in q:
   if x not in t:continue
   p=t.index(x);i=bisect.bisect_left(row,p)
   if i==len(row):row.append(p)
   else:row[i]=p
  return len(row)
 assert k==139
 return tuple(sum(q[i:i+w] in t for i in range(len(q)-w+1)) for w in range(len(q),1,-1))
def w(t):return math.factorial(9-len(t))
def propagate(P,C,b,used):
 if P is None:
  t=min(C,key=lambda x:(-w(x),x));return {x:(b if x==t else -1) if (b+1)*w(t)>sum(map(w,C)) else 0 for x in C}
 k,q,branches=P
 b-=1+(len(q) in used);assert b>=0
 by=collections.defaultdict(list)
 for t in C:by[f(k,q,t)].append(t)
 B={}
 for t,node in branches:
  assert t in C
  r=f(k,q,t);assert r not in B;B[r]=node
 return {t:value for r,T in by.items() for t,value in propagate(B.get(r),T,b,used|{len(q)}).items()}
A=[];n=W=Y=0
for l in range(10):
 for p in itertools.permutations('0123456789'.replace(str(l),''),l):
  t=''.join(p);n+=1;W+=w(t)
  if f(137,'000344568',t)==9:
   Y+=1
   if f(132,'80655437',t)==(1,2):A.append(t)
assert (n,W,Y,len(A))==(986410,3628800,378000,7329)
def load(p):return json.loads((D/p).read_text())
def stats(v):return [sum(w(t)*s for t,s in v.items()),sum(s>0 for s in v.values()),sum(s<0 for s in v.values()),sum(s==0 for s in v.values())]
a,b,c,d=[propagate(load(p),A,8,{8,9}) for p in ('inputs/A.native.json','inputs/A.rescue.json','inputs/A.guaranteed.json','cert/A.guaranteed.json')]
assert list(map(stats,[a,b,c,d]))==[[22063,7325,1,3],[22062,7326,0,3],[21975,7329,0,0],[21983,7329,0,0]]
C=[t for t in A if f(133,'8016513',t)==(1,1) and f(131,'815164',t)==(0,0)]
N=[t for t in C if f(130,'4860',t)==(0,1)]
assert len(C)==375 and len(N)==129
v=propagate(load('inputs/375.new.json'),C,6,{6,7,8,9})
assert stats(v)==[705,375,0,0] and sum(w(t)*c[t] for t in C)==697
assert all(d[t]==v.get(t,c[t]) for t in A)
digest=hashlib.sha256(''.join(f'{t} {w(t)} {s}\n' for t,s in sorted(d.items())).encode()).hexdigest()
assert digest=='cdb1b12526c8b4908eff5b8bc54b34398aae08b13d4663df81c1229b9eae4173'
assert len([t for t in N if len(t)==9])==120 and all(set(t)==set('012345678') for t in N if len(t)==9)
print('Root distinct physical feedback (LIS instead of DP);',n,'all names,',len(A),'A names, four literal trees',list(map(stats,[a,b,c,d])))
print('375 ancestor: 697 -> 705; 6954 exterior unchanged; actual 129/5 coin board; 120 length-nine targets same alphabet; digest',digest)
pathlib.Path(__file__).with_name('root-129.txt').write_text('\n'.join(sorted(N))+'\n')
