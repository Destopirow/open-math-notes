import itertools as it,collections as C,functools as ft,json,numpy as np
D=json.load(open('results.json'));G=json.load(open('rank8-13.json'));H=json.load(open('rank7-13.json'));F=json.load(open('floating-0.json'))+json.load(open('floating-88.json'));SC=json.load(open('singleton-charts.json'));OLD=json.load(open('prior-singleton.json'))
def par(x): return int(x).bit_count()%2
def add(S,x):
 if x in S:return False
 S.update(y^x for y in list(S));return True
def bins(V):
 piv={};R=[]
 for i,v in enumerate(V):
  q=v|256;m=1<<i
  for j in sorted(piv,reverse=True):
   if q>>j&1:a,b=piv[j];q^=a;m^=b
  if q:piv[q.bit_length()-1]=(q,m)
  else:R.append(m)
 return [sum((int(m>>i&1)<<j) for j,m in enumerate(R)) for i in range(len(V))]
def count(B,t):return tuple(B.count(i) for i in range(1<<t))
@ft.lru_cache(None)
def gl(t):
 def go(a):
  if len(a)==1<<t:yield a;return
  for j in range(1,1<<t):
   if j not in a:yield from go(a+[z^j for z in a])
 return np.asarray(list(go([0])),dtype=np.int16)
@ft.lru_cache(None)
def can(n):
 t=(len(n)-1).bit_length();M=gl(t);a=np.asarray(n,dtype=np.uint64)
 z=(a[M]<<np.arange(0,4*len(n),4,dtype=np.uint64)).sum(1,dtype=np.uint64);v=z.min()
 return int(v),M[z==v]
def aut(n):
 # Independently enumerate count-preserving linear maps using physical basis in descending multiplicity.
 t=(len(n)-1).bit_length();source=[0]
 for x in sorted(range(1,1<<t),key=lambda i:(-n[i],i)):
  if x not in source:source += [z^x for z in source]
 inv={v:i for i,v in enumerate(source)}
 maps=[]
 def rec(a):
  if len(a)==len(n):maps.append(tuple(a[inv[i]] for i in range(len(n))));return
  for j in range(1,len(n)):
   if j not in a and all(n[source[len(a)+k]]==n[j^v] for k,v in enumerate(a)):rec(a+[v^j for v in a])
 rec([0]);assert maps;return maps
def recover(n):
 t=(len(n)-1).bit_length();B=[i for i,c in enumerate(n) for _ in range(c)];R=[sum(((b>>j)&1)<<i for i,b in enumerate(B)) for j in range(t)];S={0:0}
 for z in R:S.update({x^z:y for x,y in list(S.items())})
 y=1
 for i in range(1,len(B)):
  z=1^(1<<i)
  if z not in S:S.update({x^z:v^y for x,v in list(S.items())});y*=2
 return [S[1^(1<<i)] for i in range(len(B))]
def compositions(m,n):
 if n==1:yield(m,);return
 for a in range(m+1):
  for b in compositions(m-a,n-1):yield(a,)+b
parents={}
for n in compositions(12,8):
 if any((w:=sum(n[j] for j in range(8) if par(j&h)))<4 or w%2 for h in range(1,8)):continue
 parents.setdefault(can(n)[0],recover(n))
assert len(parents)==45
shapes=set();raw=set()
for V in parents.values():
 for x in range(256):
  if x in V:continue
  n=count(bins(V+[x]),4);raw.add(n);shapes.add(can(n)[0])
assert len(shapes)==176 and shapes=={can(count(bins(v),4))[0] for v in G}
print('direct full GL4 geometry',len(parents),len(raw),len(shapes),flush=True)
def marks(B,n,weights):
 # first actual numeric mask per orbit, independent actual GL enumeration
 A=aut(n);seen=set();res=[]
 for m in range(1<<len(B)):
  if m.bit_count() not in weights:continue
  cc=[0]*len(n)
  for j,b in enumerate(B):
   if m>>j&1:cc[b]+=1
  if tuple(cc) in seen:continue
  res.append(m);seen.update(tuple(cc[i] for i in p) for p in A)
 return res
C256=np.array([[1-2*par(x&k) for x in range(256)] for k in range(256)],dtype=np.int16)
@ft.lru_cache(None)
def plane(a,b,c,d):
 ker=[0,a,b,a^b];N=1<<d
 X=[k for k in range(N) if par(k&a)+2*par(k&b)==c]
 PR=[min(x^y for y in ker) for x in range(N)];reps=np.array(sorted(set(PR)));idx={x:i for i,x in enumerate(reps)};pj=np.array([idx[z] for z in PR]);diff=np.array([[idx[min(int(x^y)^k for k in ker)] for y in reps] for x in reps])
 return X,reps,pj,diff
