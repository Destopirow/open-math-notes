import numpy as np,sys
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import min_weight_full_bipartite_matching as bm
from check_routes import *
def leaves(p,T,b,M,a):
 if p is None:a.append((T,b));return
 k,q,cc=p;z={obs(k,q,t):s for t,s in cc};groups=defaultdict(list)
 for i in T:groups[obs(k,q,S[i])].append(i)
 for u,I in groups.items():leaves(z.get(u),I,b-1-(len(q) in M),M|{len(q)},a)
def main():
 k=int(sys.argv[1]);files=sys.argv[2];P=J(files);assert len(P)==k;ed=[];weight=[];layout=[]
 for j,p in enumerate(P):
  a=[];leaves(p,list(range(N)),6,{8,9},a)
  for I,b in a:
   l=len(layout);layout.append(j);ed +=[(i,l) for i in I];weight +=[30-b*W[i] for i in I]
 L=len(layout);ii,jj=zip(*ed);x=np.array(ii);y=np.array(jj);lookup=np.zeros((N,k),np.int32);lookup[x,np.array(layout)[y]]=y
 x=np.concatenate([x,np.arange(N)]);y=np.concatenate([y,L+np.arange(N)]);wt=np.r_[weight,np.full(N,30)]
 A=coo_matrix((wt,(x,y)),shape=(N,L+N)).tocsr();rows,cols=bm(A);benefit=30*N-int(A[rows,cols].sum());used=set(cols);extras=0;miss=0;labels=[0]*N
 for i,v in zip(rows,cols):
  if v<L:labels[i]=layout[v]
  else:
   miss+=1;z=next((j for j,u in enumerate(lookup[i]) if u not in used),None)
   if z is None:z=0;extras+=W[i]
   labels[i]=z
 print(k, len(layout),benefit,miss,extras,flush=True)
 O=Path(sys.argv[3]);O.write_text(' '.join(str(0) for j in range(k))+'\n'+' '.join(map(str,labels))+'\n')
if __name__=='__main__':main()
