from pathlib import Path
from itertools import permutations,product
from functools import lru_cache
from collections import defaultdict,Counter
import hashlib,json,math,sys,copy
P=Path
def sha(b):return hashlib.sha256(b).hexdigest()
def save(p,x):P(p).write_text(json.dumps(x,separators=(',',':'))+'\n')
def get(p):return json.loads(P(p).read_text())
def wt(t):return math.factorial(9-len(t))
@lru_cache(maxsize=180000)
def response(s,t):
 a,q,*rest=s.split()
 if a=='G':
  jj=int(rest[0])if rest else 0
  ok=[j<len(t)and c==t[j]for j,c in enumerate(q)]
  return (sum(ok[:jj]),sum(ok[jj:]))if rest else(sum(ok),)
 if a=='Y':return (sum(c in t for c in q),)
 if a=='R':return tuple(sum(q[i:i+j]in t for i in range(len(q)+1-j))for j in range(len(q),1,-1))
 assert a=='L'
 v=[0]*(len(t)+1)
 for x in q:
  y=[0]
  for i,z in enumerate(t):y.append(max(y[-1],v[i+1],v[i]+(x==z)))
  v=y
 return (v[-1],)
def groups(s,C):
 g=defaultdict(list)
 for t in C:g[response(s,t)].append(t)
 return g
def cmd(k,q):
 if k<137:return 'G '+q+(' '+str(k-128)if len(q)>1 else '')
 return {137:'Y ',138:'L ',139:'R '}[k]+q
def root():
 global C
 A=[];n=w=0
 for j in range(10):
  for p in permutations('0123456789'.replace(str(j),''),j):
   n+=1;w+=math.factorial(9-j);t=''.join(p)
   if set('034568')<=set(t) and response('G 80655437 4',t)==(1,2):A.append(t)
 C=sorted(t for t in A if response('G 8016513 5',t)==(1,1) and response('G 815164 3',t)==(0,0))
 print('literal world',n,w,'A',len(A),'ancestor',len(C))
 assert (n,w,len(A),len(C))==(986410,3628800,7329,375)
 C=[t for t in C if response('G 4860 2',t)==(0,1)]
 assert C==[x.split()[0]for x in P('inputs/parent4').read_text().splitlines()[1:]] and len(C)==129 and sum(map(wt,C))==138
def zero_pair(C,b,U):
 assert len(C)==2 and b==1
 for j in range(max(map(len,C))):
  for t in C:
   if j>=len(t):continue
   s=cmd(128+j,'0'*j+t[j]);g=groups(s,C)
   if len(g)==2:return [s,[[list(k),['S '+v[0]]] for k,v in sorted(g.items())]]
 raise AssertionError('unseparated pair')
def compile(p,CC,good,b,U,skip=None,mode='signed'):
 if p is None or p[0]in('guess','pass'):
  if p is None and good:
   t=min(good,key=lambda t:(-wt(t),t));assert len(good)==1 or (skip is None and (b+1)*wt(t)>sum(map(wt,good))),'invalid default wager'
  elif p is None:assert len(CC)==1;t=CC[0]
  else:assert p[0]=='guess';t=p[1]
  if skip in CC and len(CC)>1 and mode=='zero':return zero_pair(CC,b,U)
  return ['S '+t]
 k,q,edges=p;s=cmd(k,q);gg=groups(s,CC);ee={response(s,t):r for t,r in edges};assert len(ee)==len(edges)and all(t in good for t,r in edges)
 return [s,[[list(a),compile(ee.get(a),v,[t for t in v if t in good],b-1-(len(q)in U),U|{len(q)},skip,mode)]for a,v in sorted(gg.items())]]
def trace(p,t,b=5,U=frozenset((4,6,7,8,9))):
 tr=[]
 while len(p)==2:
  s,e=p;ww=len(s.split()[1]);a=response(s,t);ds={tuple(v):k for v,k in e};assert len(ds)==len(e)and a in ds
  fee=1+(ww in U);b=max(0,b-fee);U=U|{ww};tr.append([s,a,fee,b]);p=ds[a]
 s,=p;assert s.startswith('S ');tr.append(s);return (b if s[2:]==t else -1),tr
def eval(p):
 v={t:trace(p,t)[0]for t in C};return (sum(wt(t)*a for t,a in v.items()),sum(z>0 for z in v.values()),sum(z<0 for z in v.values()),sum(z==0 for z in v.values())),v
