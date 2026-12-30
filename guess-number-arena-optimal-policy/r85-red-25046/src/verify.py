from prepare import *
from upper85 import run as globalupper
from pricing import Front
from contextlib import redirect_stdout
from io import StringIO
K={0:(0,0,0,0),1:(0,0,0,1),2:(0,0,1,2),3:(0,0,0,2),5:(0,0,1,3)}
gs={r:tuple(split('R 25046',range(129))[k])for r,k in K.items()};world=list(range(129))
E={(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)};edges={};V=sorted(set(j for e in E for j in e))
def results(r,j,md,u,path=None):
 ls=P(path or f'work/out-{r}.log').read_text().splitlines();a=[]
 for idx,l in enumerate(ls):
  if not l.startswith(f'{j} {r} '):continue
  _,_,cheap,mode,v,relax,js=l.split(maxsplit=6)
  if int(mode)!=md:continue
  t=json.loads(js)if js!='-'else None
  if int(v)>=0 and relax=='0':
   g=gs[r];tr=compile(t,g,4,U|{5});vec=[trace(tr,i,4,U|{5})for i in g];assert min(vec)>=1 if md==0 else sum(x<=0 for x in vec)<=1
   assert sum(u[i]*z for i,z in zip(g,vec))==int(v)
  a.append((int(v),int(relax),t,int(cheap)))
 # md=0 request emits twice per (opt,kind); collapse duplicate-neighbor by actual request.
 if len(a)==8:a=a[::2]
 assert len(a)==4
 return a
def best(r,md,j=0,u=None,path=None):
 u=TILT[j]if u is None else u;rows=results(r,j,md,u,path);v,f,t,_=max(rows[:2],key=lambda x:x[0]);assert f==0;return v,t,max(x[0]for x in rows[2:])
def hard():
 assert [len(gs[r])for r in K]==[45,42,15,19,8];assert [sum(w[i]for i in gs[r])for r in K]==[47,42,18,22,9]
 assert [len(P(f'work/low-25046-{r}.tsv').read_text().splitlines())for r in (0,1,2,3)]==[0,0,3,3]
 for r in (0,1):
  # At least ceil((n-1)/4)=11 distinct labels for a viable paid middle.
  req=P(f'work/need-25046-{r}.tsv').read_text().split();assert req[:4]==['0','2','-100','11']and all(x=='1'for x in req[4:]);assert len(req[4:])==len(gs[r])
  vi=[s.split()for s in P(f'work/viable-{r}.log').read_text().splitlines()if s.startswith('possible')]
  want=['02','020']if r==0 else['14','140'];assert [x[2]for x in vi]==want
  for x in vi:
   gg=sorted(tuple(sorted(v))for v in split(command(int(x[1]),x[2]),gs[r]).values())
   recovered=sorted(tuple(i for j,i in enumerate(gs[r])if int(t.split(':')[0])>>j&1)for t in x[5:]);assert gg==recovered
   assert int(x[3])==(r==0)
  # The two widths are distinct continuation stocks, but induce the same literal subsets here.
  assert {tuple(v)for v in split(command(129,want[0]),gs[r]).values()}=={tuple(v)for v in split(command(129,want[1]),gs[r]).values()}
  paidrow=results(r,0,2,w);assert all(a[0]<0 for a in paidrow if a[3]==0)
  if r==0:
   for x in vi:
    cells=[z.split(':')for z in x[5:]];assert [list(map(int,z[1:4]))for z in cells]==[[12,-100000000,10],[11,11,11],[11,11,11],[11,11,11]]
   assert best(0,0)[2]<0
  else:assert best(1,0)[0]==best(1,0)[2]==42
 row=P('work/refined-25046-0.tsv').read_text().split();assert row[:2]==['4095','1']and row[4]=='7'
 for k,q in zip(row[5::2],row[6::2]):
  ps=split(command(int(k),q),list(gs[0][:12]));pair=[tuple(g)for g in ps.values()if len(g)>1];assert len(pair)==1 and len(pair[0])==2;edges[pair[0]]=(int(k),q)
 assert set(edges)==E and len(V)==9 and [i for i in V if w[i]!=1]==[5] and w[5]==2
 # Cover/matching certificates for Z; every signed endpoint individually attainable.
 match=[(0,8),(1,11),(2,4),(6,7)];cover={8,1,2,7};assert len(set(sum((list(e)for e in match),[])))==8 and set(match)<=E and all(set(e)&cover for e in E)and 5 not in set(sum((list(e)for e in match),[]))
 print('hard 45/42: paid middle impossible, fresh 1 representative per width 2 and 3; 12-cell compulsory pair; graph',sorted(E),'cover',sorted(cover),'matching',match)
 # Rotate the length-five word: compare actual name-by-name membership, not just cardinalities.
 ds=split('R 25046',world);es=split('R 50462',world);assert tuple(es[K[0]])==gs[0]and tuple(es[K[1]])==gs[1]
 assert [[len(set(a)&set(b))for b in es.values()]for a in ds.values()]==[[45,0,0,0,0,0],[0,42,0,0,0,0],[0,0,5,0,3,0],[0,0,0,13,0,2],[0,0,0,7,0,12]]
 print('R50462 shares 87 hard names and width-five state exactly; not the same first signal')
