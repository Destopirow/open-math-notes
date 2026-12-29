from symaudit import *
def go(i0,d,w):
 B=rows(w);A,ds=B;tar=P[i0,d];maskstat={};freq=Counter();allp={}
 for i,u in enumerate(A):
  c=np.bincount(u,weights=W*tar,minlength=70).astype(int);n=np.bincount(u,weights=W,minlength=70).astype(int);e=np.minimum(c,n-c);I=np.flatnonzero(e);jmin=0
  for k in range(1<<len(I)):
   ys=[int(y) for j,y in enumerate(I) if k>>j&1];v=int(n[ys].sum()) if ys else 0;ee=int(e.sum()-(e[ys].sum() if ys else 0))
   if v not in allp or ee<allp[v][0]:allp[v]=[ee,[(i,ys)]]
   elif ee==allp[v][0]:allp[v][1].append((i,ys))
 def corr(i,r):
  m=A[i]==r;k=np.packbits(m).tobytes()
  if k not in maskstat:
   t=tar[m].astype(bool);maskstat[k]=None
   for jj in range(len(A)):
    y=A[jj,m];px=np.unique(y[t]);nx=np.unique(y[~t])
    if not np.intersect1d(px,nx).size:maskstat[k]=[ds[jj],list(map(int,px))];break
  return maskstat[k]
 ret=[];lev=99999
 for u,(e,ls) in sorted(allp.items()):
  if e>=lev:continue
  lev=e;ans=None
  for i,gs in ls:
   zs=[corr(i,r) for r in gs]
   if all(z is not None for z in zs):ans=[ds[i],gs,zs];break
  ret.append([u,e,len(ls),ans])
 print('pareto',[(a,b,c,z is not None) for a,b,c,z in ret]);return ret
if __name__=='__main__':Path('pareto.json').write_text(json.dumps(go(1,8,3),separators=(',',':'))+'\n')
