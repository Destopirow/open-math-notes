"""Literal physics, price thresholds, upper relaxation and rational tickets for R81."""
from board import *
from pricing import Front
from credit import Credit
import os,sys,hashlib
from pathlib import Path as P
from byroot import run as checkroot
ROOT=P(__file__).resolve().parents[1];PR=ROOT/'work/prior'
R=range(129);Q='G 140 1';G={10*x+y:tuple(g)for (x,y),g in split(Q,R).items()}
def price(tag):return {}if tag in (0,3)else get(f'cert/dual-{tag}.json')['price']
def weights(tag):
 d=price(tag);u=[w[i]+F(d.get(t,0))for i,t in enumerate(C)];sc=math.lcm(*[a.denominator for a in u]);return u,sc
def admiss(v,m):return min(v)>0 if m==0 else (min(v)>=0 and v.count(0)<=2)if m==1 else sum(x<=0 for x in v)<=1
def check_pin():
 for local,sha in [('inputs/R80-AUDIT.tar.gz','180749f8d4333f8052f6696a27e90ccb46eff83a'),('inputs/r75-140.json','5ad0f43df71aca8c833158d66cca0b74772c207a')]:
  b=(ROOT/local).read_bytes();assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==sha
 assert hashlib.sha256((ROOT/'inputs/R80-AUDIT.tar.gz').read_bytes()).hexdigest()=='584a5ec5a25a99ae413bec480f9f67802c19129732816ae051b5698bf4c86369'
def seeds():
 check_pin();gG=G;tr=compile(get(ROOT/'inputs/r75-140.json'),list(R),5,U); vals=collections.defaultdict(dict)
 for l in (ROOT/'inputs/first-140.tsv').read_text().splitlines():
  r=l.split(' ',6)
  if len(r)!=7 or not r[0].isdigit()or r[6]=='-':continue
  no,j,kind,md,s,f=map(int,r[:6])
  if no%2 or f:continue # only positive evidence from a physical seed tree
  tag=no//2;Us,scale=weights(tag);g=G[j];t=compile(json.loads(r[6]),g,4,U|{3});v=[trace(t,i,4,U|{3})for i in g]
  assert admiss(v,md);sv=sum(Us[i]*h for i,h in zip(g,v));assert scale*sv==s
  z=vals[tag,j];z[md]=max(z.get(md,-10**6),sv)
 assert all(trace(tr,i)>=1 for i in R)
 bd=Credit(Front(1)).bounds[Q]
 for j,g in G.items():
  lines=[]
  assert len(g)>12
  for tag in range(3):
   d=price(tag);UU,k=weights(tag);us=[UU[i]for i in g];W=sum(us);top=sorted(us,reverse=True)
   for md in ([0,1,2]if tag==0 else [0,tag]):
    cut=bd[g][md];lw=vals[tag,j].get(md,-10**6)
    if not tag and md==1:lw=max(lw,vals[tag,j].get(0,-10**6))
    lw=max(lw,sum(UU[i]*trace(tr,i)for i in g))
    C0=sum(w[i]for i in g)
    if cut<0:continue
    # For normalized strict, additional native mass at most cut-C0; each extra carries at most max d_i/w_i.
    if not md and W+(cut-C0)*(1+max(F(d.get(C[i],0))/w[i]for i in g))<=lw:continue
    for h in range(1,13):
     cnt=[s for s in range(h)if s+math.ceil((len(g)-s-int(md!=0))/7)<=h]
     if cnt and W+sum(top[:max(cnt)])+(max(0,max(us)-2*min(us))if md==2 else 0)>lw:
      lines.append(' '.join(map(str,[tag,md,int(lw*k),h,*[int(a*k)for a in us]])));break
  text=''.join(l+'\n'for l in lines);f=f'need-140-{j}.tsv';assert text==(ROOT/'cert'/f).read_text();P('work',f).write_text(text)
 f='need-14020-1.tsv';args=[0,0,-9999999,9,*([1]*35)];text=' '.join(map(str,args))+'\n';assert text==(ROOT/'cert'/f).read_text();P('work',f).write_text(text)
 req=[]
 for tag,md in [(0,2),(1,1),(2,2),(3,1)]:
  us,k=weights(tag)
  for opt in(0,1):req.append(' '.join(map(str,[2*tag+opt,md,opt,*[int(t*k)for t in us]])))
 txt='\n'.join(req)+'\n';assert txt==(ROOT/'inputs/req').read_text();P('work/req').write_text(txt)
 print('all physical low-scan thresholds & 8 integer query rows verified')
