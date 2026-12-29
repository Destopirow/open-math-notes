from templates import *
from functools import lru_cache
from collections import Counter,defaultdict
o=d/'work';result={}
for side in 'AB':
 nd=walk(side);aliases=defaultdict(list);ledger={}
 for line in (o/(side+'.aliases')).read_text().splitlines():
  a,w,k,q=line.split();aliases[a].append((int(k),q));assert int(w)==len(q)
 assert set(aliases)==set(nd)
 def build(ad,T,raw):
  H=sum(map(wt,T));h=max(map(wt,T))
  if raw is None: return lambda b,S:(max(0,(b+1)*h-H),None)
  k,q,ch=raw;f=grp(T,k,q);refs={obs(k,q,t):z for t,z in ch};paths=[(ts[0],build(ad+'.'+str(j),ts,refs.get(y))) for j,(y,ts) in enumerate(f.items())]
  choices=sorted(aliases[ad],key=lambda x:x!=(k,q));assert (k,q) in choices
  # Every accepted raw experiment individually induces exactly this unlabeled response partition.
  for u,s in choices:
   g=grp(T,u,s);assert {tuple(C) for C in g.values()}=={tuple(C) for C in f.values()}
  @lru_cache(None)
  def dp(b,S):
   best=max(0,(b+1)*h-H);p=None
   for u,s in choices:
    fee=1+bool(S>>len(s)&1)
    if b-fee<0 or (b-fee)*H<=best:continue
    j=S|1<<len(s);v=0;ch=[]
    for t,z in paths:
     x,r=z(b-fee,j);v+=x
     if r:ch.append([t,r])
    if v>best:best=v;p=[u,s,ch]
   return best,p
  return dp
 C,P,b,S,paths=nd['r'];dp=build('r',C,P);val,ret=dp(b,sum(1<<i for i in S))
 assert val==evalp(C,b,S,ret)[0];(o/(side+'.retimed.json')).write_text(json.dumps(ret,separators=(',',':'))+'\n');D=Counter();Ex=[]
 def compare(T,a,z,b1,b2,S1,S2,ad):
  if not a or not z:return
  k,q,children=a;u,s,new=z;og=grp(T,k,q);ng=grp(T,u,s);assert set(map(tuple,og.values()))==set(map(tuple,ng.values()))
  if len(q)!=len(s):D[(len(q),len(s))]+=1;Ex.append([ad,len(T),k,q,u,s,b1,b2])
  p={obs(k,q,t):v for t,v in children};n={obs(u,s,t):v for t,v in new}
  for j,(y,ts) in enumerate(og.items()):compare(ts,p.get(y),n.get(obs(u,s,ts[0])),b1-1-(len(q) in S1),b2-1-(len(s) in S2),S1|{len(q)},S2|{len(s)},ad+'.'+str(j))
 compare(C,P,ret,b,b,S,S,'r')
 r={};k,q,ch=P;u,s,ch2=ret;p={obs(k,q,t):v for t,v in ch};p2={obs(u,s,t):v for t,v in ch2}
 for y,ts in grp(C,k,q).items():r[str(y)]=[evalp(ts,b-1-(len(q) in S),S|{len(q)},p.get(y))[0], evalp(ts,b-1-(len(s) in S),S|{len(s)},p2.get(obs(u,s,ts[0])))[0]]
 result[side]={'new':val,'old':evalp(C,b,S,P)[0],'changed_shapes':Ex,'roots':r};print(side,result[side]['old'],val,len(Ex),r,flush=True)
(o/'retiming.json').write_text(json.dumps(result,sort_keys=True)+'\n')
