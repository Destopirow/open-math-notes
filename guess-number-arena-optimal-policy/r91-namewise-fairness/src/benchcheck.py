"""Verify selected portfolio in exact fractions and unfold every support policy for primitive replay."""
exec(compile(PRE:=__import__('pathlib').Path('src/literal.py').read_text().split('for name,(price,i)in')[0],'independent-primitive','exec'))
import itertools,copy
ins=J('inputs/mix.json');K=ins['names'];assert K==sorted(set(t for z in J('work/templates.json').values()for group in z['amb']for t in group));ns={t:i for i,t in enumerate(K)};its={}
for q,(c,i)in d['roots'].items():
 ck,_,groups,_=check(i);assert ck==c;its[q]=(c,[tuple(z)for z in groups])
def retarget(t,wrong): # Instantiates leaves only; all measured observables and stock are unchanged.
 def rec(i,cell):
  a=d['nodes'][i];q=a[0]
  if len(a)==1:
   pos=cell-wrong;assert len(pos)==1
   return ['S '+next(iter(pos))]
  by=defaultdict(set)
  for h in cell:by[obs(q,h)].add(h)
  z=[[ls,rec(j,by.pop(tuple(ls)))]for ls,j in a[1]];assert not by
  return [q,z]
 return rec(t,set(g))
def scan(n,cell,by,bal=6,u=frozenset(range(6,10)),at=None):
 if at is None and len({signal[y]for y in cell})==1 and not any(set(z)<=cell for z in edge):at=6-bal
 if len(n)==1:
  assert at is not None and n[0].startswith('S ')and n[0][2:]in cell and bal>=1
  for h in cell:assert h not in by;by[h]=(at,bal if h==n[0][2:] else -1)
  return
 q=n[0];w=len(q.split()[1]);dct=defaultdict(set)
 for h in cell:dct[obs(q,h)].add(h)
 for r,v in n[1]:scan(v,dct.pop(tuple(r)),by,bal-1-(w in u),u|{w},at)
 assert not dct
ledger=[]
for bench in ins['benchmarks']:
 w=list(map(F,bench['w']));a=F(bench['a']);b=F(bench['b']);B=F(bench['B'])
 assert min(w)>=0 and a>=0 and min(a*c+sum(sum(w[ns[i]]for i in ss)-max(w[ns[i]]for i in ss)for ss in groups)for c,groups in its.values())==b
 s=F(0);cc=F(0);f=defaultdict(F);ct=0
 for pp,k,mask in bench['y']:
  p=F(pp);m=int(mask);assert m >=0 and m < 1<<len(K) and p>0;s+=p;C,idx=d['roots'][k];wr={v for j,v in enumerate(K)if m>>j&1}
  tree=retarget(idx,wr);by={};scan(tree,set(g),by);assert sorted(by)==g
  assert sum(wt[y]*x for y,(x,v)in by.items())==C and {y for y,(_,v)in by.items()if v<1}==wr
  resp=hashlib.sha256(json.dumps(sorted((y,*v)for y,v in by.items()),separators=(',',':')).encode()).hexdigest()
  ledger.append([bench['mode'],str(B),pp,k,mask,C,375-len(wr),resp]);cc+=p*C
  for y in wr:f[y]+=p
  ct+=1
 delta=max(f.values());assert s==1 and cc==F(bench['cost']) and 1-delta==F(bench['floor'])
 if bench['mode']=='floor':assert delta==B and a==1 and cc==b-B*sum(w)
 else:assert cc==B and sum(w)==1 and delta==b-a*cc
 print(bench['mode'],str(B),'mean_C',cc,'all-name floor',1-delta,'policies',ct,'matching palette dual',a,b)
for row in ledger:print('physical',*row)
# Six explicitly disjoint missed pairs at C=611.
matching=[[0,1],[2,4],[3,5],[6,7],[8,11],[9,10]];assert sorted(sum(matching,[]))==list(range(12))
for i,j in matching:
 c,r=d['roots']['M'+str(1<<i|1<<j)];ck,bad,_,_=check(r);assert c==ck==611 and set(bad)=={hard[i],hard[j]}
print('six disjoint tickets: C=611; fair 5/6; realized miss pairs',matching)
# Unrestricted lower cost of p=5/6: uniform hard45 witness against every deterministic policy,
# including those above the old 620 search horizon. The straight line is already >=45 at e>=33.
for e in range(33):
 mx=max(int(l.split()[39+e])for l in P('p87/cert/price.tsv').read_text().splitlines())
 assert mx<=35+F(4,13)*e
assert 35+F(4,13)*33>=45
print('unrestricted 5/6 price at least',585+(F(45*5,6)-35)*F(13,4))
