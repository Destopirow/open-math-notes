from finish import *
from diameter import caps,capacity
from witness import trace,weight
def load_policies():
 policies=defaultdict(list)
 for file in ('policies.jsonl','fresh.jsonl'):
  for v in map(json.loads,open(file)):policies[v['j']].append(v)
 return {j:max(a,key=lambda x:x['score'])for j,a in policies.items()}
def ledger():
 B,Z=combined();P=redp();G=redp(['gset']);C=caps();w=load_policies()
 Q=singletons(defaultdict(list))
 A=quote(B,Z,{(j,I,i):p for (j,I),p in Q.items()for i in range(3)})
 long=Path('long.txt').read_text().split()
 assert list(map(int,long[:4]))==[248,646653,597,31]
 assert B[9414]['r'][10:13]==[2,3,6] and len(B[9414]['T'])==38
 C[9414]=min(C[9414],max(capacity(6,6,38),int(long[3])))
 for v in rows(A):
  j=v['j'];z=B[j];l,u=v['low'],v['high'];ct=v['ct']
  f,y,a,r,g=v['before'];f=v['fresh'];a=min(a,C[j])
  if j in P:
   assert l==P[j][0]
   r=min(r,P[j][1])
  if j in G:
   assert l==G[j][0]
   g=min(g,G[j][1])
  new=[f,y,a,r,g];upper=min(u,max(l,*new))
  v.pop('gain');v.pop('fresh')
  low=l
  if j in w:
   policy=w[j];low=policy['score'];q=policy['tree'][0];assert policy['low']==l
   mode='F' if len(q.split('.')[1])<=3 else q[0]
   assert low<=new['FYLRG'.index(mode)]
   v['action']=q
  assert l<=low<=upper<=u,(j,l,low,upper,u)
  assert j not in P or low==upper,(j,low,upper)
  v.update(after=new,lower=low,upper=upper,delta=ct*(low-l),drop=ct*(u-upper),closed=low==upper)
  yield v
def count(L):
 return dict(classes=len({v['j'] for v in L}),roles=len(L),hist=sum(v['ct']for v in L),delta=sum(v['delta']for v in L),drop=sum(v['drop']for v in L))
def summary(L):
 R={}
 for k,S in [('all',L),('known',[v for v in L if v['exact']]),('once',[v for v in L if not v['exact']])]+[(k,[v for v in L if v['site']==k])for k in ('raw','atlas','sorter')]:
  R[k]=dict(total=count(S),closed=count([v for v in S if v['closed']]),lower=count([v for v in S if v['delta']]),upper=count([v for v in S if v['drop']]))
 t=R['all']['total'];lo=1200826+t['delta'];hi=1250922-t['drop'];R['conditional']=[lo,hi,hi-lo]
 R['new_red_cases']=count([v for v in L if v['j']in redp()])
 return R
if __name__=='__main__':
 A=list(ledger());assert len(A)==len({v['f']for v in A})==416
 S=summary(A)
 Path('ledger.jsonl').write_text(''.join(dump(x)for x in A))
 Path('summary.json').write_text(json.dumps(S,indent=2)+'\n')
 print(S)
 for v in A:
  if v['delta']:print(v['j'],v['f'],v['site'],v['ct'],v['action'],v['low'],v['lower'],v['upper'],v['delta'])
