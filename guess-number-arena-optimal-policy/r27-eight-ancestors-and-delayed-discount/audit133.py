"""Independent dynamic-programming observations, exact literal aliases, restricted-width obstruction, and nine stock-aware receipts."""
import json,os,itertools,re
from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records';RR=Path(os.environ.get('R26','guess-audit-relay6/r26'))
exec((RR/'independent-native-base.py').read_text().split('class Node:')[0].replace("P=Path(__file__).resolve().parent;R=P/'records'",""))
J=lambda f:json.loads(f.read_bytes());source=J(RR/'records/reserve-input.json');plan=J(R/'reserve-seven.json');native=next(q for q in J(RR/'records/seven-native.json') if q['n']==133 and q['signed'][0]==593);assert rec(sorted(native['C']),7,800,plan['plan'])==[595,133,0,0]
lookup={obs('G','026154',2,t):q for t,q in plan['plan'][2]};bounds=[];freshrows={}
for z in source:
 j=z['j'];C=z['C'];W=sum(map(weight,C));y=tuple(z['y']);assert all(obs('G','026154',2,t)==y for t in C);sc=rec(sorted(C),6,z['M'],lookup.get(y));l=sc[0];ls=(R/f'first-{j}.txt').read_text().splitlines();assert ls[-1].split()==['END',str(len(C)),str(W)];f=[x.split()for x in ls if x.startswith('F ')];assert len(f)==20
 assert {int(x[1])for x in f}=={1,2,3,4,7} and all(int(q[3])==10**int(q[1])*(max(1,int(q[1])-1) if q[2]=='G'else 1)for q in f)
 # For any non-singleton with weights one and two, guessing at b=5 cannot exceed 4W. Stopping at b=6 cannot exceed 4W either. Paid first earns at most 4W.
 simple=4*W+max(int(q[4])for q in f);u=simple;paid=4*W
 if j in (3001,3002,3005):
  lines=(R/f'catalogue-{j}.txt').read_text().splitlines();assert lines[-1].split()==['DONE',str(len(C)),str(W)];rounds=[x for x in lines if x.startswith('DEPTH ')];assert len(rounds)==3
  u=int(rounds[-1].split(' upper ')[1].split()[0]);freshrows[j]=rounds
  if j==3005:
   # Every question has at most 30 reply labels. Thus among 32>=31 targets at least 3 remain in nonsingleton groups after a paid opener, losing at least 3 units from 4W.
   redcap=max(len({tuple(sum(((a>>i)&((1<<v)-1))==(1<<v)-1 for i in range(k-v))for v in range(1,k))for a in range(1<<max(0,k-1))})for k in range(1,10));assert redcap==30 and max((c+1)*(k-c+1)for k in range(2,10)for c in range(1,k))==30
   paid-=len(C)-30+1
   assert [s for s in lines if s.startswith('LIVE ')]==['LIVE 4 140 G 0898 2']
  u=max(paid,u)
 assert u==l,(j,l,u)
 bounds.append(dict(j=j,n=len(C),mass=W,lower=l,upper=u,paid=paid,firstIsolation=simple))
z=source[4];assert z['j']==3005;C=z['C'];master=tuple(obs('G','0898',2,t)for t in C);target=tuple(master.index(x)for x in master)
def part(o,q,c):seq=tuple(obs(o,q,c,t)for t in C);return tuple(seq.index(x)for x in seq)
def grammar(k):
 for d in itertools.product('0123456789',repeat=k):
  q=''.join(d)
  for o in 'YLR':yield o,q,0
  for c in (range(1,k)if k>1 else [0]):yield 'G',q,c
aliases=[v for v in grammar(4)if part(*v)==target];rows=[]
for y,n,W,o,q,c in plan['separators']:
 H=[t for t,m in zip(C,master)if m==tuple(y)];assert len(H)==n and sum(map(weight,H))==W
 best=[]
 for k in (1,2,3):
  rank=max(len({obs(*a,t)for t in H})for a in grammar(k));best.append(rank);assert rank<n
 assert len({obs(o,q,c,t)for t in H})==n;rows.append([y,n,W,best,q])
out=dict(actual=bounds,realValue=sum(x['upper']for x in bounds),taxedUpper=529,discountGap=66,hardPartitionAliases=aliases,mandatorySeven=rows,frontiers=freshrows)
assert out['realValue']==595 and out['realValue']-out['taxedUpper']==out['discountGap'];(R/'price133.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('EXACT',out['realValue'],len(aliases),aliases[:12],rows)
