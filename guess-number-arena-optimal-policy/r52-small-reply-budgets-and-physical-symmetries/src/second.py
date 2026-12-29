from symaudit import *
def recover(B,tar):
 A,ds=B;m0=int(W.sum());P=[];tb={}
 for idx,(u,dd) in enumerate(zip(A,ds)):
  c=np.bincount(u,weights=W*tar,minlength=70).astype(int);n=np.bincount(u,weights=W,minlength=70).astype(int);e=np.minimum(c,n-c);I=np.flatnonzero(e)
  P.append((int(n[I].sum()),int(e.sum()),idx,tuple((int(y),int(n[y]),int(e[y])) for y in I)))
 zs=sorted(P);print('min-continuation',zs[0], 'min error',min(x[1] for x in P),flush=True)
 out=[];cache={}
 def exact(U):
  mask=np.packbits(U).tobytes()
  if mask not in cache:
   v=tar[U];wt=W[U];cache[mask]=None
   for j,uu in enumerate(A):
    y=uu[U];i=np.unique(y[v>0]);ii=np.unique(y[v==0])
    if not np.intersect1d(i,ii).size:cache[mask]=[ds[j],list(map(int,i))];break
  return cache[mask]
 for m,e,i,gs in zs:
  L=[exact(A[i]==y) for y,n,er in gs]
  if all(z is not None for z in L):out=[m,e,ds[i],gs,L];break
 # lower convex hull of twice-observation risk data, allowing target-revealing genie in any selected impure cell and skipping other receipts.
 pts={};labels={}
 for m,e,i,gs in P:
  # only supported points via price sorted choice, no exponential subset generation necessary.
  groups=sorted(gs,key=lambda z: -z[2]/z[1]);key=0;err=e
  if key not in pts or pts[key]>err:pts[key]=err;labels[key]=(i,[])
  ask=[]
  for y,n,er in groups:
   key+=n;err-=er;ask=ask+[y]
   if key not in pts or pts[key]>err:pts[key]=err;labels[key]=(i,ask)
 from fractions import Fraction as F
 hull=[]
 for x,y in sorted(pts.items()):
  if hull and y>=hull[-1][1]:continue
  while len(hull)>=2 and F(y-hull[-1][1],x-hull[-1][0])<=F(hull[-1][1]-hull[-2][1],hull[-1][0]-hull[-2][0]):hull.pop()
  hull.append((x,y))
 verts=[]
 for x,y in hull:
  i,ask=labels[x];cs=[exact(A[i]==u) for u in ask];verts.append([x,y,ds[i],ask,cs])
 print('optimal zero',out,'GENIE hull',[(x,y,j,cal,all(c is not None for c in R)) for x,y,j,cal,R in verts],flush=True)
 return {'mass':m0,'zero':out,'vertices':verts,'all_genie_vertices_attained':all(c is not None for *_,cs in verts for c in cs)}
if __name__=='__main__':
 B=rows(3);res=recover(B,P[1,8]);Path('tworead.json').write_text(json.dumps(res,separators=(',',':'))+'\n')
