from tails import *
def localprofiles(DG=7):
 glob=[None]+[[np.array(x,np.int64) for x in g] for g in json.loads(Path('caps.json').read_text())[1:]]
 C=np.fromfile('proj.bin',np.int32).reshape(((1<<DG)+7,-1,3)).astype(np.int64);Ns=C[0]
 def build(y,w,k):
  R=y.shape[-1];vv=np.minimum(Ns[:,:,None]*np.arange(1,R+1)//R,y)
  def feature(f,P):
   f=np.array(f,np.int64);P=P[:,:,None];rr=np.arange(1,R+1);nn=Ns[:,:,None]
   for t0 in set(f)-{0}:
    u=int(t0);B=int(np.minimum(f,u).sum());den=R*u-B
    v=P*rr//B
    if den: v=np.where(rr*u<=B,v,((rr*u-B)*nn+(R-rr)*P)//den)
    np.minimum(vv,v,out=vv)
  if k==0:
   for j in range(2,min(8,w)+1):feature([z[j-2] for z in sigs(w)],C[(1<<DG)+j-2]*max(0,w-j+1))
  elif k>=3 and w<=DG:
   c=0 if w==1 else k-2;sh=((c+1),(w-c+1));P=[[np.zeros_like(Ns) for j in range(sh[1])] for i in range(sh[0])]
   for x in range(1<<w):P[(x%(1<<c)).bit_count()][(x>>c).bit_count()]+=C[x]
   feat=lambda i,j:np.array([comb(a,i)*comb(b,j) for a in range(sh[0]) for b in range(sh[1])])
   for i in range(sh[0]):
    for j in range(sh[1]):
     if i+j:feature(feat(i,j),P[i][j])
   # pooled all cut-free k-match features; high matches can occur on either block
   for j in range(1,w+1):feature([comb(a+b,j) for a in range(sh[0]) for b in range(sh[1])],sum(P[a][j-a] for a in range(sh[0]) if 0<=j-a<sh[1]))
   # individually each receipt also <= a least moment max; sorted rare envelope valid
   maxv=[]
   for i in range(sh[0]):
    for j in range(sh[1]):maxv.append(np.minimum.reduce([P[a][b]//(comb(i,a)*comb(j,b)) for a in range(i+1) for b in range(j+1)]))
   vv=np.minimum(vv,np.sort(np.stack(maxv,axis=-1),axis=-1).cumsum(axis=-1))
  return vv.astype(np.int16)
 return [None]+[[build(y,w,k) for k,y in enumerate(G)] for w,G in enumerate(glob[1:],1)]
def prep():
 loc=localprofiles(); n=loc[1][0].shape[0]
 with open('profiles.bin','wb') as f:
  for G in loc[1:]:
   for l in G:l.tofile(f)
 Path('layout.json').write_text(json.dumps([[l.shape[-1] for l in G] for G in loc[1:]]));print(n,flush=True)
if __name__=='__main__':prep()
