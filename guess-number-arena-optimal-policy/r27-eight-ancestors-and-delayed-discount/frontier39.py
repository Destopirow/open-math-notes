"""Native posterior stabilizer and within-width partition refinement; domination does not identify the value of the dominated root."""
from pathlib import Path
import itertools,json,os
from collections import defaultdict,Counter
P=Path(__file__).resolve().parent;R=P/'records';RR=Path(os.environ.get('R26','guess-audit-relay6/r26'));B=Path(os.environ.get('R25','guess-audit-relay5/r25'))
exec((RR/'independent-native-base.py').read_text().split('class Node:')[0].replace("P=Path(__file__).resolve().parent;R=P/'records'",""))
C=(B/'six-39.txt').read_text().split()[5:];assert len(C)==39;ix={t:i for i,t in enumerate(C)};G=defaultdict(list)
for x in '0123456789':G[tuple(sum(len(t)==n and j<len(t) and t[j]==x for t in C)for n in sorted(set(map(len,C)))for j in range(9))].append(x)
aut=[]
for ps in itertools.product(*[list(itertools.permutations(s))for s in G.values()]):
 tr=str.maketrans({u:v for h,p in zip(G.values(),ps)for u,v in zip(h,p)})
 if {t.translate(tr)for t in C}==set(C):aut.append('0123456789'.translate(tr))
assert aut==['0123456789','0213456789'];tr=str.maketrans('0123456789',aut[-1]);pi=[ix[t.translate(tr)]for t in C]
def split(o,q,c):
 d=defaultdict(int)
 for i,t in enumerate(C):d[obs(o,q,c,t)]|=1<<i
 return tuple(sorted(d.values()))
def perm(P):return tuple(sorted(sum(1<<pi[i]for i in range(len(C))if s>>i&1)for s in P))
def load(f):
 d={};ub={}
 for line in f.read_text().splitlines():
  a=line.split()
  if a[:1]!=['LIVE']:continue
  _,k,h,o,q,c=a;p=split(o,q,int(c));assert int(k)==len(q) and (len(q),p)not in d;d[len(q),p]=(o,q,int(c));ub[len(q),p]=int(h)
 return d,ub
d0,v0=load(R/'eligible-39.txt');d,v=load(R/'third-39.txt');assert len(d0)==804 and len(d)==802 and d.keys()<=d0.keys() and max(v.values())==142
assert all((k,perm(p))in d and v[k,p]==v[k,perm(p)] for k,p in d)
held=split('R','54016',0);known={(5,held),(5,perm(held))};assert known<=d.keys()
refines=lambda p,z: len(p)>=len(z) and all(any(s&u==s for u in z)for s in p)
eliminated={key for key in d if any(k==key[0] and refines(p,key[1])for k,p in known)}
left={key for key in d if key not in eliminated};maximal=set()
for k,p in left:
 if not any(l==k and len(q)>len(p)and refines(q,p) for l,q in left):maximal.add((k,p))
assert all((k,perm(p))in maximal for k,p in maximal)
rep=sorted((k,p)for k,p in maximal if p<=perm(p))
domin={}
for k,p in left:
 if (k,p)in maximal:continue
 z=next((q for l,q in sorted(maximal)if l==k and refines(q,p)),None);assert z;domin[str(d[k,p])]=d[k,z]
Q=[dict(k=k,bound=v[k,p],q=d[k,p],selfConjugate=p==perm(p))for k,p in rep]
# Any optimum >134 has a representative among Q. If a dominated root itself could beat 134, its dominator is no worse.
out=dict(stabilizer=aut,oldRootOrbit=[d[q]for q in sorted(known)],level2=len(d0),level3=len(d),depthEliminated=[d0[q]for q in sorted(d0.keys()-d.keys())],knownDominated=[d[q]for q in sorted(eliminated)],remainingBeforeDominance=len(left),maximal=len(maximal),maxSelf=sum(p==perm(p)for k,p in maximal),maximalOrbitRepresentatives=Q,domination=domin,by=dict(Counter(k for k,p in rep)),upper=max(v[k,p]for k,p in rep),interval=[134,142])
(R/'frontier39.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('39',len(eliminated),len(left),len(maximal),len(rep),out['by'],out['upper'])
