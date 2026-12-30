from menu import *
import sys,itertools
def out(j,opt,flag):
 for l in P(f'work/shape-{j}-{opt}.log').read_text().splitlines():
  if not l.startswith('out '):continue
  _,lab,fr,code,f,tree=l.split(' ',5)
  if int(fr)==flag:return int(code),int(f),json.loads(tree)
 assert False
def forced(j,opt):
 d={}
 for l in P(f'work/force-{j}-{opt}.log').read_text().splitlines():
  if not l.startswith('forced '):continue
  _,lab,k,q,code,f,tree=l.split(' ',6);assert int(lab)==j
  d[command(int(k),q)]=int(code),int(f),json.loads(tree)
 return d
def bake(p,g,b,u,chosen,log):
 assert b>0 and g
 if p is None:assert len(g)==1;return ['S '+C[g[0]]]
 if p==['cluster']:
  assert len(g)==2;pair=tuple(sorted(C[i]for i in g));log.append(pair)
  if pair not in chosen:return zero(g,b,u)
  return ['S '+chosen[pair]]
 k,q,ls=p;a=command(k,q);m={lab(a,t):r for t,r in ls};assert len(m)==len(ls)and all(C.index(t)in g for t,_ in ls)
 c=1+(len(q)in u);assert b>c
 return [a,[[list(l),bake(m.get(l),v,b-c,u|{len(q)},chosen,log)]for l,v in sorted(split(a,g).items())]]
def main():
 assert {(j,len(g),sum(w[i]for i in g))for j,g in G.items()}=={(0,38,38),(1,25,28),(10,37,40),(11,17,19),(20,9,10),(21,3,3)}
 assert all(out(j,o,mode)[:2]==((9 if mode==0 else 3,0)if j==0 else(3 if mode==0 else 1,0))for j in(0,10)for o in(0,1)for mode in(0,1))
 assert all(out(j,0,1)[:2]==(0,0)for j in(1,11,20,21))
 for j,n,lo in [(0,4,37),(10,3,84),(1,1,None)]:
  ls=P(f'work/refined-02080-{j}.tsv').read_text().splitlines();assert len(ls)==n==len(set(x.split()[0]for x in ls))and all(x.split()[1]=='1'for x in ls)
  if lo:assert len(P(f'work/low-02080-{j}.tsv').read_text().splitlines())==lo
 als=P('work/aliases.log').read_text().splitlines();assert list(map(int,als[0].split()))==[700000,400,200,200,200]
 # Independent, easy constructive description: arbitrary digits in the two constant columns.
 target=sorted(tuple(v)for v in G.values()); alias=collections.Counter()
 for a,b in itertools.product('0123456789',repeat=2):
  for c in (1,2,3,4):
   parts=sorted(tuple(v)for v in split(f'G 02{a}8{b} {c}',range(129)).values());assert tuple(G[0])in parts and (parts==target)==(c in(2,3));alias[c]+=1
 assert alias==dict.fromkeys([1,2,3,4],100);print('all 400 excluded literal firsts: G 02a8b, a,b arbitrary; cuts 2,3 identical whole partition')
 d=get('work/menus-middles.json');assert len(d['0'])==24 and set(d['10'])=={'L 721'}and not(set(d['0'])&set(d['10']));allq=set(d['0'])|set(d['10'])
 u=forced(1,1);assert set(u)==allq and all(c>0 for c,_,_ in u.values())
 # Reprice optional already paid width-nine second: root-out '9' at 38 and '3' at 37 exclude it at the optimum.
 chosen={0:'G 140 1',10:'L 721',1:'L 152',11:'L 721',20:'G 140 1',21:'G 140 1'};t={}
 for j,a in chosen.items():
  code,f,r=out(j,0,1)if j==1 else forced(j,0)[a];assert not f and code=={0:3,10:1}.get(j,0)and command(r[0],r[1])==a;t[j]=r
 def make(which):
  ps=[];tr=[openq,[[[j//10,j%10],bake(t[j],G[j],4,U|{5},which,ps)]for j in sorted(G)]]
  assert set(a[1][0]for a in tr[1])==set(chosen.values()) and len(set(chosen.values()))==3 and all(len(a.split()[1])==3 for a in chosen.values())
  v=[trace(tr,i)for i in range(129)]; assert len(ps)==3 and len(set(sum((list(p)for p in ps),[])))==6
  return tr,v,sorted(ps)
 _,_,pairs=make({});rows=[]
 for orders in itertools.product(range(3),repeat=3):
  which={pair:pair[o-1]for pair,o in zip(pairs,orders)if o};tr,v,ps=make(which);assert ps==pairs
  e=len(which);assert v.count(-1)==e and v.count(0)==6-2*e and sum(x<=0 for x in v)==6-e
  rows.append({'orientations':orders,'wrong':e,'zeros':v.count(0),'positive':sum(vv>0 for vv in v),'native':sum(x*s for x,s in zip(v,w)),'tree':tr})
 save('work/27-tickets.json',rows);print('fixed board',[(j,len(g),sum(w[i]for i in g))for j,g in sorted(G.items())]);print('thresholds',[(j,out(j,0,0)[0],out(j,0,1)[0])for j in sorted(G)]);print('aliases literal width5:',als[0]);print('exact physical menu 3, width 3 only:',sorted(set(chosen.values())),'pairs',pairs)
 for t in range(4):
  rr=[x for x in rows if x['wrong']==t];print('wrong cap',t,'minimum nonpositive',6-t,'minimum zeros',6-2*t,'ticket count',len(rr),'native range for these tickets only',min(x['native']for x in rr),max(x['native']for x in rr))
 print('verified 27*129 positive/zero/wrong terminal traces; no root native update')
def roots():
 from upper83 import run
 for m,lb,ub in [(1,F(10375,58),F(207559,1156)),(2,F(19191,107),F(9523,53))]:
  mix=get(f'cert/primal-{m}.json');ev=[F(0)]*129;mass=score=0
  for row in mix:
   p=F(row['p']);v=[trace(row['tree'],i)for i in range(129)];assert (min(v)>=0 and v.count(0)<=2 if m==1 else sum(x<=0 for x in v)<=1) and row['s']==sum(x*y for x,y in zip(w,v))and p>0;mass+=p;score+=p*row['s'];ev=[a+p*b for a,b in zip(ev,v)]
  actual=run(m,False);assert mass==1 and min(ev)>=1 and score==lb and actual==ub;print('root bounds',m,lb,ub,len(mix))
if __name__=='__main__':{'tickets':main,'roots':roots}[sys.argv[1]]()
