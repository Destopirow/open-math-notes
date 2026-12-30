"""Independent signed literal path interpreter. No C++ labels, rank profiles or search values used."""
import math, itertools, json, hashlib,sys
from pathlib import Path
from collections import defaultdict,Counter
D=Path(__file__).resolve().parents[1]
def read(p):return json.loads((D/p).read_text())
def reply(k,q,t):
 assert 1<=len(q)<=9 and q.isdigit()
 if k<=136:
  cut=k-128
  assert (cut==0 and len(q)==1) or 0<cut<len(q)
  return tuple(sum(q[i]==t[i] for i in inds if i<len(t)) for inds in (range(cut),range(cut,len(q))))
 if k==137:return sum(1 for a in q if a in t)
 if k==138:
  d=[0]*(len(q)+1)
  for c in t:
   prev=d.copy()
   for i,y in enumerate(q,1):
    d[i]=max(d[i-1],prev[i],prev[i-1]+(c==y))
  return d[-1]
 assert k==139
 return tuple(sum(q[i:i+w] in t for i in range(len(q)-w+1)) for w in range(len(q),1,-1))
def split(C,k,q):
 s=defaultdict(list)
 for t in C:s[reply(k,q,t)].append(t)
 return s
def wt(t):return math.factorial(9-len(t))
def deploy(P,C,b,used):
 if P is None:
  winner=min(C,key=lambda t:(-wt(t),t))
  return {t:(b if t==winner else -1) if (b+1)*wt(winner)>sum(map(wt,C)) else 0 for t in C}
 k,q,cs=P;g=split(C,k,q);n=b-1-(len(q) in used);assert n>=0
 table={}
 for t,c in cs:
  assert t in C
  v=reply(k,q,t);assert v not in table;table[v]=c
 return {t:z for v,T in g.items() for t,z in deploy(table.get(v),T,n,used|{len(q)}).items()}
def meas(z):return [sum(wt(t)*i for t,i in z.items()),sum(i>0 for i in z.values()),sum(i<0 for i in z.values()),sum(i==0 for i in z.values())]
def digest(z):return hashlib.sha256(''.join(f'{t} {wt(t)} {s}\n' for t,s in sorted(z.items())).encode()).hexdigest()
def entry():
 w=n=Y=0;C=[]
 for l in range(10):
  for p in itertools.permutations('0123456789'.replace(str(l),''),l):
   t=''.join(p);n+=1;w+=wt(t)
   if not set('034568').issubset(t):continue
   assert reply(137,'000344568',t)==9;Y+=1
   if reply(132,'80655437',t)==(1,2):C.append(t)
 assert (n,w,Y,len(C))==(986410,3628800,378000,7329)
 T=split(C,133,'8016513')[3,1]
 assert sorted(T)==(D/'inputs/names.txt').read_text().split()
 return sorted(C),sorted(T)
def audit():
 C,T=entry();inc=read('inputs/A.r64.json');old=read('inputs/A.w6.json');new=read('cert/A.new.json')
 Q=read('inputs/parent.w6.json');N=read('cert/parent.new.json');G=split(T,131,'841457')
 assert Q[:2]==N[:2]==[131,'841457'] and len(G)==13
 assert set(dict(Q[2]))==set(dict(N[2]))
 for t,sub in Q[2]:
  if reply(131,'841457',t) not in [(0,1),(1,1)]:assert sub==dict(N[2])[t]
 assert new[:2]==old[:2]==[133,'8016513']
 assert new[2]==[[t,N if t in T else p]for t,p in old[2]] and next(p for t,p in old[2]if t in T)==Q
 out={}
 for name,p in [('inc',inc),('w6',old),('new',new)]:
  v=deploy(p,C,8,{8,9});assert len(v)==7329
  sub=next(x for t,x in p[2] if t in T);vp=deploy(sub,T,7,{7,8,9});assert all(v[t]==vp[t] for t in T)
  sizes={str(key):[len(S),sum(map(wt,S)),sum(wt(t)*vp[t] for t in S)] for key,S in sorted(G.items())}
  changes={} if name!='new' else {t:[prev[t],x] for t,x in v.items() if prev[t]!=x}
  if name=='w6':prev=v
  out[name]={'whole':[meas(v),digest(v)],'parent':[meas(vp),digest(vp)],'13_branches':sizes,'changes_vs_w6':changes}
 assert out==read('cert/signed.json')
 for tag,g,k,q,target in [('z0',0,139,'58340',171),('z1',1,130,'4047',212),('q34',0,139,'5834',154),('r70',1,130,'40470',198)]:
  S=G[g,1];groups=split(S,k,q);heads=set()
  for file in [D/'cert'/tag,D/'work'/tag]:
   vals=[]
   for line in file.read_text().splitlines():
    _,_,_,rep,_,n,_,mass,_,lower,upper,_,oracle,policy=(line.split(' ',13))
    V=groups[reply(k,q,rep)];assert rep in V and int(n)==len(V) and int(mass)==sum(map(wt,V))
    v=meas(deploy(json.loads(policy),V,5,{6,7,8,9,len(q)}))[0]
    assert v==int(lower)==int(upper);vals.append((rep,v))
   assert len(vals)==len(groups) and len({reply(k,q,t)for t,v in vals})==len(groups) and sum(v for t,v in vals)==target
   heads.add(tuple(vals))
  assert len(heads)==1;print(tag,q,target,sorted(heads)[0])
 assert all(reply(130,'4047',t)==reply(130,'40470',t) for t in G[1,1])
 assert {frozenset(v) for v in split(G[0,1],139,'5834').values()}!={frozenset(v) for v in split(G[0,1],139,'58340').values()}
 print([(k,p['parent'][0],p['whole'][0])for k,p in out.items()])
if __name__=='__main__':audit()
