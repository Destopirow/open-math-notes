import pathlib,json,itertools as I,collections as C,math,bisect,sys,csv
from functools import lru_cache
root=pathlib.Path(sys.argv[1]);  digits='0123456789'; targets=[]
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

prior=json.loads((root/'inputs/r54-signed.json').read_text()); comp=json.loads((root/'extra/composite.json').read_text())
values=json.loads((root/'cert/value.json').read_text())['B']
for name,pfix,coupon in [('80655437','inputs/ideal.plan.json','cert/coupon.tsv'),('80655431','cert/horizon.plan.json','extra/alt-coupon.tsv')]:
 rows=bands(targets,name,132); cp=C.defaultdict(dict)
 for v in csv.DictReader((root/coupon).open(),delimiter='\t'):
  r=v['reply'].zfill(2); mode=int(v['mode']);m=128+mode if mode<10 else 127+mode
  cp[r][v['first-child-representative']]=[m,v['question'],[]]
 actual=[]; gaps=[]
 for r,S in rows.items():
  key=''.join(map(str,r));v=prior[name]['choices'][key]
  if v[0]=='tree':p=json.loads((root/pfix).read_text())
  elif v[0]=='hold':p=None
  else:
   kind,q=v;p=[{'G':128 if len(q)==1 else 129,'R':139,'L':138,'Y':137}[kind],q,[]]
  a=evaltree(S,p,8,{8,9}); row=comp[name]['all_24'][key];assert tuple(row['previous'])==a,(name,key,a,row)
  selected=a
  if key in cp:
   d=cp[key]; pp=d.pop('-');pp[2]=list(d.items());b=evaltree(S,pp,8,{8,9});assert b==tuple(row['candidate']);assert b[1:]==(len(S),0,0)
   selected=max(a,b,key=lambda z:z[0]);mass=sum(math.factorial(9-len(t)) for t in S);ub=max(6*mass,8*max(math.factorial(9-len(t)) for t in S)-mass);gaps.append((key,b[0],ub))
  assert selected==tuple(row['taken']);actual.append(selected)
  if name=='80655431' and key=='12':
   for kind in ['mixed','all','guard','horizon']:
    p=json.loads((root/f'cert/{kind}.plan.json').read_text()); z=evaltree(S,p,8,{8,9});assert z==tuple(values[kind]['C12']);print(kind,z)
 agg=tuple(map(sum,zip(*actual)));assert agg==tuple(comp[name]['score']);print(name,agg,'24 exact branches',gaps,flush=True)
 if name=='80655437':assert sum(max(0,a-b) for _,a,b in gaps)==15
