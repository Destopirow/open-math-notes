"""Cold mathematical verifier. No scipy, numeric optimizer, search service, or contestant code."""
from board import *
from hashlib import sha1,sha256
def pincheck():
 rows=P('PINS.tsv').read_text().splitlines()
 for l in rows:
  p,c,sha,remote=l.split('\t');raw=P(p).read_bytes();assert sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()==sha,(p,sha)
 print('Git object pins',len(rows),'all exact')
def world():
 cnt=sz=0;A=I=0;g=[]
 for n in range(10):
  for t in itertools.permutations('0123456789'.replace(str(n),''),n):
   cnt+=1;sz+=math.factorial(9-n);t=''.join(t)
   if not set('034568')<=set(t):continue
   if lab('G 80655437 4',t)!=(1,2):continue
   A+=1
   if lab('G 8016513 5',t)!=(1,1) or lab('G 815164 3',t)!=(0,0):continue
   I+=1
   if lab('G 4860 2',t)==(0,1):g.append(t)
 assert (cnt,sz,A,I,sorted(g))==(986410,3628800,7329,375,C)
 assert len(C)==129 and sum(w)==138 and set(w)=={1,2}
 assert sum(int(l.split()[1])*a for l,a in zip(P('inputs/parent4').read_text().splitlines()[1:],w))==186 # inherited native payoffs, not weights
 print('literal board',cnt,sz,A,I,len(C),sum(w),'five coins; used widths 4,6,7,8,9')
def aliases():
 sig=lambda act: sorted(map(tuple,split(act,range(129)).values()))
 rows=[l.split()for l in P('inputs/roots.tsv').read_text().splitlines()[1:]];opened=set();pps=set()
 for k,q,m,z,s in rows:
  if int(z)<0:continue
  opts=[]
  for j in range(len(q)):
   h=lambda c:tuple(i for i,t in enumerate(C)if j<len(t)and t[j]==c);p=[h(c)for c in '0123456789']
   if any(len(x)==129 for x in p):opts+=['0123456789']
   else:opts+=[''.join(c for c,v in zip('0123456789',p)if v==h(q[j]))]
  old=sig(command(132,q));h=0
  for digits in itertools.product(*opts):
   a=command(int(k),''.join(digits));assert a not in opened and sig(a)==old;opened.add(a);h+=1
  assert h==int(m);pps.add(tuple(old))
 assert (len(opened),len(pps))==(2600,10)
 rows=[l.split()for l in P('inputs/cheap-alias.tsv').read_text().splitlines()];seen=set()
 for w0,k,q,kk,qq,z,s in rows:
  a=command(int(k),q);assert len(q)==len(qq)==int(w0) and a not in seen;seen.add(a)
  assert sig(a)==sig(command(int(kk),qq))
 assert len(seen)==1455
 print('literal projections:',len(opened),'feasible paid firsts collapse into',len(pps),'distinct stock-correct partitions;',len(seen),'cheap filter aliases (not feasibility count)')
def admiss(v,m):return min(v)>=0 and v.count(0)<=2 if m==1 else sum(x<=0 for x in v)<=1
def weights(d):
 assert all(t in C and F(x)>0 for t,x in d.items())
 return [F(d.get(t,0))for t in C]
def score(v):return sum(x*y for x,y in zip(w,v))
def prices(d,v):return sum(x*y for x,y in zip(d,v))
def paid(gg,price,s=1):
 u=[a+s*b for a,b in zip(price,w)]
 return {q:sum(max(sum(u[i]*x for i,x in zip(g,v))for v,_ in vs)for g,vs in gs.items())for q,gs in gg.items()}
def checkraw():
 rowcount=0
 for l in P('cert/menus.tsv').read_text().splitlines():
  q,tag,n,rest=l.split(maxsplit=3);tag=int(tag);n=int(n);fields=rest.split(maxsplit=2*n);g=list(map(int,fields[:n]));v=list(map(int,fields[n:2*n]));p=json.loads(fields[-1])
  assert g in split(command(132,q),range(129)).values()
  tree=compile(p,g,3,U);assert v==[trace(tree,i,3,U)for i in g]
  assert min(v)>0 if not tag else admiss(v,tag)
  rowcount+=1
 assert rowcount==713;print('all',rowcount,'local maximal menu rows: legal physical trees pay exactly their vectors')
