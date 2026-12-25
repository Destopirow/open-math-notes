import numpy as np, json, itertools as it, collections as C, functools as ft
D=json.load(open('results.json'))
def par(x):return x.bit_count()%2
def span_add(S,v):
 if v in S:return False
 S.update(x^v for x in list(S));return True
@ft.lru_cache(None)
def gl(t):
 N=2**t
 def rec(a):
  if len(a)==N: yield tuple(a);return
  for z in range(1,N):
   if z not in a:yield from rec(a+[x^z for x in a])
 return list(rec([0]))
@ft.lru_cache(None)
def canon_shape(count):
 ms=gl((len(count)-1).bit_length()); vals=[tuple(count[z] for z in g) for g in ms]; k=min(vals)
 return k, tuple(g for g,v in zip(ms,vals) if v==k)
def count_bins(B,t):return tuple(B.count(i) for i in range(2**t))
def key(B,mask,t):
 k,ms=canon_shape(count_bins(B,t)); marks=tuple(sum((mask>>j)&1 for j,b in enumerate(B) if b==i) for i in range(2**t))
 return k,min(tuple(marks[i] for i in g) for g in ms)
def anchored_cols(ext,r,m):
 R=[]
 for j,q in enumerate(ext):
  h=(q<<1)|(1<<(r+1+j));h|=par(h);R.append(h)
 return tuple(sum(((h>>j)&1)<<i for i,h in enumerate(R)) for j in range(m))
def cols_from_sites(V):
 # eliminate augmented actual positions with row tracking
 piv={};R=[]
 for j,v in enumerate(V):
  x=v|256;h=1<<j
  while x:
   b=x.bit_length()-1
   if b not in piv:piv[b]=(x,h);break
   y,g=piv[b];x^=y;h^=g
  if x==0:R.append(h)
 return tuple(sum(((h>>j)&1)<<i for i,h in enumerate(R)) for j in range(len(V)))
def points(B,t):
 # subspace relations, then choose the first actual affine basis as direct coordinate dictionary
 m=len(B); R=[sum(((b>>i)&1)<<j for j,b in enumerate(B)) for i in range(t)]
 S={0:0}
 for h in R:
  assert h not in S;S.update({v^h:w for v,w in list(S.items())})
 x=1
 for j in range(1,m):
  h=1+(1<<j)
  if h not in S:S.update({v^h:w^x for v,w in list(S.items())});x*=2
 V=[S[1^(1<<j)] for j in range(m)]
 assert len(set(V))==m
 return V
def census(m,r,marks):
 t=m-r-1;base={0,*[1<<i for i in range(r)]};add=[x for x in range(1<<r) if x not in base]
 representatives={};raw=0
 for ext in it.combinations(add,t):
  raw+=1;B=anchored_cols(ext,r,m);k,_=canon_shape(count_bins(B,t))
  if k not in representatives:representatives[k]=B
 masks=[sum(1<<j for j in inds) for w in marks for inds in it.combinations(range(m),w)]
 return raw,{key(B,mask,t) for B in representatives.values() for mask in masks},len(representatives)