def middle_for(e,loss):
 _,base,_=best(0,2);k,q=edges[e];a=[k,q,[[C[e[0]],['pass']if loss is None else ['guess',C[next(i for i in e if i!=loss)]]]]]
 return [base[0],base[1],[[s,a if s==C[0]else t]for s,t in base[2]]]
def tree(opts):return compile([139,'25046',[[C[gs[r][0]],opts[r]]for r in gs]],world,5,U)
def paid_cut(r,j):
 # A paid strict policy is the all-ones vector plus the middle singleton mask.
 u=TILT[j];v,t,hi=best(r,0,j);W=sum(u[i]for i in gs[r])
 if 2*W<=v:return
 rows=[list(map(int,l.split()))for l in P(f'work/need-25046-{r}.tsv').read_text().splitlines()]
 for tag,md,lb,ar,*a in rows:
  if md or lb>v or a!=[u[i]for i in gs[r]]:continue
  b=W;s=0
  while b<=lb:b+=sorted(a,reverse=True)[s];s+=1
  if ar<=s+math.ceil((len(a)-s)/4):return
 raise AssertionError((r,j,'incomplete paid cap'))
def fixed():
 opt={};native={}
 for r in [1,2,3,5]:
  v,t,hi=best(r,0);assert v==hi;opt[r]=t;native[r]=v
  if r!=1:paid_cut(r,0)
 assert native=={1:42,2:29,3:32,5:18}
 views={1:[],2:[]}
 for e in sorted(E):
  for loss in [None,*e]:
   tr=tree({**opt,0:middle_for(e,loss)});v=[trace(tr,i)for i in world];mode=1 if loss is None else 2
   assert all(v[i]==(1-(int(i in e)if loss is None else 2*int(i==loss)))for i in gs[0]);assert all(v[i]==1 for i in gs[1]);assert min(v[i]for i in world if i not in V)>=1
   value=sum(x*y for x,y in zip(w,v));assert value== (168-sum(w[i]for i in e)if loss is None else 168-2*w[loss])
   views[mode].append(dict(pair=e,loss=loss,score=value,tree=tr))
 save('work/fixed-tickets.json',views)
 for m in [1,2]:
  assert max(x['score']for x in views[m])==166
 # Fixed root best possible shared floors, native values at fixed floor one cannot be inferred from these.
 print('fixed RED native Z/S=166/166; max per-name floors 3/4 and 7/9; S native-optimal through 3/4, then 172-8*r')
 probes=[]
 for j,(a,b)in enumerate([(1,0),(0,1),(1,1),(2,1),(1,2)]):
  u=[w[i]+1000*(a*(i==71)+b*(i==72))for i in world];v,t,hi=best(2,0,j,u,'work/probe-out.log');assert v==hi
  # All unseen paid middles have (x,y)<=(2,2); for a paid tie in bonus, a native >28
  # would appear in the exact native paid catalog. Check all such candidates via same run.
  assert v>=2000*(a+b)+28
  tr=tree({**opt,2:t,0:middle_for((0,8),None)});vv=[trace(tr,i)for i in world];p=[vv[71],vv[72],sum(w[i]*vv[i]for i in gs[2]),vv[gs[1][0]]];probes.append([p,tr])
 assert [t[0][:3]for t in probes]==[[2,2,28],[1,3,20],[2,2,28],[2,2,28],[1,3,20]]
 assert C[71:73]==['176250348','176250384']and C.index('176450328')in gs[1]
 save('work/coupon-tickets.json',probes)
 print('three requested coupons, ordered as 348/384/328: maximal profiles (2,2,1) and (1,3,1); their best 15-cell native 28/20 vs unconstrained 29')
