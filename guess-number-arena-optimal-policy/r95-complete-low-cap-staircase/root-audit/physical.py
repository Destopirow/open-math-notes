import json,gzip,itertools,collections,math
from pathlib import Path as P
from fractions import Fraction as F
from functools import lru_cache
import sys
base=P(sys.argv[1])
replay=P(sys.argv[2])
J=lambda p:json.loads(p.read_text())
d=J(base/'cert/dag.json')
# independent board reconstruction: use all six mandatory digits + choose others, then permute.
board=[]
for n in range(6,10):
 a=set('0123456789')-{str(n)}
 mandatory=set('034568')
 if not mandatory<=a:continue
 for extras in itertools.combinations(sorted(a-mandatory),n-6):
  for s in itertools.permutations(sorted(mandatory|set(extras))):
   if all((sum(x==y for x,y in zip(s[:k],q[:k])),sum(x==y for x,y in zip(s[k:],q[k:])))==r for q,k,r in [('80655437',4,(1,2)),('8016513',5,(1,1)),('815164',3,(0,0))]):board.append(''.join(s))
board.sort(); assert len(board)==375
@lru_cache(None)
def obs(command,t):
 op,q,*cut=command.split(' ')
 if op=='G':
  if not cut:return (int(q==t[:1]),)
  b=int(cut[0]);return tuple(sum(a==c for a,c in zip(q[l:r],t[l:r])) for l,r in ((0,b),(b,len(q))))
 if op=='Y':return (sum(c in t for c in q),)
 if op=='R':return tuple(sum(q[i:i+k] in t for i in range(len(q)-k+1)) for k in reversed(range(2,len(q)+1)))
 assert op=='L'
 v=[0]*(len(t)+1)
 for c in q:
  u=[0]
  for j,b in enumerate(t,1):u.append(max(v[j],u[-1],v[j-1]+int(c==b)))
  v=u
 return (v[-1],)
h=[t for t in board if obs('G 4860 2',t)==(0,1)]
edges=[(h[i],h[j])for i,j in [(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)]]
signal=lambda t:(obs('G 4860 2',t),obs('R 25046',t) if t in h else None)
weight={t:math.factorial(9-len(t)) for t in board};assert sum(weight.values())==400
traces=collections.defaultdict(dict)
with gzip.open(base/'cert/trajectories.jsonl.gz','rt') as f:
 for row in f:
  ticket,name,steps=json.loads(row);assert name not in traces[ticket];traces[ticket][name]=steps
hard=J(replay/'p86/cert/frontier.json')['hard'];assert len(hard)==45
out={}
for tid,paths in traces.items():
 assert set(paths)==set(board)
 groups=collections.defaultdict(list)
 wins=set()
 for t,steps in paths.items():
  pid=d['roots'][tid][1];balance=6;used=set(range(6,10));prefix=()
  for st in steps:
   node=d['nodes'][pid]; assert st[0]==node[0]
   groups[prefix].append((t,st))
   if len(st)==2:
    assert len(node)==1 and st[1]==balance>0 and st[0].startswith('S ')
    if st[0][2:]==t:wins.add(t)
   else:
    action,answer,prior=st;assert prior==balance and tuple(answer)==obs(action,t)
    width=len(action.split()[1]);balance-=1+(width in used);used.add(width);assert balance>0
    pid=dict((tuple(a),b) for a,b in node[1])[tuple(answer)]
    prefix+=((action,tuple(answer)),)
 C=0
 for pre,rows in groups.items():
  members={t for t,st in rows};st=rows[0][1]
  dirty=len({signal(t) for t in members})>1 or any(a in members and b in members for a,b in edges)
  if len(st)==2:assert not dirty and st[0][2:] in members
  elif dirty:
   width=len(st[0].split()[1]);fee=1+(width in set(range(6,10))|{len(a.split()[1]) for a,b in pre});C+=fee*sum(weight[t] for t in members)
 assert C==d['roots'][tid][0]
 c,m=map(int,tid[1:].split('_')[:2]);assert c==C and wins==set(board)-{t for i,t in enumerate(hard) if not (m>>i&1)}
 out[tid]=(C,wins)
 print('.',end='',flush=True) if len(out)%10==0 else None
print()
for f in sorted((base/'inputs').glob('primal-*.json')):
 p={t:F(0) for t in board};total=F(0);cap=0
 for tid,(mass,q,m,c,_) in zip(J(base/'cert/ticket-map.json')[f.stem], J(f)['tickets'], strict=True):
  mass=F(mass);assert mass>0;total+=mass;cc,win=out[tid];assert cc==c;cap=max(cap,c)
  for t in win:p[t]+=mass
 assert total==1
 print(f.name,'cap',cap,'floor',min(p.values()),'tight',sum(x==min(p.values())for x in p.values()),'outside',min(p[t]for t in board if t not in hard),'all-hard-equal',len({p[t]for t in hard})==1)
 assert min(p.values())==F(J(f)['floor']); print('hard average',sum(p[t]for t in hard)/45)
print('independent traces',len(traces)*len(board),'distinct tickets',len(traces),'all validated')
