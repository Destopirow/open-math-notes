from entry import *
from fractions import Fraction as F
import subprocess as sp
O=read('inputs/frontier.json');T=O['names'];W=[wt(t) for t in T]
C=entry()[0]
for k,q,u in [(133,'8016513',(1,1)),(131,'815164',(0,0)),(130,'4860',(0,1)),(132,'246850381',(2,2))]:C=split(C,k,q)[u]
assert sorted(C)==T and len(T)==19
caps=Path('cert/paidbound.log').read_text().splitlines();assert [int(l.split()[1])for l in caps]==[4,6,7,8,9];paidn=max(int(l.split()[-1])for l in caps);assert paidn==12
oracle=sp.Popen(['work/oracle'],stdin=sp.PIPE,stdout=sp.PIPE,text=True)
cache={}
def replay(tree):
 enc=json.dumps(tree);v=cache.get(enc)
 if v is None:
  s=deploy(tree,T,3,{4,6,7,8,9});v=[s[t]for t in T];assert min(v)>=0;cache[enc]=v
 return v
def primal(r,m=False):
 p=F(r['v'] if m else r['p']);e=[F(0)]*19;sw=0
 for a,g,t in r['primal']:
  a=F(a);assert a>0 and g==replay(t);sw+=a
  for j in range(19):e[j]+=a*g[j]
 assert sw==1 and min(e)>=p
 v=sum(x*y for x,y in zip(W,e))
 if m:assert min(e)==p
 else:assert v==F(r['v'])
 return p,v,len(r['primal'])
def dual(r,m=False):
 d=list(map(F,r['d']));al=F(r['alpha']);assert min(d)>=0
 if m:assert sum(d)==1
 w=[a+(0 if m else b)for a,b in zip(d,W)];den=math.lcm(*(x.denominator for x in w));oracle.stdin.write(' '.join(str(int(x*den))for x in w)+'\n');oracle.stdin.flush();s,t,o,tr=oracle.stdout.readline().split(' ',3);t,o=int(t),int(o);g=replay(json.loads(tr));assert g==[2*(t>>j&1)+(o>>j&1)for j in range(19)] and sum(x*y for x,y in zip(w,g))==F(int(s),den)==al
 pu=sum(sorted(w)[-paidn:]);assert pu<=al
 return al,sum(d),pu
top=primal(O['maxmin'],True);a,s,u=dual(O['maxmin'],True);assert a==top[0]==F(100,121)
print('maxmin',a,'paidUB',u,'tickets',top[2])
v=list(map(primal,O['points']));assert len(v)==10 and v[0][:2]==(F(3,4),18)and v[-1][:2]==(F(100,121),F(2100,121))and len(O['lines'])==len(v)-1
for i,r in enumerate(O['lines']):
 a,s,u=dual(r);x,y=v[i:i+2];assert x[0]<y[0]and a-s*x[0]==x[1]and a-s*y[0]==y[1]
 print('segment',x[0],y[0],a,s,'paidUB',u,'scores',x[1],y[1],'tickets',x[2],y[2])
print('physical literal trees replayed',len(cache),'maximum floor',top[0])
