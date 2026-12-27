"""Independent literal observation, finite-stock sandwich and native signed replay."""
import sys,json,itertools,hashlib,math,functools
from pathlib import Path
from collections import Counter,defaultdict
P=Path(__file__).parent
js=lambda n:json.loads((P/n).read_text())
lines=lambda pat:[json.loads(t) for f in sorted(P.glob(pat)) for t in f.read_text().splitlines()]
S=js('small5-sites.json');RO=js('small5-roles.json');D={r[0]:r for r in lines('dp-lane*.jsonl')}
X={r[0]:r for r in lines('cross5-*.jsonl')} if '--cross' in sys.argv else {}
def rp(t,q,s):
 if t==137:return sum(d in s for d in q)
 if t==139:return tuple(sum(q[i:i+k] in s for i in range(len(q)+1-k)) for k in range(len(q),1,-1))
 if t==138:
  z=[0]*(len(s)+1)
  for c in q:
   h=[0]
   for i,d in enumerate(s):h.append(max(h[-1],z[i+1],z[i]+(d==c)))
   z=h
  return z[-1]
 c=t-128
 return (sum(q[i]==s[i] for i in range(min(c,len(q),len(s)))),sum(q[i]==s[i] for i in range(c,min(len(q),len(s)))))
def weight(s):return math.factorial(9-len(s))
def replay(C,plan,b,m):
 if plan is None:
  a=max(C,key=lambda t:(weight(t),t)); h=weight(a);W=sum(map(weight,C))
  if (b+1)*h>W:return [(b+1)*h-W,1,len(C)-1,0]
  for t in C:
   r=b;mask=m
   def ask(o,q):
    nonlocal r,mask
    r=max(0,r-1-(mask>>len(q)&1));mask|=1<<len(q);return rp(o,q,t)
   digs=[d for d in '0123456789' if ask(137,d)];cnt={d:0 for d in digs}
   for d,e in itertools.combinations(digs,2):cnt[e if ask(138,d+e)==2 else d]+=1
   assert r==0 and ''.join(sorted(digs,key=cnt.get))==t
  return [0,0,0,len(C)]
 t,q,k=plan; nb=b-1-(m>>len(q)&1);assert nb>=0
 assert q.isdigit() and 1<=len(q)<=9 and (t in (137,138,139) or (t==128 if len(q)==1 else 1<=t-128<len(q)))
 vals=defaultdict(list)
 for y in C:vals[rp(t,q,y)].append(y)
 kid={}
 for x,v in k:
  assert x in C
  y=rp(t,q,x);assert y not in kid;kid[y]=v
 a=[replay(z,kid.get(y),nb,m|1<<len(q)) for y,z in vals.items()]
 return list(map(sum,zip(*a)))
def physical(plan,role,CC):
 tr=lambda w:''.join(role[int(d)] for d in w)
 if plan is None:return None
 t,q,A=plan
 return [t,tr(q),[[tr(CC[(s&-s).bit_length()-1]),physical(v,role,CC)] for s,v in A]]
def decode(v,n):
 return tuple(sum(1<<i for i in range(n) if v>>(3*i)&7==z) for z in sorted({v>>(3*i)&7 for i in range(n)}))
