from itertools import permutations,combinations
from pathlib import Path
from math import factorial
from collections import defaultdict,Counter
import os,json
D=Path(__file__).resolve().parent
R26=Path(os.environ.get('R26','guess-audit-root6/r26'));R27=Path(os.environ.get('R27','guess-audit-root7/r27'));R25=Path(os.environ.get('R25','guess-audit-root5/r25'))
def load(p):return json.loads(p.read_bytes())
def obs(md,q,c,t):
 if md=='Y':return (sum(ch in set(t) for ch in q),)
 if md=='G':
  v=[int(i<len(t) and t[i]==x) for i,x in enumerate(q)];return (sum(v),) if len(q)==1 else (sum(v[:c]),sum(v[c:]))
 if md=='L':
  a=[[0]*(len(t)+1) for _ in range(len(q)+1)]
  for i,u in enumerate(q,1):
   for j,v in enumerate(t,1): a[i][j]=max(a[i-1][j],a[i][j-1],a[i-1][j-1]+int(u==v))
  return (a[-1][-1],)
 assert md=='R'
 return tuple(sum(q[i:i+k] in t for i in range(0,len(q)-k+1)) for k in range(len(q),1,-1))
def w(t):return factorial(9-len(t))
def add(A,B):return [a+b for a,b in zip(A,B)]
def evalplan(S,b,mask,plan):
 assert S and b>=0
 if plan is None:
  peak=max(map(w,S));mass=sum(map(w,S))
  if peak*(b+1)>mass:
   return [peak*(b+1)-mass,1,len(S)-1,0]
  for t in S:
   seen=mask;coins=b
   def ask(md,q):
    nonlocal seen,coins
    coins=max(0,coins-1-int(bool(seen&(1<<len(q)))));seen|=1<<len(q);return obs(md,q,0,t)
   digits=[d for d in '0123456789' if ask('Y',d)==(1,)]
   # Build directed total order directly rather than infer a score from a dictionary.
   order={d:set() for d in digits}
   for u,v in combinations(digits,2):
    if ask('L',u+v)==(2,):order[v].add(u)
    else:order[u].add(v)
   result=''.join(sorted(digits,key=lambda s:len(order[s])))
   assert result==t and coins==0
  return [0,0,0,len(S)]
 k,q,children=plan; md={137:'Y',138:'L',139:'R'}.get(k,'G');c=0 if k>=137 else k-128
 assert 1<=len(q)<=9 and q.isdigit() and (md!='G' or ((len(q)==1 and c==0) or 0<c<len(q)))
 fee=1+int(bool(mask&(1<<len(q))));assert fee<=b
 # Check each child is keyed by unique actual response, no clairvoyance.
 groups=defaultdict(list)
 for t in S:groups[obs(md,q,c,t)].append(t)
 sub={}
 for t,x in children:
  y=obs(md,q,c,t);assert t in S and y not in sub;sub[y]=x
 ans=[0]*4
 for y,G in groups.items():ans=add(ans,evalplan(G,b-fee,mask|(1<<len(q)),sub.get(y)))
 return ans


parents=load(R26/'records/next-eight.json');inc=load(R27/'records/eight-incumbent.json')['children'];last=load(R27/'records/joint.json');old={(x['n'],z['y']):z['v'] for x in last['parents'] for z in x['children']};cert=load(D/'records/new-seven.json');joint=load(D/'records/joint.json')
assert len(inc)==len(old)==46 and last['globalBracket']==[15464871,21318993]
act={};ends={};got=defaultdict(set)
for i,x in enumerate(inc):
 prefix=();b=10;m=0
 for o,q,c,y in x['history']:
  assert prefix not in ends and act.setdefault(prefix,(o,q,c))==(o,q,c)
  b-=1+bool(m&(1<<len(q)));m|=1<<len(q);prefix=prefix+(tuple(y),)
 assert (b,m)==(7,x['M']) and prefix not in act and prefix not in ends
 ends[prefix]=i
worlds=mass=0
for ell in range(10):
 for seq in permutations([str(i) for i in range(10) if i!=ell],ell):
  t=''.join(seq);worlds+=1;mass+=w(t);prefix=()
  while prefix in act:prefix=prefix+(obs(*act[prefix],t),)
  if prefix in ends:got[ends[prefix]].add(t)
assert(worlds,mass,len(got))==(986410,3628800,46)
allnames=set();prior_by=Counter();new_by=Counter();idx={}
for i,x in enumerate(inc):
 y=got[i];assert len(y)==x['n'] and not allnames&y
 assert y==set(next(z for z in parents if z['n']==x['parent'])['cells'][x['y']]);allnames|=y;prior_by[x['parent']]+=old[x['parent'],x['y']];idx[x['parent'],x['y']]=i
new_by.update(prior_by);signed=[0]*4;used=set();before=0
for z in cert:
 i=idx[z['parent'],z['y']];p=inc[i];C=got[i];assert set(z['C'])==C and z['transcript']==p['history'] and z['prior']==old[z['parent'],z['y']] and z['M']==p['M'] and not used&C;used|=C
 sc=evalplan(sorted(C),7,z['M'],z['plan']);assert sc==z['signed'];signed=add(signed,sc);new_by[z['parent']]+=sc[0]-z['prior'];before+=z['prior']
assert len(cert)==13 and len(used)==1776 and signed==[6827,1774,0,2] and before==6790
assert [prior_by[n] for n in (1507,817,865,7329)]==[5579,3669,3628,21342]
assert [new_by[n] for n in (1507,817,865,7329)]==[5593,3684,3634,21344]
gain=sum(new_by.values())-sum(prior_by.values());assert gain==37 and joint['globalBracket']==[last['globalBracket'][0]+gain,last['globalBracket'][1]]
# Fixed local lower and all competing plans from literal observations, plus independent same partition test.
C=(R25/'six-39.txt').read_text().split()[5:];p=load(R27/'records/named39.json');assert evalplan(C,6,960,p['plan'])==[136,39,0,0]
T=(R26/'seven-133.txt').read_text().split()[5:];p=load(R27/'records/reserve-seven.json');assert evalplan(T,7,800,p['plan'])[0]==595
prices=load(D/'records/price133.json');forbidden=[]
for row in prices['roots']:
 sc=evalplan(T,7,800,row['plan']);assert sc==row['signed'] and sc[0]==row['lower'];forbidden.append((row['q'],sc[0]))
def parts(q):
 g=defaultdict(set)
 for t in T:g[obs('G',q,2,t)].add(t)
 return set(map(frozenset,g.values()))
alias=[q for d in '0123456789' if parts(q:='026154'+d)==parts('026154')];assert alias==prices['swap']['aliases']
assert 800|(1<<7)==928 and 800|(1<<6)==864
print('INDEPENDENT ROOT R28 literal',worlds,mass,len(act),len(got),len(cert),len(used),before,signed,gain,dict(prior_by),dict(new_by),forbidden,alias)
