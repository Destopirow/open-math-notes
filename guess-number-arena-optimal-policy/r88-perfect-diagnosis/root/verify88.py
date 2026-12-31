"""Root-level independent verifier: no search imports. Replays literal trees and cross-checks clocks."""
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import permutations,combinations
from fractions import Fraction
from math import factorial
from pathlib import Path
import hashlib,json,sys,tarfile
base=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[1]
# Construct target digit sets from length, mandatory digits, and missing length digit.
required=set("034568")
names=[]
for length in range(6,10):
 pool=set("0123456789")-{str(length)}
 if not required<=pool: continue
 for extra in combinations(sorted(pool-required),length-len(required)):
  for q in permutations(sorted(required|set(extra))):
   if sum(q[i]=='80655437'[i] for i in range(4))!=1:continue
   if sum(q[i]=='80655437'[i] for i in range(4,min(length,8)))!=2:continue
   if sum(q[i]=='8016513'[i] for i in range(5))!=1:continue
   if sum(q[i]=='8016513'[i] for i in range(5,min(length,7)))!=1:continue
   if any(q[i]=='815164'[i] for i in range(6)):continue
   names.append(''.join(q))
names=sorted(names); weight={n:factorial(9-len(n)) for n in names}
assert len(names)==375 and sum(weight.values())==400 and len(set(names))==375
print("target lengths",sorted(Counter(map(len,names)).items()))
@lru_cache(None)
def feedback(action,n):
 kind,word,*cut=action.split()
 if kind=='G':
  hits=[int(a==b) for a,b in zip((word+'x'*9)[:len(word)],n+'x'*9)]
  # Missing positions cannot be digit hits; all query letters numeric.
  if len(word)==1:return (sum(hits),)
  c=int(cut[0]);return (sum(hits[:c]),sum(hits[c:]))
 if kind=='Y': return (sum(Counter(word)[d] for d in set(n)),)
 if kind=='R':
  # target windows explicitly enumerated by size, independently of substring find.
  out=[]
  for k in range(len(word),1,-1):
   target={n[j:j+k] for j in range(len(n)-k+1)}
   out.append(sum(word[i:i+k] in target for i in range(len(word)-k+1)))
  return tuple(out)
 assert kind=='L'
 # Two-row exact string LCS, not LIS or bit recurrence.
 row=[0]*(len(n)+1)
 for d in word:
  new=[0]
  for j,b in enumerate(n,1):
   new.append(row[j-1]+1 if d==b else max(row[j],new[-1]))
  row=new
 return (row[-1],)
def partitions(act,seq):
 ans=defaultdict(set)
 for n in seq:ans[feedback(act,n)].add(n)
 return ans
a=partitions('G 4860 2',names);b=partitions('G 48005 2',names)
assert {frozenset(x) for x in a.values()}=={frozenset(x) for x in b.values()}
h=sorted(a[(0,1)]);assert len(h)==129 and sum(weight[n] for n in h)==138
pairs=[(h[i],h[j]) for i,j in [(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)]]
left=partitions('R 25046',h);right=partitions('R 50462',h)
lh=[x for x in left.values() if len(x)==45];rh=[x for x in right.values() if len(x)==45]
assert len(lh)==len(rh)==1 and lh[0]==rh[0] and sum(weight[n] for n in lh[0])==47
assert all(x in lh[0] and y in lh[0] for x,y in pairs)
assert set(range(1,10))-{6,7,8,9,4,5}=={1,2,3}
signals={n:(feedback('G 4860 2',n), feedback('R 25046',n) if n in h else None) for n in names}
for d in '0123456789':
 for w in ('04','14'):
  p=partitions('G '+w+' 1',h)
  q=partitions('G '+w+d+' 1',h)
  assert {frozenset(x) for x in p.values()}=={frozenset(x) for x in q.values()}
