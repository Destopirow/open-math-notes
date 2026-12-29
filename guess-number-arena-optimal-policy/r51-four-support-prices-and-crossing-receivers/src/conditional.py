"""Rounded-price integer checker. Construct all relevant histograms for the literal opening."""
from r50base import *
from check_routes import obs
from math import comb
from pathlib import Path
import numpy as np
def hist(T,st,k):
 b=10**k;ht=[]
 for h in (1,2):
  X=[int(t[st:st+k]) for t,z in T if h==z];assert all(len(t)>=st+k for t,z in T)
  F=np.bincount(X,minlength=b).reshape((10,)*k); coeff=np.zeros((k+1,)+(10,)*k,np.int64)
  for i in range(k+1):
   for Q in combinations(range(k),i):
    a=F.sum(axis=tuple(j for j in range(k) if j not in Q),keepdims=True)
    for n in range(i+1):coeff[n]+=(-1)**(i-n)*comb(i,n)*a
  assert coeff.min()>=0 and (coeff.sum(axis=0)==len(X)).all();ht.append(coeff.reshape(k+1,-1))
 return np.vstack(ht).T
def cap(w,feat,prices,aggregate,D):
 b=6-1-(w>=8);M=768|1<<w;res=0
 for var in feat:
  upper=max([0]+[A(d,M)*(D*(h+1)*(b-d)-sum(x*y for x,y in zip(prices[h],var))) for h in range(2) for d in range(b)]);res+=upper
 return (res+aggregate)//D
def verify():
 z=json.load(open('cert/blocks.json'));D=z['D'];q=z['word'];red=json.load(open('cert/red.json'));G=defaultdict(list)
 for t,h,_ in S:G[obs(138,q,t)].append((t,h))
 ret=[]
 for j,T in sorted(G.items()):
  ns=[sum(v==h for t,v in T) for h in (1,2)];Gcache={};rq=[]
  for w in range(1,10):
   b,fs=forms(w)
   other=min(((w+1)*a+x*ns[0]+y*ns[1])//d for a,x,y,d in fs)
   if w>=8:
    ru=min((R[w]*a+x*ns[0]+y*ns[1])//d for a,x,y,d in fs);rq.append([w,other,ru,ru]);continue
   p=red[f'{j}-{w}'];assert all(type(x) is int and x>=0 for x in p);p=[p[:5],p[5:]]
   raw={tuple(sum(all((m>>v)&1 for v in range(i,i+l-1)) for i in range(w-l+1)) for l in range(2,w+1)) for m in range(1<<(w-1))}
   F=[(1,*(v+(0,0,0,0))[:4]) for v in raw]
   coef=[[ns[h-1]]+[max(0,w-l+1)*max(Counter(t[i:i+l] for t,v in T if v==h for i in range(len(t)-l+1)).values(),default=0) for l in range(2,6)] for h in (1,2)]
   med=cap(w,F,p,sum(a*x for ps,cs in zip(p,coef) for a,x in zip(ps,cs)),D)
   greens=[]
   for c in (range(1,w) if w>1 else [0]):
    L=[min(4,c-i) for i in range(0,c,4)];R0=[min(4,w-i) for i in range(c,w,4)];K=L+R0;pp=z['prices'][f'{j}-{w}-{c}']
    assert all(len(px)==2*k+2 and all(type(f) is int and f>=0 for f in px) for k,px in zip(K,pp))
    aggregate=0;offs=0
    for k,px in zip(K,pp):
     if (offs,k) not in Gcache:Gcache[offs,k]=hist(T,offs,k)
     aggregate+=int((Gcache[offs,k]@np.array(px,dtype=np.int64)).max());offs+=k
    lm=defaultdict(int)
    for tup in product(*(range(k+1) for k in K)):
     y0=sum(tup[:len(L)]),sum(tup[len(L):]);p0=[sum(px[h*(k+1)+i] for k,px,i in zip(K,pp,tup)) for h in range(2)]
     lm[y0]=max(lm[y0],*(A(d,768|1<<w)*(D*(h+1)*(b-d)-p0[h]) for h in range(2) for d in range(b)))
    greens.append((aggregate+sum(lm.values()))//D)
   rq.append([w,other,med,max(greens)])
  ub=max(7*max((h for t,h in T),default=0)-sum(h for t,h in T),max(max(v[1:]) for v in rq));ret.append(dict(y=j,singles_doubles=ns,upper=ub,by_width=rq))
 val=sum(x['upper'] for x in ret);assert val<21980;return {'word':q,'cells':ret,'ub':val}
if __name__=='__main__':print(verify())