def lotteries():
 for m in [1,2]:
  x=get(f'cert/joint-{m}-score.json');d={t:F(z)for t,z in x['d'].items()};u=TILT[m];k=math.lcm(*[v.denominator for v in d.values()]);fr=Front(m)
  D=[d.get(t,0)for t in C];paid=max(F(s)+sum(p*(vv-1)for p,vv in zip(D,v)) for q,v,s in fr.oracle(D,onlypaid=True))
  hard0=sum(u[i]for i in gs[0])-(min(sum(u[i]for i in e)for e in E)if m==1 else 2*min(u[i]for i in V));hard1=sum(u[i]for i in gs[1]);h=[hard0,hard1]
  for r in [2,3,5]:
   v,t,hi=best(r,0,m);paid_cut(r,m);assert v==hi;h.append(v)
  red=F(sum(h),k)-sum(D);assert red==paid==F(x['value'])==[F(353,2),F(14055,79)][m-1]
  mix=[F(0)for i in world];ps=score=rp=0
  for z in x['tickets']:
   p=F(z['p']);assert p>0;t=z['tree'];q=z['q'];assert t[0]==('R 25046'if q=='R'else 'G '+q+' 4');v=[trace(t,i)for i in world];assert (min(v)>=0 and v.count(0)<=2)if m==1 else sum(i<=0 for i in v)<=1
   s=sum(a*b for a,b in zip(w,v));assert s==z['s'];ps+=p;score+=p*s;rp+=p*(q=='R');mix=[a+p*b for a,b in zip(mix,v)]
  i=54;assert i in gs[1]and C[i]=='126857304';assert all(max(v[g.index(i)]for g, rows in groups.items()if i in g for v,t in rows)<=1 for q,groups in fr.d.items());assert min(mix)==1 and ps==1 and score==paid and rp==[F(1,4),F(4,79)][m-1]
  print('paid + R25046',m,'exact largest floor=1; exact F(1)',paid,'R share',rp,'full tickets',len(x['tickets']),'tilted cell supports divided by',k,h)
def globalcheck():
 caps=[F(20740681,115600),F(33591,187)]
 for m in [1,2]:
  with redirect_stdout(StringIO())as out:c=globalupper(m,False)
  assert c==caps[m-1];print(out.getvalue().splitlines()[0]);d={t:F(z)for t,z in get(f'cert/global85-{m}.json')['price'].items()};s=sum(d.values());out87=sum(d.get(C[i],0)for i in world if i not in set(gs[0])|set(gs[1]))
  # Both red roots have hard payouts <=1 and maxima <=3 on all other names.
  old=Front(m).cheap['R 50462'][0];assert old==171;assert max(166+2*out87,old+2*out87,154+2*s,149+2*s)<c
  av=[F(0)]*129;value=ps=0
  for row in get(f'cert/primal-{m}.json'):
   p=F(row['p']);t=row['tree'];v=[trace(t,i)for i in world];sc=sum(a*b for a,b in zip(w,v));assert p>0 and sc==row['s']and ((min(v)>=0 and v.count(0)<=2)if m==1 else sum(x<=0 for x in v)<=1);av=[x+p*y for x,y in zip(av,v)];ps+=p;value+=p*sc
  assert ps==1 and min(av)>=1 and value==(F(10375,58)if m==1 else F(19191,107))
  print('all opening interval',m,value,c,'R50462 centered cap',171+2*out87)
hard();fixed();lotteries();globalcheck()
