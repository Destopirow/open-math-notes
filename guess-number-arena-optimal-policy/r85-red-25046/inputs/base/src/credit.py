from board import *
class Credit:
 def __init__(self,front):
  self.front=front;self.m=front.m
  root=P(__file__).resolve().parents[1]/'inputs/r78'
  def rows(f):return [l.split()for l in (root/f).read_text().splitlines()]
  R=rows('rough.tsv');RR=rows('front.tsv');self.R=R;bd=[list(map(int,r[13:16]))for r in R];NO=-9999
  key={(r[1],*r[4:7]):j for j,r in enumerate(R)}
  def cut(j,v):bd[j]=list(map(min,bd[j],v))
  for x in rows('low4a.tsv'):
   j=key[tuple(x[:4])];v=list(map(int,x[4:7]));assert all(a>=max(b,c)for a,b,c in zip(v,map(int,R[j][7:10]),map(int,R[j][10:13])));cut(j,v)
  for phase in ('b','c','d'):
   if phase=='c':
    banned={(x[4],tuple(x[5:8]),23^(1<<(int(x[0])-1)))for x in rows('R75-final.tsv')if x[3]=='blocked'}
    for j,r in enumerate(R):
     if (r[2],tuple(r[4:7]),int(r[1]))in banned:bd[j][0]=NO
    exact={int(x[0]):int(x[x.index('out')+1])for x in rows('R75-opt-paid.log')if x[0].isdigit()}
    for x in rows('R75-oracle.log'):
     if x[0]!='row':continue
     q=x[2].split(':')[1];op=next(l for l in RR if l[1]==q);ids=[int(i)for i in op[9:]if R[int(i)][2]==x[4]];assert len(ids)==1;j=ids[0];v=exact[int(x[1])];bd[j][0]=min(bd[j][0],v if v>=0 else NO)
   dl=collections.defaultdict(list)
   for x in rows('deletion-'+phase+'.tsv'):dl[int(x[0])].append(x)
   for x in rows('low4'+phase+'.tsv'):
    j=key[tuple(x[:4])];v=list(map(int,x[4:7]))
    if j in dl:
     assert len(dl[j])==len({r[1]for r in dl[j]})==int(R[j][2])
     y=max(max(int(r[2])for r in dl[j]),v[2],int(R[j][9]));cut(j,[NO,y,y])
    else:
     vv=list(map(max,v,map(int,R[j][10:13])));assert all(a>=b for a,b in zip(vv,map(int,R[j][7:10])));cut(j,vv)
  self.bounds={}
  for x in RR:
   act=command(int(x[0]),x[1]);gs=split(act,range(129));mp={tuple(g):g[0]for g in gs.values()};vs={}
   for j in map(int,x[9:]):
    mask=sum(int(R[j][k+4],16)<<(64*k)for k in range(3));g=tuple(i for i in range(129)if mask>>i&1);assert g in mp
    vs[g]=bd[j]
   self.bounds[act]=vs
  # R76 exact caps by actual G04 reply (00,01,10,11).
  for l,g in split('G 04 1',range(129)).items():self.bounds['G 04 1'][tuple(g)]=[(51,46,40,37)[2*l[0]+l[1]]]*3
  self.bounds['G 04 1'][tuple(split('G 04 1',range(129))[1,1])][2]=38
  self.nine={C.index(x[1])for x in rows('deletion-d.tsv')if x[0]=='65' and x[3]=='1'}
  assert len(self.nine)==9
  self.mask={}
  for line in P('cert/singleton-masks.tsv').read_text().splitlines():
   k,q,m,b,*ids=line.split();self.mask.setdefault((command(int(k),q),int(m),int(b)),[]).append(list(map(int,ids)))
  self.alts={}
  for act,(up,_,_) in front.cheap.items():
   gs=self.bounds[act];lst=[]
   for defect in [None,*gs]:
    cfg=[];ss=0
    for g,B in gs.items():
     md=self.m if g==defect else 0;cap=B[md]
     if cap<0:break
     ss+=cap;W=sum(w[i]for i in g)
     # refund is an upper on the mass removed from the unit floor by the legal exceptional leaf.
     refund=0 if not md else sum(sorted((w[i]for i in g),reverse=True)[:2])if md==1 else 2*max(w[i]for i in g)
     budget=cap-W+refund
     if budget<0:break
     hs=[None]if len(g)<=2 else self.mask[act,2 if md==2 else 1,g[0]]
     special=False
     if act=='G 04020 1'and len(g)==41:
      assert md and W==41 and cap==39 and budget==0 and self.nine.issubset(g);special=True
     cfg.append((g,md,budget,hs,special))
    if len(cfg)==len(gs):lst.append((min(up,ss),cfg))
   self.alts[act]=lst
 def price(self,d,act):
  candidates=[]
  for s,cfg in self.alts[act]:
   v=[1]*129
   for g,md,bud,hs,special in cfg:
    if special:
     # Enlarge actual pairs to all pairs of the nine, valid only in the Z upper.
     bad=sorted(self.nine,key=lambda i:(d[i],i))[:(2 if md==1 else 1)]
     for i in bad:v[i]=0 if md==1 else -1
     continue
    order=sorted((i for i in g if d[i]>0),key=lambda i:(-d[i]/w[i],i))
    best=F(-1);bv=[]
    for h in hs:
     rem=bud;bonus=0;cv=[]
     for i in order:
      cap=3 if h is None else 1+(i in h);a=min(rem,cap*w[i]);e=F(a,w[i]);v0=d[i]*e;bonus+=v0;cv.append((i,e));rem-=a
      if rem<=0:break
     if bonus>best:best=bonus;bv=cv
    for i,a in bv:v[i]+=a
   candidates.append((s,tuple(v)))
  return max(candidates,key=lambda c:c[0]+sum(d[i]*(x-1)for i,x in enumerate(c[1]))) if candidates else None