def cuts():
 prior=get('cert/local-04.json')
 # Independently reconstruct all transferred four-price halfspaces (45/18 branches); 39/27 scalar caps are R76.
 arr={}
 for row in (PR/'cert/support.tsv').read_text().splitlines():
  z=row.split(' ',6)
  if len(z)!=7 or not z[0].isdigit()or z[-1]=='-':continue
  tag,j,kind,md,s,f=map(int,z[:6]);m=1 if tag<2 else 2
  d=get(PR/f'inputs/r79-prices-{m}.json')if tag%2==0 else price(m);den=math.lcm(1,*[F(t).denominator for t in d.values()]);k2=(tag,j,md)
  arr[k2]=(max(F(s,den),arr.get(k2,(F(-1000),))[0]),d)
 gd=split('G 04 1',R)
 for (tag,j,md),(v,d)in arr.items():
  if j==11:v=max(v,37+2*sum(F(d.get(C[i],0))for i in gd[1,1]))
  found=[F(r['h'])for r in prior if r['reply']==[j//10,j%10]and r['d']==d and r['m']==md];assert found==[v]
 assert len(arr)==len(prior)
def supports():
 data=collections.defaultdict(list)
 for l in P('work/ref-140.tsv').read_text().splitlines():
  z=l.split(' ',6)
  if len(z)!=7 or not z[0].isdigit()or z[-1]=='-':continue
  no,j,kind,md,s,fk=map(int,z[:6]);tag=no//2;g=G[j];u,k=weights(tag);w0=F(s,k);p=None
  if not fk:
   p=compile(json.loads(z[-1]),g,4,U|{3});v=[trace(p,i,4,U|{3})for i in g];assert admiss(v,md)and w0==sum(u[i]*x for i,x in zip(g,v))
  data[tag,j,md].append((no%2,w0,p))
 fixed=[]
 for tag,m in [(0,2),(1,1),(2,2),(3,1)]:
  d=price(tag);u,k=weights(tag);hs={};win={}
  for j in G:
   for md in [0,m]:
    lst=data[tag,j,md];up=max(e[1]for e in lst if e[0]);lo,p=max(((x[1],x[2])for x in lst if not x[0]and x[2]),key=lambda x:x[0]);assert lo==up
    hs[j,md]=lo;win[j,md]=p
  vals={h:sum(hs[j,m if j==h else 0]for j in G)-sum(map(F,d.values()))for h in [None,*G]}
  k0=max(vals,key=vals.get);assert k0==1
  tree=[Q,[[[j//10,j%10],win[j,m if j==k0 else 0]]for j in sorted(G)]]
  v=[trace(tree,i)for i in R];assert admiss(v,m)and sum(u[i]*v[i]for i in R)-sum(map(F,d.values()))==vals[k0]
  fixed.append({'mode':m,'d':d,'support':str(vals[k0]),'tree':tree})
  print('G140','native'if not d else 'R80',m,'local (strict,soft)',[(j,str(hs[j,0]),str(hs[j,m]))for j in sorted(G)],'centered',vals[k0])
  assert vals[k0]==([164,F(2832,17),F(2824,17),164][tag])
 save('work/fixed-140.json',fixed)
def exclusion():
 q='G 14020 1';g=split(q,R);assert (len(g[0,1]),len(g[0,0]))==(35,43)
 raw=[row.split()for row in P('inputs/r78/R75-final.tsv').read_text().splitlines()];r=next(r for r in raw if r[:3]==['5','129','14020']);assert r[3:5]==['blocked','43']
 mask=sum(int(r[j+5],16)<<(64*j)for j in range(3));assert tuple(i for i in R if mask>>i&1)==tuple(g[0,0])
 z=[l.split(' ',6)for l in P('work/blocked35.tsv').read_text().splitlines()if l and l[0].isdigit()];strict=[r for r in z if r[3]=='0'];assert len(strict)==2 and {r[2]for r in strict}=={'0','1'}and all(r[4]=='-100000000'and r[6]=='-'for r in strict)
 cl=[l.split()for l in P('inputs/cheap-alias.tsv').read_text().splitlines()if l.split()[3:5]==['129','14020']];sig=lambda q:sorted(map(tuple,split(q,R).values()))
 assert len(cl)==len(set(r[2]for r in cl))==100 and all(sig(command(int(r[1]),r[2]))==sig(q) for r in cl)
 for a,b in [('04','040'),('14','140')]:assert sig('G '+a+' 1')==sig('G '+b+' 1')
 assert '0'in set.intersection(*(set(t)for t in C));assert all(set('0123456789')-set(t[j]for t in C if j<len(t))for j in range(9))
 print('G14020 disjoint 43 prior & 35 newly strictly impossible: 100 excluded physical firsts; stock-preserving simulations G04/G040 & G14/G140 checked.')
def bounds():
 cuts()
 for m in (1,2):
  files=get(ROOT/f'cert/primal-{m}.json');V=[F(0)]*129;total=0;ss=0
  for t in files:
   p=F(t['p']);v=[trace(t['tree'],i)for i in R];s=sum(a*b for a,b in zip(v,w))
   assert p>0 and admiss(v,m)and s==t['s'];total+=p;ss+=p*s;V=[a+p*b for a,b in zip(V,v)]
  assert total==1 and min(V)>=1 and ss==sum(a*b for a,b in zip(V,w));bound=checkroot(m,False)
  assert bound==[None,F(13289,74),F(9173,51)][m]
  print('whole-ticket floor 1 all firsts,',m,'legal tickets',len(files),'min expected',min(V),'closed interval of bounds',str(ss),str(bound))
if __name__=='__main__':
 if sys.argv[1]=='seed':seeds()
 else:check_pin();supports();exclusion();bounds()
