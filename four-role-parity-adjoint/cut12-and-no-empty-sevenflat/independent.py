import numpy as np,json,itertools as it,collections as C,functools as ft
D=json.load(open('results.json'));I=json.load(open('index.json'));FLOAT=json.load(open('floating.json'));RCH=json.load(open('role-charts.json'))
def par(x):return x.bit_count()%2
def basis_add(S,x):
 if x in S:return False
 S.update(y^x for y in list(S));return True
@ft.lru_cache(None)
def gl(t):
 def go(v):
  if len(v)==2**t:yield v;return
  for z in range(1,2**t):
   if z not in v:yield from go(v+[x^z for x in v])
 return np.array(list(go([0])),dtype=np.int16)
def bins(V):
 P={};R=[]
 for i,v in enumerate(V):
  h=v|256;m=1<<i
  while h:
   k=h.bit_length()-1
   if k not in P:P[k]=(h,m);break
   j,z=P[k];h^=j;m^=z
  if not h:R.append(m)
 return tuple(sum(((z>>i)&1)<<j for j,z in enumerate(R)) for i in range(len(V)))
def counts(B,t):return tuple(B.count(i) for i in range(2**t))
@ft.lru_cache(None)
def can(n):
 t=(len(n)-1).bit_length()
 M=gl(t);a=np.asarray(n,dtype=np.uint64);v=(a[M]<<np.arange(0,4*len(n),4,dtype=np.uint64)).sum(1,dtype=np.uint64);k=v.min()
 return int(k),M[v==k]
def mkey(B,mask,t):
 n=counts(B,t);k,M=can(n);b=np.asarray([sum((mask>>j)&1 for j,x in enumerate(B) if x==i) for i in range(len(n))],dtype=np.uint64)
 v=(b[M]<<np.arange(0,4*len(n),4,dtype=np.uint64)).sum(1,dtype=np.uint64);return k,int(v.min())
def recover(n):
 t=(len(n)-1).bit_length();B=[i for i,c in enumerate(n) for _ in range(c)];D=[sum(((b>>j)&1)<<i for i,b in enumerate(B)) for j in range(t)]
 S={0:0}
 for z in D:S.update({x^z:y for x,y in list(S.items())})
 y=1
 for i in range(1,len(B)):
  z=1^(1<<i)
  if z not in S:S.update({x^z:v^y for x,v in list(S.items())});y*=2
 return [S[1^(1<<i)] for i in range(len(B))]
def compositions(m,n):
 if n==1:yield (m,);return
 for a in range(m+1):
  for b in compositions(m-a,n-1):yield (a,)+b
# direct binary dependency count (no author color refinement) on rank8; quotient physical contractions for rank7
shape8={};raw=0
for n in compositions(12,8):
 if any((w:=sum(n[i] for i in range(8) if par(i&h)))<4 or w%2 for h in range(1,8)):continue
 raw+=1;k,_=can(n)
 if k not in shape8:shape8[k]=recover(n)
assert len(shape8)==45
shape7=set();pc=0
for V in shape8.values():
 assert len(set(V))==12
 for y in range(1,256):
  # physical quotient representatives, not author delete coordinate
  W=[min(v,v^y) for v in V]
  if len(set(W))<12:continue
  pc+=1;shape7.add(can(counts(bins(W),4))[0])
assert len(shape7)==80 and pc==8777
print('independent full GL census',raw,'rank8',len(shape8),'contractions',45*255,pc,'rank7',len(shape7),flush=True)
masks=[sum(1<<j for j in ix) for w in (1,2,4,5) for ix in it.combinations(range(12),w)]
found={7:set(),8:set()}
for g in I:
 r=g['r'];t=11-r;V=g['V'];B=bins(V);n=counts(B,t);K,Ms=can(n);assert K not in found[r];found[r].add(K)
 # full signed key coverage on actual complete physical masks (the manifest provides only ordering)
 universe={mkey(B,m,t) for m in masks}
 marked={mkey(B,a[0],t) for a in g['M']};assert universe==marked and len(marked)==len(g['M'])