def physical(V,mask,r):
 N=1<<r; M=np.zeros((N,N+1),dtype=np.int16)
 for x in range(N):
  for j,v in enumerate(V):M[x,x^v]=1 if mask>>j&1 else 2
 M[:,-1]=2; piv=[];i=0
 for col in reversed(range(N)):
  nz=np.flatnonzero(M[i:,col])
  if not len(nz):continue
  h=i+int(nz[-1]);M[[i,h]]=M[[h,i]];row=M[i]*M[i,col]%3
  M=(M-M[:,col,None]*row)%3;M[i]=row;piv.append(col);i+=1
 assert not M[i:].any()
 free=[x for x in range(N) if x not in piv];q=len(free)
 offset=np.zeros(N,dtype=np.int16);offset[piv]=M[:i,-1]
 mat=np.zeros((q,N),dtype=np.int16)
 for j,c in enumerate(free):mat[j,c]=1;mat[j,piv]=(-M[:i,c])%3
 w=(N//4-1)*q//N
 n=0;mn=N
 for j in range(w+1):
  batch=[]
  for ix in it.combinations(range(q),j):
   for vals in it.product((1,2),repeat=j):
    batch.append(np.array(vals,dtype=np.int16)@mat[list(ix)] if j else np.zeros(N,dtype=np.int16))
    if len(batch)>=4096:
     aa=(np.array(batch)+offset)%3;mn=min(mn,int((aa!=0).sum(1).min()));n+=len(batch);batch=[]
  if batch:
   aa=(np.array(batch)+offset)%3;mn=min(mn,int((aa!=0).sum(1).min()));n+=len(batch)
 assert mn>=N//4
 return n,mn,q
for k,g in D['smallStencils'].items():
 m,r=map(int,k.split(','));t=m-r-1;marks=[w for w in range(m//2+1) if (2*w-m)%3]
 raw,roster,unmarked=census(m,r,marks);found=set();tot=0
 for a in g['records']:
  V=a['sites'];mask=a['positiveMask'];B=cols_from_sites(V)
  K=key(B,mask,t);assert K==key(tuple(a['columns']),mask,t) and K not in found;found.add(K)
  n,mn,q=physical(V,mask,r);assert n==a['words'] and q==len(a['zeros']);tot+=n
  witness=dict(a['witness']);assert len(witness)==a['min']
  assert all(sum(witness.get(x^v,0)*(1 if mask>>j&1 else -1) for j,v in enumerate(V))%3==2 for x in range(1<<r))
  if (m,r)==(7,6):assert len(witness)==16
 assert found==roster and tot==g['infoWords']
 print('physical small',m,r,raw,unmarked,len(found),tot,flush=True)
rows=[]
for line in open('rows.tsv'):
 if line[0]=='#':continue
 i,r,B,mask,P,a,b,c,z,n,mn,sup,color,overs=line.strip().split('\t')
 rows.append((int(i),int(r),tuple(map(int,B)),int(mask),None if P=='-' else int(P),*map(int,(a,b,c,z,n,mn,sup,color)),overs))
for r in (7,8):
 raw,roster,unmarked=census(11,r,[0,2,3]); found=set()
 for i,rr,B,mask,*_ in rows:
  if r!=rr:continue
  V=points(B,10-r);K=key(cols_from_sites(V),mask,10-r);assert K==key(B,mask,10-r);found.add(K)
 assert roster==found
 print('physical high roster',r,raw,unmarked,len(found),flush=True)
history=C.Counter();allover=0
for i,r,B,mask,P,a,b,c,zsize,n,mn,sup,color,overs in rows:
 V=points(B,10-r); s=[-1 if mask>>j&1 else 1 for j in range(11)]
 kernel={0,a,b,a^b}; assert len(kernel)==4
 X=[k for k in range(256) if par(k&a)+2*par(k&b)==c]
 z=[k for k in X if k==0 or sum(si*(-1 if par(v&k) else 1) for v,si in zip(V,s))%3==0]
 assert len(z)==zsize;anchor=0 if c==0 else max(z);z=[x^anchor for x in z]
 span={0};fixed=[0];free=[]
 for f in sorted(z,reverse=True):
  if f==0:continue
  (fixed if span_add(span,f) else free).append(f)
 q=None if P is None else P-11+mask.bit_count();sign=1 if q is None or (2*q-30)%3==1 else -1
 rep=lambda x:min(x^k for k in kernel);reps=sorted(set(rep(x) for x in range(256)));idx={x:j for j,x in enumerate(reps)}
 mat=lambda fs:np.array([[sign*(-1 if par(x&k) else 1) for x in reps] for k in fs],dtype=np.int16)
 off=mat(fixed).sum(0);F=mat(free);assert n==2**len(free)
 minimum=64;supports=colours=0;hist=C.Counter()
 for start in range(0,n,1024):
  bits=(np.arange(start,min(n,start+1024),dtype=np.int32)[:,None]>>np.arange(len(free),dtype=np.int32))&1
  T=(off+(1-2*bits).astype(np.int16)@F)%3 if free else np.broadcast_to(off%3,(1,64))
  A=(T==1).sum(1);B0=(T==2).sum(1);S=A+B0;minimum=min(minimum,int(S.min()));good=S<=30;supports+=int(good.sum())
  if q is None:continue
  cg=good&(2*A+B0<=30+q)&(A+2*B0<=60-q);colours+=int(cg.sum())
  for tr in T[cg]:
   full=[]
   for y in range(256):
    w=0
    for v,si in zip(V,s):
     t=int(tr[idx[rep(y^v)]])
     if t:w+=1 if (t==1)==(si==1) else 2
    full.append(w)
   assert all(full[y]==full[rep(y)] and (full[y]-8)%3==0 for y in range(256))
   surplus=sum(max(0,(w-8)//3) for w in full)//4
   p=11-mask.bit_count();d=30-q;e=(p*q+(11-p)*d+2*(p*d+(11-p)*q)-512)//3
   assert surplus>e;hist[surplus]+=1;allover+=1
 assert (minimum,supports,colours)==(mn,sup,color),(i,minimum,supports,colours,mn,sup,color)
 expected={} if overs=='-' else dict(tuple(map(int,x.split(':'))) for x in overs.split(','))
 assert hist==expected
 mode='support' if not supports else 'colour' if not colours else 'cross'
 # Author labels cross if any colour-pass, but charts explicitly chosen may have no survivors. same
 history[mode]+=n
print('direct reverse gauge',len(rows),history,'actual over',allover,flush=True)
roles=[]
for P in (13,16):
 for p in range(12):
  c=P-p;d=30-c;v=p*c+(11-p)*d+2*(p*d+(11-p)*c)-512
  if min(c,d)>=0 and (2*p-11)%3 and v>=0 and v%3==0 and v<=P*(41-P)-202:roles.append(dict(P=P,p=p,c=c,d=d,e=v//3))
assert roles==D['roles']
print('roles PASS',roles)
