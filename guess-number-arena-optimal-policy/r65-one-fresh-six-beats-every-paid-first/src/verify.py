"""Direct cold ledger. No shared feedback/target generator, partition code or stored search labels."""
import itertools,math,collections,bisect,hashlib,json
from pathlib import Path
D=Path(__file__).resolve().parents[1]
def read(p):return json.loads((D/p).read_text())
def reply(k,w,t):
 assert w and len(w)<=9 and all(c in '0123456789'for c in w)
 if k==137:return sum(c in t for c in w)
 if k==138:
  a=[]
  for x in w:
   if x in t:
    v=t.index(x);i=bisect.bisect_left(a,v)
    if i==len(a):a.append(v)
    else:a[i]=v
  return len(a)
 if k==139:return tuple(sum(w[i:i+j] in t for i in range(len(w)-j+1)) for j in range(2,len(w)+1))
 c=k-128;assert len(w)==1 and c==0 or 1<=c<len(w)
 aa=[x==y for x,y in zip(w,t)];return sum(aa[:c]),sum(aa[c:])
def mass(t):return math.factorial(9-len(t))
def split(X,k,w):
 d={}
 for t in X:d.setdefault(reply(k,w,t),[]).append(t)
 return d
def deploy(X,b,paid,p):
 if not p:
  bet=min(X,key=lambda t:(-mass(t),t));yes=(b+1)*mass(bet)>sum(map(mass,X))
  return {t:(b if t==bet else -1) if yes else 0 for t in X}
 k,w,c=p;grp=split(X,k,w);children={};b2=b-1-(len(w) in paid);assert b2>=0
 for rep,q in c:
  assert rep in X;key=reply(k,w,rep);assert key not in children;children[key]=q
 return {t:v for key,s in grp.items() for t,v in deploy(s,b2,paid|{len(w)},children.get(key)).items()}
def measure(v):
 return [sum(mass(t)*s for t,s in v.items()),sum(s>0 for s in v.values()),sum(s<0 for s in v.values()),sum(s==0 for s in v.values())]
def sha(v):return hashlib.sha256(''.join(f'{t} {mass(t)} {v[t]}\n'for t in sorted(v)).encode()).hexdigest()
def run():
 C=[];n0=wt=0;z=0
 for n in range(10):
  for a in itertools.permutations('0123456789'.replace(str(n),''),n):
   t=''.join(a);n0+=1;wt+=mass(t)
   if not all(c in t for c in '034568'):continue
   assert reply(137,'000344568',t)==9;z+=1
   if reply(132,'80655437',t)==(1,2):C.append(t)
 assert (n0,wt,z,len(C))==(986410,3628800,378000,7329)
 C.sort();P=read('inputs/A.r64.json');T=split(C,*P[:2])[3,1];assert len(T)==276 and sum(map(mass,T))==296 and sorted(T)==(D/'work/A10').read_text().split()
 old=deploy(C,8,{8,9},P);base=deploy(T,7,{7,8,9},next(p for t,p in P[2]if t in T));assert measure(old)==[22051,7319,3,7] and measure(base)==[1077,276,0,0]
 out={'old':[measure(old),sha(old)],'base':[measure(base),sha(base)],'alphabets':dict(collections.Counter(''.join(sorted(t))for t in T))}
 for w in (5,6):
  Q=read(f'cert/A.w{w}.json');p=read(f'cert/parent.w{w}.json');assert Q[:2]==P[:2] and dict(Q[2])=={t:(p if t in T else c)for t,c in P[2]}
  a=deploy(T,7,{7,8,9},p);b=deploy(C,8,{8,9},Q)
  assert {t:x for t,x in b.items()if t in set(T)}==a and all(b[t]==old[t]for t in C if t not in a)
  assert measure(b)[0]-measure(a)[0]==20974 and len(p[1])==w
  g=split(T,*p[:2]);oldg=split(T,130,'4046');assert {frozenset(s)for s in g.values()}!={frozenset(s) for s in oldg.values()}
  detail=[[str(key),len(s),sum(map(mass,s)),sum(mass(t)*a[t]for t in s)]for key,s in sorted(g.items())]
  changes=[[t,mass(t),base[t],a[t]]for t in sorted(T)if base[t]!=a[t]]
  out[str(w)]={'physical_first':p[:2],'parent':measure(a),'parent_sha':sha(a),'whole':measure(b),'whole_sha':sha(b),'true_replies':detail,'changed':changes}
  print(w,p[:2],measure(a),measure(b),len(changes),sha(a),sha(b))
 return out
if __name__=='__main__':
 s=run();path=D/'cert/signed.json';data=json.dumps(s,sort_keys=True,separators=(',',':'))+'\n'
 if path.exists():assert path.read_text()==data
 else:path.write_text(data)