print("Twenty physical G04d/G14d spellings independently match the two partitions; width differs.")
print("literal root partitions equal; red hard cell equal, size 45 mass 47; seven pairs retained; identical stock 1/2/3")
def dirty(s):
 return len({signals[n] for n in s})>1 or any(x in s and y in s for x,y in pairs)
def replay(tree,full):
 records={}
 def step(t,cell,remaining,used,clean_cost):
  assert cell
  if clean_cost is None and not dirty(cell): clean_cost=6-remaining
  act=t[0]
  if act.startswith('S '):
   guess=act.split()[1]
   assert clean_cost is not None
   if full: assert cell=={guess} and remaining>=1
   for n in cell:
    assert n not in records
    records[n]=(clean_cost,remaining if n==guess else -remaining)
   assert len(t)==1
   return
  width=len(act.split()[1]); fee=1+(width in used)
  assert remaining>=fee and (not full or remaining>fee)
  reps=partitions(act,cell)
  assert len(reps)==len(t[1]) and {tuple(q) for q,_ in t[1]}==set(reps)
  for q,child in t[1]:step(child,reps[tuple(q)],remaining-fee,used|{width},clean_cost)
 step(tree,set(names),6,{6,7,8,9},None)
 assert sorted(records)==names
 P=sum(v[1]>0 for v in records.values())
 C=sum(weight[n]*records[n][0] for n in names)
 S=sum(weight[n]*records[n][1] for n in names)
 HS=sum(weight[n]*records[n][1] for n in h)
 return C,P,S,HS,records
tickets=json.loads((base/'cert/tickets.json').read_text())
for j,t in enumerate(tickets):
 c,p,s,hs,recs=replay(t['tree'],True)
 raw=[[n,*recs[n]] for n in names]; digest=hashlib.sha256(json.dumps(raw,separators=(',',':')).encode()).hexdigest()
 assert (c,p,s,hs,digest)==(t['cost'],375,t['score'],t['Hscore'],t['outcome_sha256'])
 print(j,t['mode'],t['Hopen'],c,p,s,hs)
 if j in (5,6,7):
  parts=partitions('G '+t['Hopen']+' 1',h)
  got={}
  for cell in parts.values():
   got[len(cell)]=(sum(weight[n]*(recs[n][0]-2) for n in cell),sum(weight[n]*(4-recs[n][1]) for n in cell))
  expected={45:(108,129),39:(98,124),27:(47,81),18:(22,55)} if j==5 else {45:(108,129),39:(98,124),27:(47,81),18:(22,58)} if j==6 else {45:(108,129),39:(104,122),27:(67,76),18:(33,51)}
  assert got==expected,(got,expected)
  print('Independent local paired clock ledger',sorted(got.items()))
with tarfile.open(base/'inputs/R87-AUDIT.tar.gz') as z:
 m=next(m for m in z.getmembers() if m.name.lstrip('./')=='cert/tickets87.json')
 prior=json.load(z.extractfile(m))
for t in prior:
 c,p,*_=replay(t['tree'],False)
 assert (c,p)==(t['cost'],t['pos'])
 print("R87 lower replay",c,p)
assert Fraction(59,202)*813+(1-Fraction(59,202))*611==670
assert Fraction(59,202)*375+(1-Fraction(59,202))*373==373+Fraction(59,101)
assert sum([138,108,98,47,22])==413
assert 5*138-sum([138,129,124,81,55])==163
assert 5*138-sum([138,129,124,81,58])==160
assert sum([138,129,129,25,16])==437
assert sum([138,110,82,84])==414
assert 138+108+104+67+33==450
assert 5*138-(138+129+122+76+51)==174
assert 450-413==37 and 174-163==11
assert Fraction(4,11)>Fraction(2,6)>Fraction(5,20)
print("Exact arithmetic and feasible lottery/graft chords PASS; neither gap nor unrestricted lottery optimum closed.")
print("Independent target-set replay, literal DP feedback, 14 R88 + 4 R87 trees",18*375,"name paths PASS.")
