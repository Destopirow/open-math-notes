"""Second literal author-side replay; independent of the C++ mode and mask encoders."""
from collections import defaultdict
from math import factorial
from pathlib import Path
import functools,itertools,json
D=Path('work')
rd=lambda p:json.loads(Path(p).read_text())
@functools.lru_cache(65000)
def obs(t,k,q):
 if k==137:return sum(a in t for a in q)
 if k==138:
  z=[0]*(len(t)+1)
  for a in q:
   v=[0]
   for i,b in enumerate(t):v.append(max(v[-1],z[i+1],z[i]+int(a==b)))
   z=v
  return z[-1]
 if k==139:return tuple(sum(q[i:i+l]in t for i in range(len(q)-l+1))for l in range(2,len(q)+1))
 flags=[q[i]==t[i:i+1]for i in range(len(q))];return (sum(flags[:k-128]),sum(flags[k-128:]))
def weight(t):return factorial(9-len(t))
def price(S,b,F,p,cue=None):
 h=max(weight(t)for t in S);mass=sum(map(weight,S))
 if p is None:
  v=max(0,(b+1)*h-mass);return (v,1,len(S)-1,0)if v else(0,0,0,len(S))
 k,q,children=p
 if k==0 and q=='label':
  assert cue is not None and b>=1
  gs=defaultdict(list)
  for t in S:gs[t in cue].append(t)
  ch={}
  for t,z in children:
   assert t in S and (t in cue)not in ch;ch[t in cue]=z
  return tuple(map(sum,zip(*(price(g,b-1,F,ch.get(y),None)for y,g in gs.items()))))
 w=len(q);assert 1<=w<=9 and q.isdigit()and(k in [137,138,139]or(w==1 and k==128)or(128<k<128+w));fee=1+(not(F>>w&1));assert fee<=b
 gs=defaultdict(list)
 for t in S:gs[obs(t,k,q)].append(t)
 choices={}
 for t,a in children:
  assert t in S;v=obs(t,k,q);assert v not in choices;choices[v]=a
 return tuple(map(sum,zip(*(price(s,b-fee,F&~(1<<w),choices.get(v),cue)for v,s in gs.items()))))
def act(w,q,m):return (137+m if m<3 else 128 if w==1 else 126+m,str(q).zfill(w))
def literal():
 old=rd('inputs/installed.json');C=rd('inputs/names.json');src=rd('inputs/physical.json')[-1];assert src['prefix']==[['Y','000344568',0,[9]],['G','80655437',4,[1,2]]]
 # Digits before the stop marker k in a 10-permutation form an ordered k-tuple not containing k.
 n=W=0;actual=set()
 for k in range(10):
  for p in itertools.permutations('0123456789'.replace(str(k),''),k):
   s=''.join(p);n+=1;W+=weight(s)
   if sum(c in s for c in '000344568')==9 and obs(s,132,'80655437')==(1,2):actual.add(s)
 assert (n,W,len(actual))==(986410,3628800,7329)and actual==set(C)
 roots=rd('work/ledger.json');new=rd('work/installed-new.json');assert list(price(C,8,254,old))==roots['old']and list(price(C,8,254,new))==roots['new']
 assert roots['old']==rd('inputs/carry.json')['others'][-1]and roots['oldglobal']==rd('inputs/r45.json')['candidate']
 parent=defaultdict(list)
 for t in C:parent[obs(t,*old[:2])].append(t)
 A=parent[(4,1)];B=parent[(3,2)];C40=parent[(4,0)];Sall=A+B;recs=[]
 for y,S in [('41',A),('32',B),('40',C40),('j',Sall)]:
  assert (D/(y+'.in')).read_text().splitlines()==[f'{t} {weight(t)}'for t in S]
  cnt=0;sig=None
  for l in (D/f'{y}.gate').read_text().splitlines():
   if l.startswith('row'):
    _,v,u,p=l.split(' ',3);v=int(v);u=int(u);sig=price(S,7,126,json.loads(p));assert sig[0]==v<=u;cnt+=1
  recs.append([y,cnt,sig])
 tabs={}
 for y,S in [('41',A),('32',B)]:
  tabs[y]={}
  for w,i,l,h,p in rd(f'work/front{y}.json'):
   assert p is not None and price(S,7,126,p)[0]==l<=h;tabs[y][w,i]=(l,h,p)
 front=rd('work/front.json');vecs={tuple(r[1][:3]):tuple(r[0])for r in front['front']}
 for line in (D/'spells.txt').read_text().splitlines():
  w,i,j,m,q=map(int,line.split());head=act(w,q,m);v=[]
  for y,S,id in [('41',A,i),('32',B,j)]:
   l,h,p=tabs[y][w,id];assert l==h
   # The replay is on the actual spelled head, not merely its representative.
   v.append(price(S,7,126,[*head,p[2]])[0])
  assert tuple(v)==vecs[w,i,j]
 G=rd('work/groups.json')
 for r in range(1,6):
  a=G[str(r)]['41'];b=G[str(r)]['32'];assert a==[t for t in A if obs(t,138,'87041')==r]and b==[t for t in B if obs(t,138,'87041')==r]
  for line in (D/f'u{r}.price').read_text().splitlines():
   bal,s,l,h,p=line.split(' ',4);S=[t for i,t in enumerate(a+b)if int(s)>>i&1];assert price(S,int(bal),94,json.loads(p))[0]==int(l)==int(h)
 options={}
 for nm in ['j',*['u'+str(r)for r in range(1,6)]]:
  if nm=='j':S=Sall;c=set(A);bal=7;F=126
  else:
   cell=G[nm[1:]];S=cell['41']+cell['32'];c=set(cell['41']);bal=6;F=94
  ls=(D/(nm+'.option')).read_text().splitlines()
  for row in ls[:-1]:
   tag,l,h,p=row.split(' ',3);assert tag=='row'and price(S,bal,F,json.loads(p),c)[0]==int(l)<=int(h)
  tag,l,h,cnt=ls[-1].split();assert tag=='final'and l==h;options[nm]=int(l)
 result=dict(options=options,worlds=n,mass=W,parents=recs,frontPrices={k:len(v)for k,v in tabs.items()},sig=roots['new']);(D/'literal.json').write_text(json.dumps(result,separators=(',',':'))+'\n');print(result)
if __name__=='__main__':literal()
