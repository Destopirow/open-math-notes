"""Independent direct comparison for every claimed maximizing word; no Hamming transform."""
from pathlib import Path
import numpy as np, json
from collections import Counter
W=[(s,int(h)) for s,h,_ in map(str.split,Path('work/world.txt').read_text().splitlines())];n=len(W);D=30;P=np.arange(181)
X=np.array([[int(s[j]) for j in range(7)] for s,h in W],np.int8);H=np.array([h for _,h in W],np.int8)
A=np.unpackbits(np.frombuffer(Path('cells.bin').read_bytes(),np.uint8).reshape(-1,917),axis=1)[:,:n].astype(bool)
B=np.fromfile('work/sur',np.int32).reshape(-1,1+9*181);lookup=dict(zip(B[:,0],range(len(B))));forms={w:[list(map(int,l.split())) for l in Path(f'work/form{w}').read_text().splitlines()] for w in (5,6,7)}
nc=Counter();ss=0
for l in Path('cert/green-cases.txt').read_text().splitlines():
 i,w,c,u,b=map(int,l.split());q=np.array(list(map(int,str(u).zfill(w))),np.int8);I=A[i];hits=(X[I,:w]==q);wts=H[I];z=10*hits[:,:c].sum(axis=1)+hits[:,c:].sum(axis=1)
 cnt=np.bincount(z,minlength=100);dh=np.bincount(z[wts==2],minlength=100);C=B[lookup[i],1:].reshape(3,3,181)[w-5];v=0
 for n0,h in zip(cnt,dh):
  if not n0:continue
  s=n0-h;cap=min(int((C[0]+P*n0).min()+(C[1]+P*h).min()),int((C[2]+P*(n0+h)).min()))//D
  v+=min(cap,min((mu+alpha*s+beta*h)//den for mu,alpha,beta,den in forms[w]))
 assert v==b,(i,w,c,u,v,b);nc[w]+=1;ss+=v
print('literal attained surrogate maxima',len(Path('cert/green-cases.txt').read_text().splitlines()),'by width',sorted(nc.items()),'sum',ss)
