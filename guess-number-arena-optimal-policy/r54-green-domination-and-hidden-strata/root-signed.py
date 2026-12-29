import pathlib,json,itertools as I,collections as C,math,bisect,sys
from functools import lru_cache
root=pathlib.Path(sys.argv[1]); cert=json.loads((root/'cert/signed.json').read_text()); digits='0123456789'; targets=[]
for s in ['0345681','0345682','0345689','012345678']:
 targets.extend(map(''.join,I.permutations(s)))
assert len(targets)==378000 and sum(math.factorial(9-len(t)) for t in targets)==393120
def read(mode,q,t):
 if mode==137:return sum(t.find(x)>=0 for x in q)
 if mode==138:
  tails=[]
  for ch in q:
   x=t.find(ch)
   if x>=0:
    i=bisect.bisect_left(tails,x)
    if i<len(tails):tails[i]=x
    else:tails.append(x)
  return len(tails)
 if mode==139:return tuple(sum(t.find(q[i:i+k])>=0 for i in range(len(q)-k+1)) for k in range(len(q),1,-1))
 c=mode-128;assert (c==0 and len(q)==1) or (0<c<len(q))
 return (sum(q[i]==t[i] for i in range(min(c,len(t)))),sum(q[i]==t[i] for i in range(c,min(len(q),len(t)))))
def bands(S,q,k):
 d=C.defaultdict(list)
 for t in S:d[read(k,q,t)].append(t)
 return d
def evaltree(S,p,b,used):
 assert S and b>=0
 if p is None:
  bymass=C.Counter(map(len,S));mass=bymass[9]+2*bymass[7];high=2 if bymass[7] else 1;score=(b+1)*high-mass
  return (score,1,len(S)-1,0) if score>0 else (0,0,0,len(S))
 k,q,children=p;cost=2 if len(q) in used else 1;assert b>=cost
 d=bands(S,q,k);m={}
 for name,sub in children:
  x=read(k,q,name);assert name in d[x] and x not in m;m[x]=sub
 return tuple(sum(s) for s in zip(*(evaltree(V,m.get(y),b-cost,used|{len(q)}) for y,V in d.items())))
for name,P in [('80655437','base'),('80655431','alt')]:
 # plan stored with actual spelling; literal cohort named by raw G first
 plans=json.loads((root/f'cert/{P}-glue.plan.json').read_text()); rows=bands(targets,name,132); assert len(rows)==24
 t=cert[name];actual={}
 for reply,S in rows.items():
  key=''.join(map(str,reply));v=t['choices'][key]
  if v[0]=='tree':p=plans
  elif v[0]=='hold':p=None
  else:
   kind,q=v;p=[{'G':128 if len(q)==1 else 129,'R':139,'L':138,'Y':137}[kind],q,[]]
  v=evaltree(S,p,8,{8,9});assert tuple(t['per_reply'][key])==v,(name,key,v,t['per_reply'][key]);actual[key]=v
 agg=tuple(map(sum,zip(*actual.values())));assert agg==tuple(t['composite_Y9']);print(name,actual['12'],agg, '24 exact branches',flush=True)