assert found[7]==shape7 and found[8]==set(shape8)
print('all physical signed marks',sum(len(g['M']) for g in I),flush=True)
# direct actual frequency chart, reversed phase gauge, quotient reps.
C256=np.array([[1-2*par(x&k) for x in range(256)] for k in range(256)],dtype=np.int16)
@ft.lru_cache(None)
def plane(a,b,c):
 ker={0,a,b,a^b};assert len(ker)==4
 X=[k for k in range(256) if par(k&a)+2*par(k&b)==c]
 PR=tuple(min(x^y for y in ker) for x in range(256)); reps=np.array(sorted(set(PR)));assert len(X)==len(reps)==64
 idx={x:i for i,x in enumerate(reps)};pj=np.array([idx[z] for z in PR])
 diff=np.array([[idx[min(int(x^y)^k for k in ker)] for y in reps] for x in reps])
 return X,reps,pj,diff
def spec(V,m):
 ss=np.array([(-1 if m>>j&1 else 1) for j in range(len(V))],dtype=np.int16)
 return ss, C256[:,V]@ss
def inverse(F,a,b,c,q=None):
 X,reps,pj,diff=plane(a,b,c)
 z=[k for k in X if F[k]%3==0 or (q is not None and k==0)]
 if not z:return None
 anchor=0 if q is not None else max(z);z=[x^anchor for x in z]
 S={0};fixed=[0];free=[]
 for x in sorted(z,reverse=True):
  if x==0:continue
  (fixed if basis_add(S,x) else free).append(x)
 sg=1 if q is None or (2*q-29)%3==1 else -1
 off=C256[fixed][:,reps].sum(0,dtype=np.int16)*sg;mat=C256[free][:,reps]*sg
 n=2**len(free)
 return n,len(z),off,mat,pj,diff
def batches(z):
 n,_,off,mat,*_=z
 for lo in range(0,n,2048):
  bits=(np.arange(lo,min(n,lo+2048),dtype=np.int32)[:,None]>>np.arange(len(mat),dtype=np.int32))&1
  yield (off+(1-2*bits).astype(np.int16)@mat)%3 if len(mat) else np.broadcast_to(off%3,(1,64))
# Verify each manifest sign gauge on the actual points and each listed root condition independently.
survive=[];stats=C.Counter();histor=C.Counter();fmin=C.Counter();fsizes=C.Counter()
for i,g in enumerate(I):
 V=g['V'];r=g['r'];M=g['M'];by={}
 for m,f,h,sg in M:
  assert all(((m^f)>>j&1)==(par(v&h)^sg) for j,v in enumerate(V))
  by.setdefault(f,set()).update([h,h^128] if r==7 else [h])
 assert set(by)==set(f for f,H in g['X'])
 for j,(f,H) in enumerate(g['X']):
  assert set(H)==by[f];_,F=spec(V,f);assert all(F[h]%3 for h in H)
  stats['roots']+=len(H);H=set(H)
  for a,b,c in FLOAT[i][j]:
   Z=inverse(F,a,b,c);assert Z is not None
   mn=min(int((t!=0).sum(1).min()) for t in batches(Z));assert mn>=30
   stats['floating']+=1;stats['floatph']+=Z[0];fmin[mn]+=1;fsizes[Z[1]]+=1
   H={h for h in H if par(h&a)+2*par(h&b)==c}
  by[f]=H;stats['left'+str(r)]+=len(H)
 for j,(m,f,h,sg) in enumerate(M):
  if h in by[f]:survive.append((i,j));histor[r]+=1
