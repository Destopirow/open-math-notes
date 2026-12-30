from board import *
from pathlib import Path as P
from credit import Credit
from pricing import Front
import sys,subprocess,os,hashlib
D=P(__file__).resolve().parents[1];world=range(129);act='G 14 1';G={10*x+y:tuple(g) for(x,y),g in split(act,world).items()}
ds=[[F(get(f'cert/branch-dual-{m}.json')['price'].get(t,0))for t in C]for m in(1,2)]
def valid(v,m):return min(v)>0 if m==0 else (min(v)>=0 and v.count(0)<=2)if m==1 else sum(x<=0 for x in v)<=1
def line(g,v):return (sum(w[i]*x for i,x in zip(g,v)),*(sum(d[i]*x for i,x in zip(g,v))for d in ds))
def val(l,p):return l[0]+l[1]*p[0]+l[2]*p[1]
def L(a):return [tuple(map(F,z.split()))for z in a.split(';')]
P10=L('33 563/74 141/17;34 230/37 141/17;35 809/148 94/17')
def lines(j,m):
 if j==10:return P10
 if j==11:return L('32 0 0')
 if j==0:return L(('53'if m else '50')+' 105/74 58/51')
 return L('53 377/148 116/51'if m else '48 68/37 29/17')
tri=[(F(0),F(0)),(F(1),F(0)),(F(0),F(1))]
def clip(poly,l):
 ans=[]
 for p,q in zip(poly,poly[1:]+poly[:1]):
  a=val(l,p);b=val(l,q)
  if a>=0:ans.append(p)
  if a*b<0:ans.append(tuple((b*x-a*y)/(b-a)for x,y in zip(p,q)))
 return list(dict.fromkeys(ans))
def regs(ls):
 ans={}
 for l in sorted(ls):
  poly=list(tri)
  for k in sorted(ls):
   poly=clip(poly,[x-y for x,y in zip(l,k)])
   if len(poly)<3:break
  if len(poly)>2 and sum(a[0]*b[1]-a[1]*b[0]for a,b in zip(poly,poly[1:]+poly[:1]))>0:ans[l]=poly
 return ans
def sample(l,ls):
 for n in range(1,44):
  for i in range(n+1):
   for j in range(n+1-i):
    p=F(i,n),F(j,n)
    if all(k==l or val(l,p)>val(k,p)for k in ls):return p
 assert False
def mesh(ls):return sorted({p for poly in regs(ls).values()for p in poly})
def ws(p):return [wi+p[0]*a+p[1]*b for wi,a,b in zip(w,*ds)]
def rescale(us):
 k=math.lcm(*(a.denominator for a in us));v=[int(k*a)for a in us];assert sum(v)*5<2**30;return k,v
def pl(j):
 return [(m,p)for m in(0,1,2) for p in sorted(set(mesh(lines(j,m))+[sample(l,lines(j,m))for l in lines(j,m)]))]
def need(rows,g,path):
 out=[]
 for (m,us,lim)in rows:
  k,v=rescale(us);c=[v[i]for i in g];B=lim*k;assert B.denominator==1
  for h in range(1,13):
   ct=[a for a in range(h)if a+math.ceil((len(g)-a-int(bool(m)))/7)<=h]
   if ct and sum(c)+sum(sorted(c,reverse=True)[:max(ct)])+(max(0,max(c)-2*min(c))if m==2 else 0)>B:
    out.append(' '.join(map(str,[len(out),m,int(B),h,*c])));break
 P(path).write_text(''.join(a+'\n'for a in out))
def plan():
 cr=Credit(Front(1)).bounds[act];assert {j:(len(g),sum(w[i]for i in g))for j,g in G.items()}=={0:(47,49),1:(42,48),10:(25,25),11:(15,16)}
 for j,g in G.items():
  rows=[]
  for m in(0,1,2):
   ls=lines(j,m)
   for p in mesh(ls):
    us=ws(p);lim=max(val(l,p)for l in ls)
    if m==0 and sum(us[i]for i in g)+(cr[g][0]-sum(w[i]for i in g))*max(us[i]/w[i]for i in g)<=lim:continue
    rows.append((m,us,lim))
  need(rows,g,f'work/need-14-{j}.tsv')
  write_req(j,pl(j))
