from pathlib import Path
from rules import *
from collections import Counter,defaultdict
p=Path(__file__).resolve().parents[1];best=json.load(open(p/'cert/best.json'));T=[]
# Recreate mixed cell from names (no lookup in calibration tables).
from setup import state,grp
C,_,_,_=state('B',[4,0]);T=grp(C,131,'48205')[(1,0)];A=set(grp(T,130,'4860')[(1,0)])
assert len(T)==33 and len(A)==4
def metric(k,q):
 gs=grp(T,k,q);G=[(len(s),len(A.intersection(s)))for s in gs.values()]
 return sum(min(h,m-h)for m,h in G),len(G),sum(m==1 for m,h in G),sum(m for m,h in G if 0<h<m)
rows={};tot=Counter()
for f in (p/'cert').glob('channel*.tsv'):
 for l in open(f):
  wi,k,e,count,classes,ar,sg,q,mix,q2=l.split();wi,k,e,count,ar,sg,mix=map(int,(wi,k,e,count,ar,sg,mix));assert len(q)==len(q2)==wi
  E,_,S,_=metric(k,q);E2,_,_,M=metric(k,q2);assert E==E2==e and S==sg and M==mix;rows[wi,k,e]=(count,ar,sg,mix);tot[wi,k]+=count
for (wi,k),v in tot.items():assert v==10**wi
for wi in range(1,4):
 cc=defaultdict(list)
 for q in map(''.join,itertools.product(D,repeat=wi)):
  for k in list(range(128+(wi!=1),128+wi))+[137,138,139]:
   e,a,s,m=metric(k,q);cc[k,e].append((a,s,m))
 for (k,e),a in cc.items():assert rows[wi,k,e]==(len(a),max(x for x,y,z in a),max(y for x,y,z in a),min(z for x,y,z in a))
print('Channel counts, all row witnesses, exhaustive literal widths 1–3 confirmed.',sum(tot.values()))
