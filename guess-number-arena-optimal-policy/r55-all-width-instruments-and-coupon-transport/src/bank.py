import sys,csv,itertools,collections,json,math
from pathlib import Path
import numpy as np
root=Path(__file__).resolve().parents[1]
worlds=[''.join(p) for l in (7,9) for p in itertools.permutations('0123456789'.replace(str(l),''),l) if set('034568')<=set(p)]
arr=np.array([list(map(int,t))+[10]*(9-len(t)) for t in worlds],dtype='i1')
pos=np.full((len(worlds),10),-1,dtype='i1')
for j in range(9):
 i=np.nonzero(arr[:,j]<10)[0];pos[i,arr[i,j]]=j
short=arr[:,7]==10;atom=(short.astype('int32')*10+np.argmax(pos[:,[1,2,9]]>=0,axis=1))*10+arr[:,0]
def groups(q):
 h=arr[:,:len(q)]==np.array(list(map(int,q)),dtype='i1')
 z=h[:,:4].sum(1,dtype='i1')*10+h[:,4:].sum(1,dtype='i1')
 return {divmod(i,10):np.flatnonzero(z==i) for i in range(50) if np.any(z==i)}
def canon(v):
 _,ind,inv=np.unique(v,return_index=True,return_inverse=True)
 return np.argsort(np.argsort(ind))[inv].astype('u1').tobytes()
def hx(lab,big,small):
 k=lab.max()+1
 return tuple(sorted(zip(np.bincount(lab,weights=big,minlength=k).astype(int),np.bincount(lab,weights=small,minlength=k).astype(int))))
def menu1(C):
 atoms,ii,cts=np.unique(atom[C],return_index=True,return_counts=True); ix=C[ii];s=short[ix];p=pos[ix];c1=cts*~s;c2=cts*s
 candidates={canon(v) for d in range(10) for v in (p[:,d]>=0,p[:,d]==0)}; bank=[np.frombuffer(k,'u1') for k in candidates if max(k)>0]+[np.zeros(len(ix),dtype='u1')]
 return tuple(sorted(hx(x,c1,c2) for x in bank))
def down2(C):
 pp=pos[C];n=len(C);sc=short[C];db=set()
 for a,b in itertools.product(range(10),repeat=2):
  x=pp[:,a];y=pp[:,b];has=(x>=0).astype('i1');hh=(y>=0)
  for v in (has+hh, np.maximum(has,hh)+((x>=0)&(x<y)),(x>=0)&(y==x+1),2*(x==0)+(y==1)): db.add(canon(v))
 dn=set()
 for k in db:
  a=np.frombuffer(k,'u1');m=max(k)+1
  for rel in splits[m]:dn.add(canon(np.array(rel,dtype='i1')[a]))
 return collections.Counter(hx(np.frombuffer(k,'u1'),~sc,sc) for k in dn)
def split(a,m):
 if len(a)==m:yield tuple(a);return
 for u in range(max(a,default=-1)+2):yield from split(a+[u],m)
splits={k:list(split([],k)) for k in (1,2,3,4)}
def plain(C):return (int((~short[C]).sum()),int(short[C].sum()))
def bins(G):
 B=collections.defaultdict(list)
 for r,c in G.items():B[plain(c)].append(r)
 return B
def witness(c,d):
 s=sorted((k,n,d[k]) for k,n in c.items() if n>d[k]);return s[0] if s else None
def match(x,y,ma,mb):
 return any(all(witness(ma[r],mb[t]) is None for r,t in zip(x,perm)) for perm in itertools.permutations(y))
