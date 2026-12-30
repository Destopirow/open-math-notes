"""Fixed certificates only; no floating point or optimizer. Run from the archive root."""
from board import *
from copy import deepcopy
from prior_audit import pincheck,world,aliases,checkraw,admiss
from requests import queries
from pricing import Front
from credit import Credit
root=list(range(len(C)));G={10*x+y:g for(x,y),g in split('G 04 1',root).items()}
def sc(v):return sum(x*y for x,y in zip(w,v))
def check_arms():
 z=json.loads(P('inputs/04.strict.physical.json').read_text())
 assert [(r,len(G[r]),sum(w[i]for i in G[r]),sum(w[i]*trace(z,i)for i in G[r]))for r in [0,1,10,11]]==[(0,45,45,51),(1,39,42,46),(10,27,29,40),(11,18,22,37)]
 deletion=[r.split()for r in P('inputs/r76-deletion-bound.tsv').read_text().splitlines()];assert len(deletion)==129
 for r,g in G.items():
  # Reported deletion rows cover cheap and global-high paid middle; R76 low-arity exclusion is a prior lemma.
  assert set(C[i]for i in g)=={t for j,t,w0,S,val,flag in deletion if int(j)==r}
  assert max(int(val)-int(w0)for j,t,w0,S,val,flag in deletion if int(j)==r)=={0:51,1:46,10:40,11:38}[r]
 ct=collections.Counter();vecs=collections.defaultdict(set)
 for row in P('cert/paid45-menu.tsv').read_text().splitlines():
  m,v,raw=row.split(maxsplit=2);m=int(m);v=tuple(ord(c)-49 for c in v);p=compile(json.loads(raw),G[0],4,U|{2})
  assert v==tuple(trace(p,i,4,U|{2})for i in G[0]);assert (admiss(list(v),m)if m else min(v)>=1)
  assert len(p[0].split())>=2 and (len(p[0].split()[1])in U|{2});assert v not in vecs[m];ct[m]+=1;vecs[m].add(v)
 for vs in vecs.values():
  assert all(not any(all(x<=y for x,y in zip(v,u))for u in vs if u!=v)for v in vs)
 assert ct=={0:4,1:183,2:147};print('G04 paid middle/45 local attainable antichains:',dict(ct))
def graph():
 z=get('inputs/04020.zero.physical.json');gr=next(g for g in split(z[0],root).values()if len(g)==41);rr=list(lab(z[0],C[gr[0]]))
 def pick(p,t):
  if p==['pass']and t:return ['guess',t]
  return [pick(x,t)for x in p]if isinstance(p,list)else p
 E=set();cert={}
 for l in P('cert/graph.tsv').read_text().splitlines():
  x,y,yes,raw=l.split(maxsplit=3);assert yes in ('0','1');e=x,y;assert e not in cert;cert[e]=yes
  if yes=='0':continue
  E.add(e)
  for t in [None,x,y]:
   p=compile(pick(json.loads(raw),t),gr,4,U|{5});tr=deepcopy(z);tr[1]=[[a,p if a==rr else b]for a,b in tr[1]]
   v=[trace(tr,i)for i in root];assert min(v[i]for i in root if i not in gr)>=1
   assert [v[i]for i in gr]==[int(C[i]not in e) if not t else -1 if C[i]in e and C[i]!=t else 1 for i in gr]
   assert sc(v)==174
 V={v for e in E for v in e};assert len(E)==9 and len(V)==9 and set(cert)==set(itertools.combinations(sorted(V),2))
 cov={'126457308','126458307','126750348','126758340'};assert all(cov.intersection(e)for e in E)
 mt=[('126450387','126750348'),('126457308','126857304'),('126457380','126758340'),('126458307','126750384')]
 assert all(e in E for e in mt) and len(set(sum((list(e)for e in mt),[])))==8
 print('G04020/41:',len(E),'valid physical zero pairs,',len(cert)-len(E),'excluded; 27 physical whole policies at 174; disjoint 4-edge matching & 4-vertex cover => max Z floor 3/4, S 7/9.')
def lottery(m):
 v=[F(0)]*len(C);ss=0;tt=0;ls=get(f'cert/lottery-{m}.json')
 for t in ls:
  p=F(t['p']);assert p>0
  x=[trace(t['tree'],i)for i in root];assert admiss(x,m) and sc(x)==t['s']
  ss+=p*sc(x);tt+=p;v=[a+p*b for a,b in zip(v,x)]
 assert tt==1 and min(v)==1 and ss==sc(v)=={1:F(3037,17),2:F(5547,31)}[m]
 print('Z'if m==1 else 'S','actual whole-ticket lottery:',len(ls),'tickets, min expected',min(v),'weighted total',ss)
def proof():
 raw=P('work/support.tsv').read_text().splitlines()
 for k,(m,tag,scale,us)in enumerate(queries()):
  d=[F(t,scale)-w[i]for i,t in enumerate(us)];assert min(d)>=0 and all(d[i]==0 for r in(1,10)for i in G[r])
  unit=U|{2};rmax={};actual={}
  for line in raw:
   row=line.split(' ',6)
   if len(row)!=7 or row[0]!=str(k):continue
   _,rs,paidflag,md0,s,fake,t=row; r=int(rs);md=int(md0);g=G[r];key=r,md
   if t=='-':continue
   val=F(int(s),scale);rmax[key]=max(val,rmax.get(key,-1000))
   if int(fake):continue
   p=compile(json.loads(t),g,4,unit);v=[trace(p,i,4,unit)for i in g]
   assert (admiss(v,md)if md else min(v)>=1) and val==sum(F(us[i],scale)*x for i,x in zip(g,v))
   actual[key]=max(val,actual.get(key,-1000))
  for md in [0,m]:rmax[11,md]=max(rmax[11,md],37+2*sum(d[i]for i in G[11]))
  assert rmax==actual,(k,rmax,actual) # matching physical maxima including the conservative 18 supplement
  # Unpriced siblings have the same certified optimum in all three modes; defect allocated once.
  def whole(v):return 86+max(v[0,m]+v[11,0],v[0,0]+v[11,m],v[0,0]+v[11,0])-sum(d)
  local=whole(rmax);print('G04',tag,'Z'if m==1 else 'S','joint per-reply tilted [45 strict,45 soft,39,27,18 strict,18 soft]:',[str(rmax[0,0]),str(rmax[0,m]),46,40,str(rmax[11,0]),str(rmax[11,m])],'exact centered support',local)
  if tag=='r79':continue
  fr=Front(m);cr=Credit(fr);scores={'G 04 1':local}
  for q,v,s in fr.oracle(d,onlypaid=True):scores['paid/'+q]=s+sum(di*(x-1)for x,di in zip(v,d))
  for q in fr.cheap:
   if q=='G 04 1':continue
   out=cr.price(d,q)
   if out:
    s,v=out;scores[q]=s+sum(di*(x-1)for x,di in zip(v,d))
  bound=max(scores.values());assert bound==F(get(f'cert/dual-{m}.json')['bound'])
  print('Z'if m==1 else 'S','all-opening upper',bound,'binding envelope classes',[q for q,v in scores.items()if v==bound])
if __name__=='__main__':
 pincheck();world();aliases();checkraw();check_arms();graph();lottery(1);lottery(2);proof()
