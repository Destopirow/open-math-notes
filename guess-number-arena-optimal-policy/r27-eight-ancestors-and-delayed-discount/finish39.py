from pathlib import Path
import os,json
P=Path(__file__).resolve().parent;R=P/'records';B=Path(os.environ.get('R25','guess-audit-relay5/r25'));RR=Path(os.environ.get('R26','guess-audit-relay6/r26'))
exec((RR/'independent-native-base.py').read_text().split('class Node:')[0].replace("P=Path(__file__).resolve().parent;R=P/'records'",""))
J=lambda p:json.loads(p.read_bytes());C=(B/'six-39.txt').read_text().split()[5:];assert len(C)==39;z=J(R/'named39.json');v=rec(C,6,960,z['plan']);assert v==[136,39,0,0]
L=(R/'paid16.txt').read_text().splitlines();g=[];r=[]
for k,l in zip(range(5,10),L):
 a=l.split();assert int(a[1])==k;assert int(a[a.index('rawG')+1])==10**k*(k-1)
 g.append(int(a[a.index('green')+1]));r.append(int(a[a.index('completeRedUpper')+1]))
assert len(L)==5 and max(g)==6 and max(r)==10
fresh=int((R/'fresh16.txt').read_text().split('FRESHUP ')[1].split()[0]);assert fresh==42
H=sorted((R/'paid16.in').read_text().split()[1:]);assert len(H)==16 and all(len(t)==9 for t in H);assert all(obs('R','54076',0,t)==(0,0,0,1)for t in H)
assert max(map(len,H))==9 and len({frozenset(t)for t in H})==1;paid=2*len(H)+max(0,9,max(g),max(r));assert paid==42
for q in z['children']:
 if q[1]==16:q[-1]=min(q[-1],max(fresh,paid))
 assert max(q[3:5])==q[-1]
assert sum(q[-1]for q in z['children'])==136;fr=J(R/'frontier39.json')
# Apply the newly certified threshold before the same exact-width, same-stock refinement comparison.
allv={};rep={};W=range(len(C))
def part(o,q,c):
 m=defaultdict(int)
 for i,t in enumerate(C):m[obs(o,q,c,t)]|=1<<i
 return tuple(sorted(m.values()))
for l in (R/'third-39.txt').read_text().splitlines():
 a=l.split()
 if a[0]=='LIVE':
  _,k,u,o,s,c=a;k=int(k);key=k,part(o,s,int(c));allv[key]=int(u);rep[key]=[o,s,int(c)]
champ=(5,part('R','54076',0));assert {k for k,v in allv.items()if v==142}=={champ};allv[champ]=136
active={k for k,v in allv.items()if v>136};sigma=str.maketrans('12','21');pi=[C.index(t.translate(sigma))for t in C]
def perm(q):return tuple(sorted(sum(1<<pi[i]for i in W if u>>i&1)for u in q))
def ref(p,z):return all(any(s&u==s for u in z)for s in p)
maximal={(k,p)for k,p in active if not any(l==k and len(q)>len(p)and ref(q,p)for l,q in active)}
assert all((k,perm(p))in maximal and allv[k,perm(p)]==allv[k,p] for k,p in maximal)
reps=sorted((k,p)for k,p in maximal if p<=perm(p))
out=dict(held=136,heldSigned=v,branch=z['children'],hard16=dict(paid=paid,fresh=fresh,red=r,green=g),tier3=802,above136=len(active),maximal=len(maximal),orbitCount=len(reps),reps=[[k,allv[k,p],*rep[k,p]]for k,p in reps],unrestricted=[136,max(allv[k]for k in active)],green129=[544,408+max(allv[k]for k in active)])
assert out['unrestricted']==[136,140]and out['green129']==[544,548];(R/'final39.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('39FINAL',len(active),len(maximal),len(reps),out['unrestricted'],out['green129'])