def write_req(j,plan):
 f=P(f'work/req-{j}').open('w')
 for idx,(m,p)in enumerate(plan):
  k,vs=rescale(ws(p))
  for opt in (0,1):print(2*idx+opt,m or 1,opt,*vs,file=f)
 f.close()
def parse(path):
 for row in P(path).read_text().splitlines():
  z=row.split(' ',6)
  if len(z)==7 and z[0].isdigit()and z[-1]!='-':yield (*map(int,z[:6]),json.loads(z[6]))
def atlas():
 rows=[];rec={}
 for j,g in sorted(G.items()):
  cert={};plans=pl(j);wins={}
  for no,lab,knd,md,s,f,raw in parse(f'work/res-{j}.tsv'):
   m,p=plans[no//2]
   if m!=md:continue
   us=ws(p);k,_=rescale(us);lim=max(val(l,p)for l in lines(j,m));assert F(s,k)<=lim and lab==j,(no,j,p,m,F(s,k),lim)
   if not f:
    t=compile(raw,g,4,U|{2});v=[trace(t,i,4,U|{2})for i in g];l=line(g,v);assert valid(v,m)and val(l,p)==F(s,k)
    if l in lines(j,m):wins.setdefault((m,l),t)
  for m in(0,1,2):
   ls=lines(j,m);assert set(regs(ls))==set(ls)
   cert[m]=[{'plane':list(map(str,l)),'polygon':[[str(a),str(b)]for a,b in po],'tree':wins[m,l]}for l,po in regs(ls).items()]
   for p in mesh(ls):
    d={t:str(a*p[0]+b*p[1])for t,a,b in zip(C,*ds)if a*p[0]+b*p[1]};rows.append({'reply':[j//10,j%10],'m':m,'d':d,'h':str(max(val(l,p)for l in ls))})
  save(f'work/atlas-{j}.json',cert);rec[j]=wins;print('local',j,'certified',[(m,len(lines(j,m)),len(mesh(lines(j,m))))for m in(0,1,2)])
 save('cert/local-14.json',rows);whole={}
 for m in(0,1,2):
  cand={}
  for e in ([None]if not m else [None,*G]):
   for zon in itertools.product(*(lines(j,m if j==e else 0)for j in sorted(G))):cand.setdefault(tuple(map(sum,zip(*zon))),(e,zon))
  ans=[]
  for l,po in regs(cand).items():
   e,ls=cand[l];tree=[act,[[[j//10,j%10],rec[j][m if j==e else 0,t]]for j,t in zip(sorted(G),ls)]];v=[trace(tree,i)for i in world];assert valid(v,m)and line(world,v)==l
   if m:assert e==1
   ans.append({'plane':list(map(str,l)),'polygon':[[str(a),str(b)]for a,b in po],'exception':e,'tree':tree})
  whole[m]=ans;print('whole',m,'corners centered',[str(max(val(l,p)for l in cand)-p[0]*sum(ds[0])-p[1]*sum(ds[1]))for p in tri])
 save('work/whole-14.json',whole)
def anchorplan():
 g=G[1];assert [C[g[0]],C[g[6]]]==['046251873','046351872'];us=[F(wi)+F(int(i in(g[0],g[6])),2)for i,wi in enumerate(w)];need([(0,us,F(99,2)),(1,us,F(53)),(2,us,F(53))],g,'work/anchor/work/need-14-1.tsv')
 k,v=rescale(us);assert k==2
 P('work/anchor/work/req').write_text(''.join(' '.join(map(str,[2*(m-1)+opt,m,opt,*v]))+'\n'for m in(1,2)for opt in(0,1)))
 need([(2,list(map(F,w)),F(50))],g,'work/near/work/need-14-1.tsv')
def face():
 g=G[1];A,B=g[0],g[6];qs=set()
 for no,j,kind,m,s,f,raw in parse('work/anchor/work/out.tsv'):
  assert s<=((105 if kind else 106) if m else 99)
  if not f:
   t=compile(raw,g,4,U|{2});v=[trace(t,i,4,U|{2})for i in g];assert valid(v,m)and s==2*sum(w[i]*x for i,x in zip(g,v))+v[0]+v[6]
   if m and s==106:qs.add(m)
 assert qs=={1,2}
 ls={1:[],2:[]};peaks=collections.Counter();n=collections.Counter()
 for row in P('work/near/work/near-42.tsv').read_text().splitlines():
  md,vs,raw=row.split(' ',2);m=int(md);t=compile(json.loads(raw),g,4,U|{2});v=[trace(t,i,4,U|{2})for i in g];assert tuple(v)==tuple(ord(c)-49 for c in vs)and valid(v,m)
  s=sum(w[i]*x for i,x in zip(g,v));a=F(v[0]+v[6],2);assert 51<=s<=53 and s+a<=53;n[m]+=1;peaks[m]+=int(s==53)
  if s+a==53:ls[m].append((t,v,a))
 assert n=={1:13,2:12}and peaks=={1:1,2:2}
 info={1:(['1/4','1/4','1/4','1/4','0'],{'246758310':'1/4','346851270':'1/8','746850321':'1/8','746852301':'1/8'},F(3,4),F(3,8)),2:(['1/10','1/10','1/5','1/5','1/10','1/10','1/10','1/10'],dict.fromkeys(['046257381','046758312','246758310','346851270','746850321','746852301'],'1/10'),F(4,5),F(2,5))}
 for m in(1,2):
  ps,dd,r,rat=info[m];ps=list(map(F,ps));dd={t:F(x)for t,x in dd.items()};local=ls[m];assert len(ps)==len(local)and sum(ps)==1 and min(ps)>=0
  assert max(a+sum(dd.get(C[i],0)*(x-a)for i,x in zip(g,v))for t,v,a in local)==r
  others={j:next(e['tree']for e in get(f'work/atlas-{j}.json')['0']if int(e['plane'][0])=={0:50,10:35,11:32}[j]) for j in G if j!=1}
  for title,mix,target in [('kink',ps,r),('origin',[F(int(a==0),m)for t,v,a in local],F(0))]:
   assert sum(mix)==1;tv=[F(0)]*129;ss=0;tickets=[]
   for pr,(t,_,a)in zip(mix,local):
    if not pr:continue
    tr=[act,[[[j//10,j%10],t if j==1 else others[j]]for j in sorted(G)]];v=[trace(tr,i)for i in world];sc=sum(x*b for x,b in zip(v,w));assert valid(v,m)and sc+a==170
    ss+=pr*sc;tv=[x+pr*b for x,b in zip(tv,v)];tickets.append({'p':str(pr),'s':sc,'tree':tr})
   assert min(tv)==tv[A]==tv[B]==target and ss==170-target;save(f'work/{title}-{m}.json',tickets);print(title,m,len(tickets),target,ss)
  dc=dict(dd);h=1-sum(dc.values());assert h>=0
  for i in(A,B):dc[C[i]]=dc.get(C[i],0)+h/2
  den=math.lcm(*(x.denominator for x in dc.values()));ss=' '.join(map(str,[m,*[int(den*dc.get(t,0))for t in C]]))+'\n';out=subprocess.run(['work/premium'],text=True,input=ss,capture_output=True,check=True).stdout
  a,b,c=map(int,next(l for l in out.splitlines()if l.startswith('premium ')).split()[1:4]);assert a==m and F(b,c)==rat
  upper=169-(1-r)/(2*(2+rat-r));print('peak',peaks[m],'equality profiles',len(local),'max floor on line',r,'escape',upper)
def roots():
 from upper82 import run
 for m,lb,ub in [(1,F(10375,58),F(1636151,9112)),(2,F(19191,107),F(1978,11))]:
  mix=get(f'cert/primal-{m}.json');ev=[F(0)]*129;mass=0;score=0
  for row in mix:
   p=F(row['p']);v=[trace(row['tree'],i)for i in world];assert valid(v,m)and row['s']==sum(x*y for x,y in zip(w,v))and p>0;mass+=p;score+=p*row['s'];ev=[a+p*b for a,b in zip(ev,v)]
  actual=run(m,False);assert mass==1 and min(ev)>=1 and score==lb and actual==ub
  print('all-root verified',m,lb,ub,len(mix))
if __name__=='__main__':{'plan':plan,'anchorplan':anchorplan,'atlas':atlas,'face':face,'roots':roots}[sys.argv[1]]()

