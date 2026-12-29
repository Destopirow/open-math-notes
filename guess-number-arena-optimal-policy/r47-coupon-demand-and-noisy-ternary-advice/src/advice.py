"""Optimize over literal heads, old label revealed only after the first response."""
import json,struct,subprocess,itertools
from pathlib import Path
D=Path('work');meta=json.loads(Path('inputs/r46ranges.json').read_text())
labels=['41','32','40'];opts=[meta[y]['upper']for y in labels];paid=[meta[y]['paidUpper']for y in labels]
trip=[tuple(map(int,l.split()))for l in (D/'triples.txt').read_text().splitlines()]
class Price:
 def __init__(self,n):
  k='l'+labels[n];self.n=n;self.cap={};self.cache={};self.query=[];self.ids=open(D/(k+'.bank.idx'),'rb')
  for line in open(D/(k+'.caps')):
   w,i,u,_,_=map(int,line.split());self.cap[w,i]=min(u,opts[n])
  for line in open(D/(k+'.strong')):
   w,i,h=map(int,line.split());self.cap[w,i]=min(self.cap[w,i],h)
  self.p=subprocess.Popen(['work/server-tight','work/'+k+'.bank','server','-','work/'+k+'.in'],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,bufsize=1)
 def idx(self,w,m,q):
  self.ids.seek(4*(sum(10**a*max(4,a+2) for a in range(1,w))+q*max(4,w+2)+m));return struct.unpack('<i',self.ids.read(4))[0]
 def bounds(self,w,i):return self.cache.get((w,i),(0,self.cap[w,i],None))
 def get(self,w,i,threshold=0):
  k=w,i;lo,hi,p=self.bounds(w,i)
  if lo==hi or hi<threshold:return lo,hi,p
  self.p.stdin.write(f'{w} {i} {threshold}\n');self.p.stdin.flush();l=self.p.stdout.readline();assert l
  ww,ii,v,u,p2=l.split(' ',4);assert int(ww)==w and int(ii)==i
  v,u,p2=int(v),int(u),json.loads(p2);u=min(self.cap[k],hi,u);assert u>=v and u>=lo
  self.query.append([w,i,threshold,v,u]);self.cache[k]=max(v,lo),u,p if v<=lo and p else p2
  return self.cache[k]
 def close(self):
  self.p.stdin.close();assert self.p.wait()==0
def pack(x):return json.dumps(x,separators=(',',':'))
ps=[Price(i)for i in range(3)]
def row(q,m):w=len(q);q=int(q);return(w,*(p.idx(w,m,q)for p in ps),q,m)
seed=[row(q,m)for q,m in [('87041',1),('734026',2),('234081',2),('654702',2),('473402',2),('72104',1),('87104',1)]]
def vals(r,I):return [ps[j].bounds(r[0],r[j+1])for j in I]
def opt(I):
 I=list(I);best=-1;win=None
 def note(r,v):
  nonlocal best,win
  if v>best:best=v;win=r
 for r in seed:
  z=vals(r,I);u=sum(v[1]for v in z)
  for k,j in enumerate(I):
   if u<=best:break
   v=ps[j].get(r[0],r[j+1],best+1-u+z[k][1]);u+=v[1]-z[k][1];z[k]=v
  note(r,sum(a for a,b,p in z))
 print('start',I,best,'paid',sum(paid[j]for j in I),flush=True)
 data=[]
 for r in trip:
  u=sum(ps[j].bounds(r[0],r[j+1])[1]for j in I)
  if u>best:data.append((u,r))
 data.sort(reverse=True);seen=set();cnt=0
 for _,r in data:
  k=(r[0],*(r[j+1]for j in I))
  if k in seen:continue
  seen.add(k);z=vals(r,I);u=sum(v[1] for v in z)
  if u<=best:continue
  order=sorted(range(len(I)),key=lambda h:(opts[I[h]]-z[h][1],-I[h]),reverse=True)
  for h in order:
   j=I[h];v=ps[j].get(r[0],r[j+1],1+best-u+z[h][1]);u+=v[1]-z[h][1];z[h]=v
   if u<=best:break
  note(r,sum(v[0]for v in z));cnt+=1
  if cnt%200==0:print('active',I,cnt,best,flush=True)
 near=[(r,sum(v[1]for v in vals(r,I))) for _,r in data if sum(v[1]for v in vals(r,I))>best]
 u=max([best,sum(paid[j]for j in I),*(v for r,v in near)])
 v=[ps[j].get(win[0],win[j+1],0)for j in I];print('done',I,best,'up',u,'unresolved',len(near),'winner',win,'marginal',[(x,y)for x,y,p in v],'touched',cnt,'cache',[len(p.cache)for p in ps],flush=True)
 return dict(subset=I,best=best,upper=u,win=win,marginal=[[x,y]for x,y,p in v],trees=[p for x,y,p in v],upperGap=len(near),paid=sum(paid[j]for j in I))
if __name__=='__main__':
 out=[]
 for I in [[0,1],[0,2],[1,2],[0,1,2]]:
  out.append(opt(I));(D/'advice.json').write_text(pack(out)+'\n')
  for p in ps:(D/('price'+labels[p.n]+'.json')).write_text(pack(p.query)+'\n')
 for p in ps:p.close()