assert survive==[(i,j) for i,j,_ in RCH]
assert dict((str(k),v) for k,v in fmin.items())==D['floating']['minima']
assert dict((str(k),v) for k,v in fsizes.items())==D['floating']['spectralSizes']
print('float independent',dict(stats),dict(histor),flush=True)
def roles(w):
 out=[]
 for P in (13,16):
  for p in (w,12-w):
   c=P-p;d=29-c;e0=p*c+(12-p)*d+2*(p*d+(12-p)*c)-512
   if min(c,d)>=0 and (2*p-12)%3 and e0>=0 and e0%3==0 and e0<=P*(41-P)-202:out.append([P,p,c if p>6 else d,e0//3])
 return out
assert [roles(w) for w in (1,2,4,5)]==D['roles']
tot={};fail=[];K=0
for i,j,W in RCH:
 g=I[i];V=g['V'];m=g['M'][j][0];s,F=spec(V,m);wt=m.bit_count()
 # actual fine pair residues for all physical shifts
 fpair=C.Counter()
 for a,b in it.combinations(range(12),2):fpair[V[a]^V[b]]+=int(s[a]*s[b])
 for (P,p,q,e),w in zip(roles(wt),W):
  if w=='K':assert (P,p,e)==(16,4,0);K+=1;continue
  a,b=w;Z=inverse(F,a,b,0,q);n,_,_,_,pj,diff=Z
  counts=C.Counter();fine=np.zeros((2,64),dtype=int)
  for y in range(1,256):
   z=(-1-fpair[y])%3
   if z:fine[z-1,pj[y]]+=1
  SP=pj[V];pos=SP[s==1];neg=SP[s==-1]
  for T in batches(Z):
   t=(T!=0).sum(1);A=(T==1).sum(1);B=(T==2).sum(1);good=t<=29;counts['supp']+=int(good.sum())
   cg=good&(2*A+B<=29+q)&(A+2*B<=58-q);counts['col']+=int(cg.sum())
   for tr in T[cg]:
    aa=int((tr==1).sum());bb=int((tr==2).sum());G=(29+q-2*aa-bb)//3;J=(58-q-aa-2*bb)//3;assert 3*G==29+q-2*aa-bb and 3*J==58-q-aa-2*bb
    # complete physical cross differences, retaining true projected multiplicities
    val=tr[diff[:,SP]];ww=np.where(val==0,0,np.where((val==1)==(s==1),1,2)).sum(1)
    assert np.all((ww-8)%3==0)
    os=np.maximum(0,(ww-8)//3).sum()
    if os>e:continue
    counts['os']+=1
    delta=np.maximum(0,(8-ww)//3).sum();D0=ww<8
    capneg=int(D0[diff[:,neg]].sum(1).max());cappos=int(D0[diff[:,pos]].sum(1).max())
    if delta>G*capneg+J*cappos:continue
    counts['reg']+=1
    # fine physical residues and coarse trit pair costs share each physical quotient fibre
    pair=np.zeros((2,64),dtype=int);occ=np.flatnonzero(tr)
    for l,r in it.combinations(occ,2):pair[int(tr[l]!=tr[r]),diff[l,r]]+=1
    budgets=[];op=q*(29-q);same=406-op
    for sc,oc in ((1,2),(2,1),(1,1)):
     need=int(np.maximum(sc*pair[0]+oc*pair[1],sc*fine[0]+oc*fine[1]).sum());cap=sc*same+oc*op
     if need>cap:budgets.append([sc,oc,need,cap])
    assert budgets
    fail.append((i,j,P,p,q,budgets));counts['width']+=1
  stage=next(c for c in ('supp','col','os','reg','width','pair') if not counts[c]);v=tot.setdefault(stage,C.Counter());v.update(counts);v['n']+=1;v['ph']+=n
for k,v in D['rooted'].items():assert all(tot[k][a]==b for a,b in v.items()),(k,tot[k],v)
assert K==576
assert [(i,j,P,p,q,b) for i,j,P,p,q,b in fail]==[(g['i'],g['j'],g['P'],g['p'],g['q'],g['fineFailures']) for g in D['pairFailures']]
print('rooted reverse phase all charts',tot,'old span',K,'fine physical',fail,flush=True)
# Independent full actual sign systems: choose affine basis in reverse point order and evaluate directly.
for n in (13,14):
 clouds=json.load(open('clouds%d.json'%n));hist=C.Counter();witness=[]
 for j,V in enumerate(clouds):
  S={0};free=[]
  for k in reversed(range(n)):
   if not basis_add(S,128|V[k]):free.append(k)
  assert len(S)==256
  mat=C256[:128,V];off=mat.sum(1)
  bits=(np.arange(2**len(free))[:,None]>>np.arange(len(free)))&1
  y=off[None,:]-2*bits@mat[:,free].T
  h=(y%3!=0).sum(1);hist.update(map(int,h))
  for mask in np.flatnonzero(h=={13:53,14:43}[n]):witness.append((j,int(mask)))
 rec=D['threeClouds']['clouds'][n-13]
 assert dict((str(k),v) for k,v in hist.items())==rec['hist'] and len(witness)==1 and witness[0][0]==rec['example']['index']
 print('reverse affine signs',n,len(clouds),sum(hist.values()),min(hist),witness,flush=True)
