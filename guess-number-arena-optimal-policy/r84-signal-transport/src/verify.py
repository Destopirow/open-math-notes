from fair import *
from assemble import signatures,rows as best
from upper84 import run as rootwise
def physical(q,r,filename,tag,md,weights):
 ls=[l.split(maxsplit=6)for l in P(filename).read_text().splitlines()if l.startswith(f'{tag} {r} ') and int(l.split()[3])==md]
 assert len(ls)==4;g=split('L '+q,range(129))[r,];ans=[]
 for t,j,fr,m,val,f,tr in ls:
  value=int(val)
  if value>=0 and not int(f):
   tree=compile(json.loads(tr),g,4,U|{3});vv=[trace(tree,i,4,U|{3})for i in g];assert (min(vv)>=1 if md==0 else sum(x<=0 for x in vv)<=1)and value==sum(v*weights[i]for i,v in zip(g,vv))
  ans.append(value)
 return max(ans[:2]),max(ans[2:])
def check():
 dd=get('cert/global-upper-2.json')['price'];u=[53*w[i]+int(53*F(dd.get(t,0)))for i,t in enumerate(C)];groups={}
 for q in edges:
  g=split('L '+q,range(129));sg=signatures(q);assert {tuple(p)for si,p,bad,r in sg}==set(edges[q]) and all(set(si)==prem[q]for si,p,bad,r in sg)
  assert 'fresh-bound -100000000 -100000000' in P(f'work/defects-{q}.log').read_text()and f'active-middle-partitions 1 envelopes {len(edges[q])}' in P(f'work/defects-{q}.log').read_text()
  for r in [1,2,3]:
   pth=f'work/result-{q}-{r}.log';groups[q,r]=[physical(q,r,pth,tag,0,weights)for tag,weights in enumerate([w,u])]
   for tag,weights in enumerate([w,u]):physical(q,r,pth,tag,2,weights)
  assert groups[q,2][0][1]<0
  native=[groups[q,r][0]for r in [1,3]];assert native==([(60,60),(37,37)]if q=='162'else[(42,42),(50,50)]),native
  print('root',q,'singletons',sorted(prem[q]),'compulsory pair choices',len(edges[q]),'strict other replies native',native,'R83-price actual/upper',[groups[q,r][1] for r in [1,3]])
  for tag,cap in ([(2,2)]if q=='162'else[(1,5),(2,4)]):
   prices=[(1,0),(2,1),(1,1),(1,2),(0,1)][tag];ww=[1]*129
   for i,v in zip([85,86]if q=='162'else[30,33],prices):ww[i]+=1000*v
   lo,hi=physical(q,1,f'work/proj-{q}.log',tag,0,ww);assert lo//1000==hi//1000==cap,(q,tag,lo,hi)
   print('joint cross support',q,tag,cap)
  # Recover every undominated 8-name signature as a literal whole tree.
  probes=[best(q,1,0,0)[1]];raw=P(f'work/proj-{q}.log').read_text().splitlines()
  for l in raw:
   if l[0].isdigit():
    p,r,fr,md,v,f,t=l.split(maxsplit=6)
    if md=='0' and f=='0' and int(v)>=0:probes.append(json.loads(t))
  for mid in probes:
   tree=compile(mid,g[1,],4,U|{3});pair=tuple(trace(tree,i,4,U|{3})for i in ([85,86]if q=='162'else[30,33]))
   if pair not in ([(1,1)]if q=='162'else[(1,3),(2,1)]):continue
   for si,pa,bad,rr in sg:
    tr=compile([138,q,[[C[g[1,][0]],mid],[C[g[2,][0]],rr],[C[g[3,][0]],best(q,3,0,0)[1]]]],range(129),5,U)
    v=[trace(tr,i)for i in range(129)]
    assert all(v[i]==1+int(i in si)-(int(i in pa)if bad is None else 2*int(i==bad))for i in g[2,])
    assert min(v[i]for i in range(129)if i not in E)>=1
    assert (min(v)==0 and v.count(0)==2)if bad is None else (min(v)==-1 and v.count(-1)==1 and v.count(0)==0)
    mode='Z'if bad is None else'S';key=(q,tuple(v[i]for i in E));physicalmenu[mode].setdefault(key,tr)
 assert all(w[i]==1 for i in [12,18,23,24,33,85,86])and w[30]==2
 print('fixed native maxima Z/S 153/154 and 149/149')
 # The R83 tied cap was an observation relaxation, not equality of their actual S support.
 assert groups['162',1][1]==(3250,3250) and groups['162',3][1]==(2205,2205)
 lo,hi=groups['758',1][1];l3,h3=groups['758',3][1];assert hi+h3+3213<3250+2205+3248
 print('old price centered exact L162',F(3250+2205+3248-419,53),'L758 interval',F(lo+l3+3213-419,53),F(hi+h3+3213-419,53))
def frontier():
 cert=get(str(P(__file__).resolve().parents[1]/'cert/frontier.json'));save('work/physical-menu.json',{m:[{'root':q,'v':list(v),'tree':physicalmenu[m][q,v]}for q,v in sorted(physicalmenu[m])]for m in X})
 for m in X:
  rs=rows(m);assert set(rs)==set(physicalmenu[m])and len(rs)==(17 if m=='Z'else 14),(m,len(rs),len(physicalmenu[m]))
  xs,ys=[list(map(F,t))for t in X[m]]
  for a,v,p in zip(xs,ys,cert[m]['vertices']):
   p={int(i):F(x)for i,x in p.items()};assert sum(p.values())==1 and min(p.values())>0 and sum(x for i,x in p.items()if rs[i][0]=='162')==a
   assert min(sum(x*rs[i][1][j] for i,x in p.items())for j in range(8))==v
  for j,d in enumerate(cert[m]['faces']):
   d=list(map(F,d));assert sum(d)==1 and min(d)>=0
   h=[max(sum(x*y for x,y in zip(v,d))for root,v in rs if root==q)for q in ['758','162']]
   assert all(y==(1-a)*h[0]+a*h[1]for a,y in zip(xs[j:j+2],ys[j:j+2]))
  print('exact alpha/floor vertices',m,list(zip(*X[m])),len(rs),'whole tickets')
def outer():
 a=rootwise(2,False);dd=get('cert/global84-2.json')['price'];s=sum(map(F,dd.values()));assert a==F(7365,41) and 154+2*s<a and 149+2*s<a
 for m,value in [(1,F(10375,58)),(2,F(19191,107))]:
  mass=score=0;v=[F(0)]*129
  for row in get(f'cert/primal-{m}.json'):
   t=row['tree'];p=F(row['p']);k=[trace(t,i)for i in range(129)];sc=sum(x*y for x,y in zip(k,w));assert p>0 and sc==row['s'] and (min(k)>=0 and k.count(0)<=2 if m==1 else sum(x<=0 for x in k)<=1);mass+=p;score+=p*sc;v=[x+p*y for x,y in zip(v,k)]
  assert score==value and mass==1 and min(v)>=1
 print('all opening S [19191/107,7365/41], old minus new upper',F(9523,53)-a,'Z/native/fixed-four unchanged')
physicalmenu={'Z':{},'S':{}}
if __name__=='__main__':check();frontier();outer()
