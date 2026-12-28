from fractions import Fraction as Q
from functools import cache
from pathlib import Path
import json
def calc(s):
 L={};pairs={};low=Q(1,4);high=Q(4)
 for l in s.splitlines():
  w=l.split()
  if w[0]=='threshold':
   A,t,lo,hi,z,zh=map(int,w[1:]);assert lo==hi;L[A,t]=lo
  if w[0]=='possible':
   z,c=map(int,w[1:3]);v=[tuple(map(int,x.split(':'))) for x in w[3:]];assert all(l==h for l,h in v);pairs[z]=[c,[l for l,h in v]]
  if w[0]=='stats':n,j,sz,cap,*_=map(int,w[1:])
 full=sz-1;m=sz.bit_length();assert j==m-1
 def subs(A):
  s=A
  while True:
   yield s
   if not s:return
   s=(s-1)&A
 @cache
 def nog(k,A):
  if k==0:return -100000 if A else 0
  return max(L[B,0]+nog(k-1,B^A) for B in subs(A))
 def best(p):
  d={}
  for x,y in p:
   if y>-10000:d[x]=max(d.get(x,-100000),y)
  return d
 @cache
 def opt(k,A):
  if k==0:return {}
  return best((t,L[B,t]+nog(k-1,A^B)) for B in subs(A) for t in range(cap+1) if (B,t) in L)
 def force(k,z):
  v=pairs[z][1];score=lambda B:sum(v[i]for i in range(j)if B>>i&1)
  lines=[(v[j],score(B)+nog(k-1,full^B)) for B in subs(full)]
  for B in subs(full):
   for t,y in opt(k-1,full^B).items():lines.append((t,y+score(B)))
  return best(lines)
 def hull(d):
  a=[]
  for t,b in sorted(d.items()):
   while a:
    p,c,x=a[-1];v=Q(c-b,t-p)
    if x is None or v>x:break
    a.pop()
   a.append((t,b,v if a else None))
  out=[]
  for i,(t,b,x) in enumerate(a):
   x=max(x,low)if x is not None else low;y=min(a[i+1][2],high) if i+1<len(a) else high
   if y>x:out.append([str(x),str(y),t,b])
  return out
 ev=lambda d,x:max(b+t*x for t,b in d.items())
 uf={k:opt(k,full)for k in range(1,m+1)};ff={(k,z):force(k,z)for k in uf for z in pairs}
 hs={k:hull(d)for k,d in uf.items()};fs={(k,z):hull(d)for (k,z),d in ff.items()};cuts={low,high}
 for h in [*hs.values(),*fs.values()]:
  for a,b,_,_ in h:cuts|={Q(a),Q(b)}
 cuts=sorted(cuts)
 def chain(x):
  zs=[z for z in pairs if ev(ff[1,z],x)==ev(uf[1],x)];assert zs
  return [sorted(z for z in zs if ev(ff[k,z],x)==ev(uf[k],x))for k in uf]
 pieces=[]
 for i,x in enumerate(cuts):
  pieces.append([str(x),str(x),chain(x)])
  if i+1<len(cuts):y=cuts[i+1];pieces.append([str(x),str(y),chain((x+y)/2)])
 groups=[]
 for a,b,v in pieces:
  if groups and groups[-1][-1]==v:groups[-1][1]=b;groups[-1][3]=a==b
  else:groups.append([a,b,a==b,a==b,v])
 return {'n':n,'star':j,'range':[str(low),str(high)],'possible':pairs,'unrestricted':hs,'forced':{str(z):{k:fs[k,z]for k in uf}for z in pairs},'optimal-singleton-extension':groups}
if __name__=='__main__':
 d=Path(__file__).resolve().parent.parent/'work';r=[calc((d/f'd{y}.out').read_text())for y in [11,21]];(d/'tilt.json').write_text(json.dumps(r,separators=(',',':'))+'\n')
 for g in r:print(g['n'],g['unrestricted'],g['optimal-singleton-extension'])