def spec(V,m,pos=False):
 s=np.array([1 if bool(m>>j&1)==pos else -1 for j in range(len(V))],dtype=np.int16)
 return s,C256[:,V]@s
def floating(S,a,b,c,root=None):
 X,reps,*_=plane(a,b,c,8);Z=[x for x in X if not S[x]%3 or x==root];assert Z
 shift=max(Z);Z=[x^shift for x in Z];basis={0};fixed=[0];free=[]
 for x in sorted(set(Z)-{0},reverse=True):(fixed if add(basis,x) else free).append(x)
 off=C256[fixed][:,reps].sum(0,dtype=np.int16);mat=C256[free][:,reps]
 n=1<<len(free);mn=64
 for lo in range(0,n,1024):
  bits=(np.arange(lo,min(n,lo+1024))[:,None]>>np.arange(len(free)))&1
  values=off+(1-2*bits).astype(np.int16)@mat
  mn=min(mn,int((values%3!=0).sum(1).min()))
 return n,mn,len(Z)
st=C.Counter();surv=[];fm=C.Counter();zm=C.Counter();markcount=C.Counter()
for i,V in enumerate(G):
 B=bins(V);n=count(B,4);M=marks(B,n,(0,1,3,4,6));markcount.update(m.bit_count() for m in M)
 # Independent explicit truth table of all linearly affine signs. Determine forward information bits by span.
 bas=set([0]);idx=[]
 for j,v in enumerate(V):
  if add(bas,v|256):idx.append(j)
 assert len(idx)==9
 A={}
 for h in range(512):
  v=sum((par((x|256)&h)<<j) for j,x in enumerate(V));key=sum((v>>j&1)<<k for k,j in enumerate(idx));assert key not in A;A[key]=(v,h&255)
 by={}
 for m in M:
  key=sum((m>>j&1)<<k for k,j in enumerate(idx));v,h=A[key];by.setdefault(m^v,[]).append((m,h))
 assert len(by)==len(F[i]);st['syndromes']+=len(by)
 for (f,roots),charts in zip(by.items(),F[i]):
  _,s=spec(V,f);assert all(s[h]%3 for m,h in roots);st['roots']+=len(roots);assert charts
  for a,b,c in charts:
   n,mn,nz=floating(s,a,b,c);assert mn>=29;st['charts']+=1;st['ph']+=n;fm[mn]+=1;zm[nz]+=1
   roots=[(m,h) for m,h in roots if par(a&h)+2*par(b&h)==c]
  surv.extend((i,m,f,h) for m,h in roots)
assert surv==[(94,4544,3584,240),(95,0,0,0),(95,1920,0,48)]
assert dict(st)=={'syndromes':2742,'roots':40459,'charts':7888,'ph':138984}
assert dict((str(k),v) for k,v in fm.items())==D['high']['certifiedMinima'] and dict((str(k),v) for k,v in zm.items())==D['high']['certifiedZeroCounts']
assert dict((str(k),v) for k,v in markcount.items())==D['high']['marks']
_,s=spec(G[94],4544);assert floating(s,112,138,2,0)==(16384,30,21)
for m in (0,1920):
 _,s=spec(G[95],m);W={k for k in range(256) if s[k]%3==0 or k==0};t=240;assert all(k^t not in W for k in W)
 E={min(k,k^t) for k in W};X=[x for x in range(256) if not par(x&t)];assert len(E)==121 and len(X)==128
 hist=C.Counter(sum(1-2*par(k&x) for k in E)%3 for x in X if x);assert hist=={1:112,2:15}
print('direct marked root/coherent reverse inversions',st,markcount,'tails',surv,flush=True)
# rank7 input atlas is pinned predecessor; physical complete projection checked by prior audit; independently validate relation columns and exact self-stabilizers here
assert len(H)==241
order=[13,1,10,4,7];allrows={};sc={(idx,m,c,d):k for idx,m,c,d,k in SC};assert len(sc)==1245
for idx,(n,V) in enumerate(H):
 assert len(set(V))==13 and len(n)==32 and sum(n)==13
 B=[i for i,c in enumerate(n) for _ in range(c)]
 for h in range(1,32):
  xs=[v for v,b in zip(V,B) if par(h&b)];assert len(xs)>=4 and len(xs)%2==0 and ft.reduce(int.__xor__,xs,0)==0
 A=aut(n);weights=set(order);S={q:C.Counter() for q in order}
 # choose first bin count, with smallest all positive bit mask realization inside each bin
 def rec(j,left,cc):
  if j==len(n):
   if not left:yield tuple(cc)
   return
  for z in range(min(left,n[j])+1):yield from rec(j+1,left-z,cc+[z])
 for i in order:
  seen=set()
  for c0 in rec(0,i,[]):
   if c0 in seen:continue
   seen.update(tuple(c0[k] for k in a) for a in A)
   m=0;p=0
   for u,v in zip(c0,n):m|=((1<<u)-1)<<p;p+=v
   s=np.array([1 if m>>j&1 else -1 for j in range(13)]);P=C.Counter()
   for x,y in it.combinations(range(13),2):P[V[x]^V[y]]+=int(s[x]*s[y])
   rr=C.Counter(P[x]%3 for x in range(1,128));a,b,e=[rr[j] for j in range(3)]
   S[i]['marks']+=1
   for c in order[order.index(i):]:
    for d in (1,4,7,10,13):
     S[i]['oriented']+=1
     def cap(p,n,u,v):
      same=p*(p-1)//2+n*(n-1)//2;op=p*n
      return u+2*v<=same+2*op and 2*u+v<=2*same+op
     if cap(c,13-c,b,e) and cap(d,14-d,e,a):
      S[i]['left']+=1;allrows[idx,m,c,d]=i
 for i,v in S.items():
  st0=globals().setdefault('ST',{}).setdefault(i,C.Counter());st0.update(v)
