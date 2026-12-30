import itertools, math, json
from pathlib import Path
from collections import defaultdict,Counter
from functools import lru_cache
from fractions import Fraction as F
@lru_cache(None)
def lab(a,t):
 k,q,*s=a.split()
 if k=="G":
  h=[int(j<len(t) and x==t[j])for j,x in enumerate(q)]
  return (sum(h[:int(s[0])]),sum(h[int(s[0]):]))if s else (sum(h),)
 if k=="Y":return (sum(x in t for x in q),)
 if k=="R":return tuple(sum(q[i:i+j]in t for i in range(len(q)-j+1))for j in range(len(q),1,-1))
 assert k=='L';z=[0]*(len(t)+1)
 for x in q:
  p=z.copy()
  for j,y in enumerate(t,1):z[j]=max(p[j],z[j-1],p[j-1]+(x==y))
 return (z[-1],)
def split(a,g):
 d=defaultdict(list)
 for t in g:d[lab(a,t)].append(t)
 return d
def makeboard():
 g=[]
 for n in range(6,10):
  for a in itertools.permutations('0123456789'.replace(str(n),''),n):
   if not set('034568').issubset(a):continue
   if any((sum(a[i]==q[i]for i in range(c)if i<n),sum(a[i]==q[i]for i in range(c,min(n,len(q)))))!=r for q,c,r in [('80655437',4,(1,2)),('8016513',5,(1,1)),('815164',3,(0,0))]):continue
   g.append(''.join(a))
 assert len(g)==375
 return sorted(g)
def act(k,q):
 return ('G '+q+(' '+str(k-128)if len(q)>1 else ''))if k<137 else {137:'Y ',138:'L ',139:'R '}[k]+q
def w(t):return math.factorial(9-len(t))
def pay(trees,g,b,U):
 if trees is None:
  best=min(g,key=lambda t:(-w(t),t));trees=['guess',best] if (b+1)*w(best)>sum(map(w,g))else ['pass']
 if trees[0]=='guess':return {t:b if t==trees[1]else -1 for t in g}
 if trees[0]=='pass':return dict.fromkeys(g,0)
 k,q,e=trees;a=act(k,q);ds=split(a,g);ans={lab(a,t):sub for t,sub in e};assert len(ans)==len(e)and all(t in g for t,sub in e)
 return {t:y for r,h in ds.items()for t,y in pay(ans.get(r),h,b-1-(len(q)in U),U|{len(q)}).items()}
if __name__=='__main__':
 g=makeboard();p=json.load(open('pins/parent375.json'));d=split('G 4860 2',g);m=pay(p,g,6,{6,7,8,9});s={lab('G 4860 2',t):v for t,v in p[2]};f=open('cert/site.txt','w')
 for j,(r,h)in enumerate(sorted(d.items())):
  print(j,r,len(h),sum(map(w,h)),sum(w(t)*m[t]for t in h),Counter(m[t]for t in h),s[r][:2] if r in s else None)
  print(j,*h,file=f)