def stat(a):return dict(sorted(a.items()))
G=[];signed=[0,0,0,0];scores=[0,0];delta=Counter();nsite=Counter();posit=Counter();sec=Counter();oldwidth=Counter();dpGap=Counter();freshub=Counter();oldub=Counter();loose=[];looseOld=[];noval=0;full=set();stseen=set();restricted=[];plans=[];extra=[];extraGain=0
for line in (P/'small5-classes.tsv').read_text().splitlines():
 a=line.split();j,n=map(int,a[:2]);C=a[2:2+n];nr=int(a[2+n]);r=D[j];old=r[-1];U=(1<<n)-1;w=list(map(weight,C));masks=[[w[i] for i in range(n) if s>>i&1] for s in range(1<<n)];mass=[sum(x) for x in masks];top=[max(x,default=0) for x in masks]
 H=lambda b,s:max(0,(b+1)*top[s]-mass[s]);upper=lambda b,s:max(H(b,s),max(b-1,0)*mass[s])
 assert r[2]==r[3];V=r[2]
 if X:
  x=X[j];assert x[1]==r[1] and len(x[2])==nr
  if r[1]:assert V==max(H(5,U),4*mass[U])
  else:
   B=[tuple(decode(k,n) for k in ks) for ks in x[3]]
   assert [len(Z) for Z in B]==[r[5][i][0] for i in range(4)]
   @functools.cache
   def reb(b,k,s):
    return set(tuple(sorted(s&v for v in row if s&v)) for row in B[k])
   @functools.cache
   def val(b,m,s):
    lo=H(b,s);hi=max(lo,max(b-2,0)*mass[s])
    if b<=1:return (lo,lo)
    ceil=upper(b,s)
    for k in range(4):
     if not (m>>k&1):continue
     for part in reb(b,k,s):
      p=[val(b-1,m^(1<<k),z) for z in part];lo=max(lo,sum(y[0] for y in p));hi=max(hi,sum(y[1] for y in p))
      if lo==ceil:return (lo,lo)
    return lo,hi
   assert val(5,15,U)==(V,V)
   o=max(H(5,U),3*mass[U],max(sum(upper(4,s) for s in p) for Z in B for p in Z));freshub[o-V]+=nr
   if o>V:
    sides=[max(sum(upper(4,s) for s in p) for p in Z) for Z in B]; strong=[max(sum(val(4,15^(1<<k),s)[1] for s in p) for p in Z) for k,Z in enumerate(B)];loose.append([j,C,[q[0] for q in old],V,o,sides,strong,r[4]])
 for i in range(nr):
  a3=a[3+n+i*3:6+n+i*3];ix=int(a3[0]);q=a3[1];t=int(a3[2]);oi,l,u=old[i];assert l==u and oi==ix and ix not in stseen;stseen.add(ix)
  site=S[ix];pj,role,cq=RO[ix]; tr=lambda s:''.join(role[int(d)] for d in s);assert pj==j and cq==q and tr(q)==site[4] and t==site[5] and set(map(tr,C))==set(site[7]);assert site[3]==992
  lit=defaultdict(list)
  for y,z in enumerate(C):lit[rp(t,q,z)].append(y)
  pp=tuple(sum(1<<v for v in z) for z in lit.values());bb=5-1-(site[3]>>len(q)&1)
  if X:
   assert set(pp)==set(decode(x[2][i],n))
   if r[1]:assert l==4*mass[U] and len(pp)==n and bb==4
   else:
    m=15 if bb==3 else 15^(1<<(len(q)-1));vv=[val(bb,m,s) for s in pp];assert sum(v[0] for v in vv)==l and sum(v[1] for v in vv)==u
    o=sum(upper(bb,s) for s in pp);oldub[o-u]+=1
    if o>u:looseOld.append([j,ix,t,q,pp,u,o])
  plan=physical(r[4],role,C);g=replay(site[7],plan,5,992);assert g[0]==V
  delta[V-u]+=1;nsite[n]+=1;scores[0]+=l;scores[1]+=V
  if V>u:
   for t2 in site[7]:assert t2 not in full;full.add(t2)
   for k in range(4):signed[k]+=g[k]
   sec[site[0]]+=1;posit[n]+=1;oldwidth[len(q)]+=1
   plans.append([ix,j,site[0],site[1],site[2],site[6],site[7],site[3],[site[5],site[4]],l,V,plan,g])
E=js('b5-origins.json');known={tuple(sorted(s[7])) for s in S}
for z in (P/'search5.out').read_text().splitlines():
 i,a,b,W,op,q,cut,ct=z.split();i,a,b,W,cut=map(int,(i,a,b,W,cut));s=E[i];C=s[7]
 if tuple(sorted(C)) in known:continue
 M=s[3];qq=s[4];t=s[5];bb=4-(M>>len(qq)&1);B=defaultdict(list)
 for y in C:B[rp(t,qq,y)].append(y)
 u=sum(max(0,(bb+1)*max(map(weight,p))-sum(map(weight,p)),(bb-1)*sum(map(weight,p))) for p in B.values())
 assert u==a==s[8] and W==sum(map(weight,C)) and not (M>>len(q)&1) and set(C).isdisjoint(full);full.update(C)
 plan=[dict(Y=137,R=139,L=138,G=128+cut)[op],q,[]];g=replay(C,plan,5,M);assert g[0]==b==4*W;extraGain+=b-u
 for k in range(4):signed[k]+=g[k]
 extra.append([i,s[0],s[1],s[2],s[6],C,M,[t,qq],a,b,plan,g])
assert len(stseen)==len(S)==7870 and len(D)==2517 and sum(delta.values())==len(S)
out={'classes':len(D),'allSites':len(S),'totalTargets':sum(len(s[7]) for s in S),'bySize':stat(nsite),'newValues':scores[1],'bestKeepingOldFirst':scores[0],'regret':scores[1]-scores[0],'byRegret':stat(delta),'improved':len(plans),'byNewSize':stat(posit),'bySection':stat(sec),'oldWidths':stat(oldwidth),'extraCount':len(extra),'extraGain':extraGain,'allNewSignedOnEdits':signed,'targetCountEdited':len(full),'simpleRegretSumLower':scores[1]-scores[0]+extraGain}
path=P/'records'; dump=lambda name,v:(path/(name+'.json')).write_text(json.dumps(v,separators=(',',':'))+'\n')
dump('five-repairs',{'cohort':plans,'extra':extra});dump('five-summary',out)
if X:
 assert len(X)==len(D)
 dump('five-cross',{'physicalClasses':len(X),'literalPhysicalWordsPerNontrivialClass':65440,'directPreviewsRoot':stat(freshub),'directPreviewsFixed':stat(oldub),'looseFree':loose,'looseLocked':looseOld,'allScopes':'complete literal 1/2/3/4, 4+4+5+6 mode/cuts, subset recurrences, true-word signed native replay 7870 roots plus additional repairs','digest':hashlib.sha256((path/'five-repairs.json').read_bytes()).hexdigest()})
print(json.dumps(out))