def cheap_upper(mode,d,withmasks):
 # Independently sum per reply; each row starts with a 2-credit allowance. No global split or shared exceptional name is assumed.
 raw=collections.defaultdict(list)
 if withmasks:
  for l in P('cert/singleton-masks.tsv').read_text().splitlines():
   k,q,m,c,*rest=l.split()
   if int(m)==mode:raw[k,q,int(c)].append(tuple(map(int,rest)))
 out={}
 for l in P('inputs/cheap-upper.tsv').read_text().splitlines()[1:]:
  k,q,_,z,s=l.split();S=int([z,s][mode-1])
  if S<0:continue
  a=command(int(k),q)
  for g in split(a,range(129)).values():
   if len(g)<=2:S+=4*sum(d[i]for i in g);continue
   if not withmasks:S+=3*sum(d[i]for i in g);continue
   hs=raw[k,q,g[0]];assert hs and all(set(h)<=set(g) for h in hs)
   S+=2*sum(d[i]for i in g)+max(sum(d[i]for i in h)for h in hs)
  out[a]=S
 return out
def check(mode):
 gg=menus(mode,False);assert len(gg)==10
 for q,gs in gg.items():
  assert set(gs)==set(map(tuple,split(command(132,q),range(129)).values()))
  maxim=sum(max(sum(w[i]*x for i,x in zip(g,v))for v,_ in vs)for g,vs in gs.items())
  tab=[l.split()for l in P('inputs/roots.tsv').read_text().splitlines()[1:]if l.split()[1]==q]
  assert all(maxim==int(l[2+mode])for l in tab)
 curve=get(f'cert/curve-{mode}.json');nodes=[];nt=0
 for (rf,S),tickets in curve['nodes']:
  p0=F(0);v=[F(0)]*129
  for q,p,ix in tickets:
   p=F(p);assert p>0;p0+=p;gs=gg[q];assert len(gs)==len(ix)and all(0<=j<len(opts)for j,opts in zip(ix,gs.values()))
   rows={g:opts[j]for (g,opts),j in zip(gs.items(),ix)};tree=full(q,rows);vv=list(map(lambda i:trace(tree,i),range(129)))
   assert admiss(vv,mode)and vv==vec(q,rows)
   for i in range(129):v[i]+=p*vv[i]
   nt+=1
  assert p0==1 and (min(v),score(v))==(F(rf),F(S));nodes.append((F(rf),F(S)))
 assert nodes==sorted(set(nodes));assert nodes[0]==[(F(1,2),181),(F(3,5),181)][mode-1]
 assert nodes[-1]==[(F(35,36),F(1391,8)),(F(1),F(703,4))][mode-1];assert len(nodes)==[8,7][mode-1]
 for k,e in enumerate(curve['edges']):
  a,b=nodes[k:k+2];assert tuple(map(F,e['a']))==a and tuple(map(F,e['b']))==b
  v=weights(e['price']);slope=(a[1]-b[1])/(b[0]-a[0]);H=a[1]+slope*a[0];assert sum(v)==slope>0
  assert max(paid(gg,v).values())==H
  cheap=max(cheap_upper(mode,v,False).values());assert cheap-H==F(e['cheap_excess'])
  if k==0:assert cheap<H
 assert len(curve['edges'])+1==len(nodes)
 d=weights(curve['max_floor']);assert sum(d)==1 and max(paid(gg,d,0).values())==nodes[-1][0]
 print('mode',mode,'paid vertices',len(nodes),'interpolating edges',len(curve['edges']),'primal physical tickets',nt,'max floor',nodes[-1][0],'paid last endpoint',nodes[-1][1],'all-opening first segment',nodes[:2])
 # All-opening cert: primal uses full command trees, no hidden target in the ticket choice.
 v=[F(0)]*129;tot=F(0);tickets=get(f'cert/tickets-{mode}-lower.json')
 for x in tickets:
  p=F(x['p']);assert p>0;tot+=p;z=[trace(x['tree'],i)for i in range(129)];assert admiss(z,mode)and score(z)==x['s']
  for i,y in enumerate(z):v[i]+=p*y
 d=weights(get(f'cert/prices-{mode}.json'));pa=paid(gg,d);ch=cheap_upper(mode,d,True);u=max(max(ch.values()),max(pa.values()))-sum(d)
 lo=[F(1249,7),F(3041,17)][mode-1];hi=[F(1259,7),F(721,4)][mode-1]
 assert tot==1 and min(v)==1 and score(v)==lo and u==hi and u>lo
 print('mode',mode,'every-name expected floor one all-first weighted bracket',lo,hi,'width',hi-lo,'primal tickets',len(tickets),'binding paid',[k for k,x in pa.items()if x==u+sum(d)],'binding cheap',[k for k,x in ch.items()if x==u+sum(d)])
if __name__=='__main__':
 pincheck();world();aliases();checkraw();check(1);check(2)

