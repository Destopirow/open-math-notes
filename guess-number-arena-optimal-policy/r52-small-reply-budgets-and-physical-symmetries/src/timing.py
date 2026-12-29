from symaudit import *
def calc():
 B=rows(3);A,acts=B;L=P[1,8];h7=W==2
 stats=[];zeros=[]
 for u,dd in zip(A,acts):
  def err(T):
   z=np.bincount(u[T],weights=(L*W)[T],minlength=80).astype(int);n=np.bincount(u[T],weights=W[T],minlength=80).astype(int);return int(np.minimum(z,n-z).sum())
  s,d=err(~h7),err(h7);stats.append([s,d,err(np.ones_like(h7))])
 E=np.asarray(stats);O={}
 for key,g in [('single',E[:,0]),('double',E[:,1]),('after',E[:,0]+E[:,1]),('never',E[:,2])]:
  v=int(min(g));rows0=np.flatnonzero(g==v);O[key]=[v,len(rows0),acts[rows0[0]]]
 O['intersection']=int(((E[:,0]==0)&(E[:,1]==0)).sum());O['weighted_type_mass']=[int(W[~h7].sum()),int(W[h7].sum())]
 print(O);return O
if __name__=='__main__':Path('timing.json').write_text(json.dumps(calc(),separators=(',',':'))+'\n')
