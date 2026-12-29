from envelope import *
def book():
 K=Kernel(world);fi1=features([s for s,h in world if h==1]);fi2=features([s for s,h in world if h==2]);fi=(fi1,fi2);Ns=[7329,303,7632]
 books=[None]
 for w in range(1,10):
  G=[]
  for c,U in enumerate(K.caps[w]):
   R=U.shape[0]
   V=np.minimum(np.sort(np.stack([U.sum(axis=1),U[:,1],U[:,0]+2*U[:,1]]),axis=1).cumsum(axis=1),np.array(Ns)[:,None]*np.arange(1,R+1)//R)
   A=[];C=[[],[],[]]
   def feature(terms,cap): # term nonnegative integer counts
    A.append(np.array(terms,dtype=np.int64))
    S,H=cap;C[0].append(S+H);C[1].append(H);C[2].append(S+2*H)
   if c==0:
    for j in range(2,w+1): feature([z[j-2] for z in sigs(w)],[(w-j+1)*z[2][j] for z in fi])
   elif c==1:
    for j in range(1,w+1):feature([comb(y,j) for y in range(w+1)],[comb(w,j)*z[3][j] for z in fi])
   elif c==2: # only four genuine presence masks: one singles class plus three double classes
    assert set(Counter(tuple(sorted(set('0123456789')-set(s))) for s,_ in world).values())=={7026,101}
    V=np.stack([np.sort(np.array(arr))[:].cumsum() for arr in ([7026,101,101,101],[0,101,101,101],[7026,202,202,202])])
    # a merge and padding with zeros can only decrease sums of smallest cells
    G.append(V);continue
   elif w<=7:
    split=0 if w==1 else c-2
    F=[list(map(int,l.split())) for l in Path(f'lorout/g-{w}-{split}.txt').read_text().splitlines()];assert F[0]==[w,split,R];V=np.array(F[1:]);G.append(V);continue
   else:
    cut=c-2
    for i in range(cut+1):
     for j in range(w-cut+1):
      if i+j==0:continue
      K0=[t for t in range(1<<w) if (t%(1<<cut)).bit_count()==i and (t>>cut).bit_count()==j]
      feature([comb(u,i)*comb(v,j) for u in range(cut+1) for v in range(w-cut+1)],[sum(z[1][t] for t in K0) for z in fi])
   for f,bb in zip(A,zip(*C)):
    if not f.max():continue
    for u0 in sorted(set(f)-{0}): # u_y = theta+(1-theta)min(1,f/u0); interpolate each breakpoint 
     u=int(u0);base=int(np.minimum(f,u).sum());den=R*u-base
     for j in range(1,R):
      if j*u<=base:
       V[:,j-1]=np.minimum(V[:,j-1],np.array(bb)*j//base)
      elif den:
       V[:,j-1]=np.minimum(V[:,j-1],np.array([(N*(j*u-base)+B*(R-j))//den for B,N in zip(bb,Ns)]))
   G.append(V)
  books.append(G)
 return books
def discount(C,L): # fine D-unit price, upper for arbitrary named subset
 P=C.shape[-1];p=np.arange(P);v=np.zeros_like(C)
 for row in L.T: # ascending k rare bins; L[book,k]
  z=v+C+row[:,None]*p;v=np.minimum.accumulate(z[:,::-1],axis=1)[:,::-1]-row[:,None]*p
 return v
def solve(B,D):
 Ns=np.array([7329,303,7632]);p=np.arange(6*D+1,dtype=np.int64);diff=np.maximum(0,p[None,:]-p[:,None]);D0=D
 @lru_cache(None)
 def f(b,M):
  z=np.array([1,1,2])[:,None]*np.maximum(0,D*b-p)
  for w,G in enumerate(B[1:],1):
   k=b-1-bool(M>>w&1)
   if k<1:continue
   C=f(k,M|1<<w)
   for L in G:
    v=discount(C,L);v[2]=np.minimum(v[2],v[0]+v[1]);z=np.maximum(z,v)
  z=np.min(z[:,None,:]+Ns[:,None,None]*diff,axis=2);z[2]=np.minimum(z[2],z[0]+z[1]);return z
 return f
