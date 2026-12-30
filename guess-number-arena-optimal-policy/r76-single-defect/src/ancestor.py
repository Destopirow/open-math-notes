from input import *
from functools import lru_cache
import argparse
R=Path('work')
def cases():
 A,_=entry(); cases=[];lookup={}
 for line in (R/'boards').read_text().splitlines():
  i,b,f,n,*c=line.split();lookup[tuple(c),int(b),int(f)]=int(i)
 for mode in ('positive','native','rescue'):
  p=read('inputs/A.'+mode+'.json')
  def go(c,p,b,u):
   if not p:return
   k,q,ch=p
   if 128<=len(c)<=1300 and len(c)!=129:
    i=lookup.get((tuple(c),b,sum(1<<(w-1)for w in range(1,10)if w not in u)))
    if i!=None and not any(ii==i for ii,*_ in cases):cases.append((i,c,p,b,u))
   if len(c)<128:return
   m={reply(k,q,t):v for t,v in ch}
   for v,g in split(c,k,q).items():go(g,m.get(v),b-1-(len(q)in u),u|{len(q)})
  go(A,p,8,{8,9})
 return A,cases
def near(k,q):
 L=len(q);D='0123456789';wrds={q}
 for i in range(L):
  for d in D:wrds.add(q[:i]+d+q[i+1:])
  if L>1:wrds.add(q[:i]+q[i+1:])
  for j in range(i):z=list(q);z[i],z[j]=z[j],z[i];wrds.add(''.join(z))
 if L<9:
  for i in range(L+1):
   for d in D:wrds.add(q[:i]+d+q[i:])
 return {(h,qq)for qq in wrds for h in ([128]if len(qq)==1 else list(range(129,128+len(qq))))} if k<=136 else {(k,qq)for qq in wrds}
def prepare():
 A,cs=cases();(R/'allnames').write_text('\n'.join(A)+'\n');P=sorted({(int(k),q)for k,q in (x.split()for x in (R/'inherited').read_text().splitlines())});variants=set()
 for i,c,p,b,u in cs:variants|=near(*p[:2])
 q=P+sorted(variants-set(P));(R/'allqs').write_text('\n'.join(f'{k} {w}'for k,w in q)+'\n');print('ancestor source',len(cs),len(P),len(q))
def run(only):
 import numpy as np
 A,cs=cases();ind={s:i for i,s in enumerate(A)};qq=[(int(k),q)for k,q in (x.split()for x in (R/'allqs').read_text().splitlines())];qn={a:i for i,a in enumerate(qq)};P=len((R/'inherited').read_text().splitlines());Y=np.memmap(R/'allqs.bin',mode='r',dtype='u1',shape=(len(qq),len(A)));wt0=[wt(t)for t in A];wids={j:np.asarray([i for i,(k,q)in enumerate(qq[:P])if len(q)==j],dtype='int32')for j in range(1,10)}
 @lru_cache(100000)
 def inject(C):
  if len(C)>22:return [-1]*10
  yy=np.sort(Y[:P,C],axis=1);ok=(yy[:,1:]!=yy[:,:-1]).all(axis=1)
  return [-1]+[int(vv[ok[vv]][0])if ok[vv].any()else -1 for w,vv in wids.items()]
 seq=[]
 def conv(p):
  if not p:return -1
  k,q,ch=p;a=qn[k,q];h={int(Y[a,ind[t]]):conv(v)for t,v in ch};j=len(seq);seq.append((a,h));return j
 @lru_cache(100000)
 def proj(j,C,b,F):
  n=len(C);W=sum(wt0[t]for t in C)
  if b<=0:return -100000,None
  if n==1:return b*W,None
  if b<=1:return -100000,None
  full=inject(C)
  def nj(a,ch=[]):
   k,q=qq[a];return [k,q,ch]
  for w in range(1,10):
   if F>>(w-1)&1 and full[w]>=0:return (b-1)*W,nj(full[w])
  best=(-100000,None)
  if b>=3:
   for w in range(1,10):
    if not(F>>(w-1)&1)and full[w]>=0:best=(b-2)*W,nj(full[w]);break
  if j<0:return best
  a,h=seq[j];q=qq[a][1];f=1<<(len(q)-1);ds={}
  for t in C:ds.setdefault(int(Y[a,t]),[]).append(t)
  if len(ds)==1:
   z=proj(h.get(next(iter(ds)),-1),C,b,F);return z if z[0]>best[0] else best
  rem=b-2+bool(F&f);sc=0;chs=[]
  for v,g in sorted(ds.items(),key=lambda z:-len(z[1])):
   s,p=proj(h.get(v,-1),tuple(g),rem,F&~f)
   if s<0:return best
   sc+=s
   if p:chs.append([A[g[0]],p])
  return (sc,nj(a,chs))if sc>best[0]else best
 for i,c,p,b,u in sorted(cs,key=lambda z:z[0]!=36):
  if only and i not in only:continue
  C=tuple(ind[t]for t in c);j=conv(p);a0,h=seq[j];F=sum(1<<(w-1)for w in range(1,10)if w not in u);s0=meas(deploy(p,c,b,u))[0];best=s0;count=0
  for a in sorted((qn[x] for x in near(*p[:2])),key=lambda a:a!=a0):
   k,q=qq[a];f=1<<(len(q)-1);rem=b-2+bool(F&f);ds={};mp={}
   for t in C:
    x=int(Y[a,t]);v=int(Y[a0,t]);ds.setdefault(x,[]).append(t);h0=mp.setdefault(x,{});h0[v]=h0.get(v,0)+1
   imp=sum(len(ds[v])-max(hh.values())for v,hh in mp.items())
   if imp>min(45,len(c)//5):continue
   count+=1;sc=0;chs=[]
   for v,g in sorted(ds.items(),key=lambda z:-len(z[1])):
    ds0=[h.get(x,-1)for x in sorted(mp[v],key=mp[v].get,reverse=True)[:3]];gg=tuple(g)
    if len(mp[v])>1:ds0.append(j)
    s,t=max((proj(d,gg,rem,F&~f) for d in dict.fromkeys(ds0)),key=lambda t:t[0])
    if s<0:break
    sc+=s
    if t:chs.append([A[g[0]],t])
   else:
    if sc>best:
     out=[k,q,chs];z=deploy(out,c,b,u);assert meas(z)[0]==sc and min(z.values())>0;best=sc;wr(R/f'a-{i}.json',out);print('transport',i,len(c),s0,'->',best,'new root',k,q,'impurity',imp,flush=True)
  print('transposed',i,len(c),'variants',count,'best',best,flush=True);proj.cache_clear();inject.cache_clear()
if __name__=='__main__':
 if sys.argv[1]=='prep':prepare()
 else:run(set(map(int,sys.argv[2:])))