root()
U={4,6,7,8,9};old=groups('G 04020 1',C)
rows=[l.split()for l in P('work/rough.tsv').read_text().splitlines()]
def names(j):
 m=[int(i,16)for i in rows[j][4:7]];return [t for i,t in enumerate(C)if m[i//64]>>(i%64)&1]
assert {tuple(v)for v in old.values()}=={tuple(names(j))for j in range(65,71)}
wits=[x.split(maxsplit=4)for x in P('work/deletion-d.tsv').read_text().splitlines()if x.startswith('65 ')and x.split()[3]=='1']
assert len(wits)==9;other={}
for j in range(66,71):
 G=names(j);other[response('G 04020 1',G[0])]=compile(get(f'work/witness-{j}.json'),G,G,4,U|{5})
out=[];qs=defaultdict(set)
for _,d,score,flag,trim in wits:
 assert int(score)==39
 for mode in ('signed','zero'):
  G=names(65);T=[t for t in G if t!=d];q=other.copy();q[response('G 04020 1',G[0])]=compile(json.loads(trim),G,T,4,U|{5},d,mode)
  p=['G 04020 1',[[list(a),v]for a,v in sorted(q.items())]]
  val,v=eval(p);wrong=tuple(t for t,z in v.items()if z<=0)
  assert val==((174,128,1,0)if mode=='signed' else(174,127,0,2))
  assert d in wrong; qs[mode].add(wrong);out.append([mode,d,*val,wrong,sha(json.dumps(v,sort_keys=True).encode())])
  if d==wits[0][1]:
   save('cert/04020.'+mode+'.physical.json',p);save('cert/04020.'+mode+'.traces.json',[[t,*trace(p,t)]for t in C])
print('04020 exact full vector replays',len(out),'signed deletions',len(qs['signed']),'witness zero pairs',sorted(qs['zero']))
save('cert/04020.witness-vectors.json',out)
for mode,score in [('strict',174),('signed',175)]:
 p=compile(get('inputs/04.'+mode+'.json'),C,C,5,U);meas,v=eval(p);assert meas[0]==score and meas[1]>=(129 if mode=='strict'else 128)
 save('cert/04.'+mode+'.physical.json',p);print('04',mode,meas)
for mode in ('zero2','signed1'):
 p=get('inputs/paid.'+mode+'.physical.json');base,v0=eval(p);assert base==((181,127,0,2)if mode=='zero2'else (181,128,1,0))
 tree={tuple(a):sub for a,sub in p[1]};n=0;out=[]
 for x,y,c in product('0123456789','0123456789',(4,5)):
  s=f'G 24{x}8{y}8301 {c}';gg=groups(s,C);remap={r:{response(p[0],t)for t in ts}for r,ts in gg.items()}
  assert len(remap)==len(tree)and all(len(g)==1 for g in remap.values())and set.union(*remap.values())==set(tree)
  policy=[s,[[list(r),tree[next(iter(g))]]for r,g in sorted(remap.items())]];m,v=eval(policy);assert v==v0;n+=1
  out.append([s,*m,sha(json.dumps(v,sort_keys=True).encode())])
 print('paid',mode,'physical optimum firsts replayed',n,'vector',base);save('cert/paid.'+mode+'.alias-replay.json',out)

# The complete optimal signed-G04020 defect set and its minimax lottery.
signed=get('cert/04020.witness-vectors.json')
nine=sorted({x[1]for x in signed if x[0]=='signed'})
assert len(nine)==9
for mode,d,*_ in signed:
 if mode!='signed':continue
 lines=[l.split(maxsplit=4)for l in P('work/deletion-d.tsv').read_text().splitlines() if l.startswith('65 '+d+' ')];assert len(lines)==1
 G=names(65);T=[t for t in G if t!=d];g=compile(json.loads(lines[0][4]),G,T,4,U|{5},d,mode)
 vals={t:trace(g,t,4,U|{5})[0]for t in G};assert all(a==(-1 if t==d else 1)for t,a in vals.items())
print('fixed G04020 optimum signed tickets: all/only nine possible wrong names; uniform worst win probability 8/9 and expected coins 7/9',nine)
# One hundred other G words have the SAME observation partition/price as G04020, not merely the same height.
ali=[l.split()for l in P('cert/cheap-alias.tsv').read_text().splitlines() if int(l.split()[5])==174]
assert len(ali)==101 and [(k,q)for _,k,q,_,_,_,b in ali if int(b)==175]==[('129','04')]
assert {q for _,k,q,_,qq,_,_ in ali if qq=='04020'and k=='129'}=={'04'+a+'2'+b for a in '0123456789' for b in '0123456789'}
for mode in ('signed','zero'):
 p=get('cert/04020.'+mode+'.physical.json');base,v0=eval(p);tree={tuple(a):sub for a,sub in p[1]};cnt=0
 for w,k,q,kk,qq,a,b in ali:
  if qq!='04020':continue
  s=cmd(int(k),q);remap={r:{response(p[0],t)for t in ts}for r,ts in groups(s,C).items()};assert len(remap)==len(tree)and all(len(g)==1 for g in remap.values())and set.union(*remap.values())==set(tree)
  assert eval([s,[[list(r),tree[next(iter(g))]]for r,g in sorted(remap.items())]])[1]==v0;cnt+=1
 print('verified width-five alias grafts',mode,cnt)