assert set(allrows)==set(sc)
assert all(ST[int(k)][a]==b for k,z in D['singleton']['atlas'].items() for a,b in z.items()),ST
print('independent 75 role census',ST,'rows',len(allrows),'old',len(set(allrows)&{tuple(x[:4]) for x in OLD}),flush=True)
tot=C.Counter();summ= C.defaultdict(C.Counter)
old={tuple(x[:4]) for x in OLD}
for (idx,m,c,d),i in allrows.items():
 V=H[idx][1];k=sc[idx,m,c,d];a=k&127;b=k>>7
 X,reps,pj,diff=plane(a,b,0,7);s,FS=spec(V,m,True);assert FS[0]%3==1
 Z=[x for x in X if x and FS[x]%3];base={0};fixed=[];free=[]
 for x in sorted(Z,reverse=True):(fixed if add(base,x) else free).append(x)
 mat=C256[Z][:,reps];cf=C256[fixed][:,reps];cg=C256[fixed][:,reps]*((FS[fixed]%3)[:,None]);uf=C256[free][:,reps];ug=uf*((FS[free]%3)[:,None])
 N=1<<len(free);ct=C.Counter(charts=1,phases=N)
 # C=- inverse raw, D=+ inverse product; include origin C=1, D=0
 for lo in range(0,N,1024):
  bits=(np.arange(lo,min(N,lo+1024))[:,None]>>np.arange(len(free)))&1;sg=1-2*bits
  U=(-1-cf.sum(0)-sg@uf)%3;W=(cg.sum(0)+sg@ug)%3
  a1=(U==1).sum(1);a2=(U==2).sum(1);b1=(W==1).sum(1);b2=(W==2).sum(1)
  ok=(a1+a2<=13)&(b1+b2<=14);ct['bothSupportPass']+=int(ok.sum())
  cg1=13+c-2*a1-a2;cg2=26-c-a1-2*a2;dg1=14+d-2*b1-b2;dg2=28-d-b1-2*b2
  assert np.all(np.stack([cg1,cg2,dg1,dg2])%3==0)
  ok &= (cg1>=0)&(cg2>=0)&(dg1>=0)&(dg2>=0);ct['bothColorPass']+=int(ok.sum())
  for j in np.flatnonzero(ok):
   u=U[j];w=W[j];uv=u[diff[:,pj[V]]];wv=w[diff[:,pj[V]]]
   # literal costs of every source point and registered singleton, same phase
   x=np.where(uv==0,0,np.where((uv==1)==(s==1),1,2)).sum(1)+w
   y=np.where(wv==0,0,np.where((wv==1)==(s==1),1,2)).sum(1)+u
   assert np.all((8-x)%3==0) and np.all((8-y)%3==0)
   need1=np.maximum(0,(8-x)//3).sum();need2=np.maximum(0,(8-y)//3).sum()
   cap1=((13-i)*cg1[j]+i*cg2[j]+dg2[j])//3;cap2=((13-i)*dg1[j]+i*dg2[j]+cg2[j])//3
   assert need1>cap1 or need2>cap2,(idx,m,c,d,need1,cap1,need2,cap2);ct['mass']+=1
 for tag in ('all','anchor'+str(i),'prior' if (idx,m,c,d) in old else 'new','P'+str(min(1+i+c+d,40-i-c-d))):summ[tag].update(ct)
for k,z in D['singleton']['summary'].items():assert all(summ[k][a]==b for a,b in z.items()),(k,summ[k],z)
print('reverse coupled phases exact full',dict(summ['all']),'new',dict(summ['new']),'P13',dict(summ['P13']),'P16',dict(summ['P16']),flush=True)
