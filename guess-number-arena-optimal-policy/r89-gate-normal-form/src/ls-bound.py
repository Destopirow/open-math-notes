"""Prior-free cardinality obstruction to an early paid YELLOW/LCS formula.
Only the literal board and the diagnosed labels matter. For a generic LCS reply,
|L(q,u)-L(q,v)| <= max(|u|,|v|)-L(u,v), by restricting either optimal subsequence to a common subsequence.
In a clique with k distinct signals and pairwise distance <=k-2, some two labels collide.
"""
import itertools,math
from pathlib import Path
from collections import defaultdict,Counter
code=Path('prior88/src/audit_literal.py').read_text()
exec(compile(code.split('trees=json.loads')[0], 'pinned_literal', 'exec'))
rawgroup=defaultdict(list)
for name in g:rawgroup[obs('G 4860 2',name)].append(name)
tab=Path('cert/site.txt').read_text().splitlines()
assert len(tab)==9
for j,(_,names) in enumerate(sorted(rawgroup.items())):
 row=tab[j].split();assert int(row[0])==j and names==row[1:]
for act,rs,T in [(None,None,12),('G 48645 2',(0,2),8),('G 48685 2',(0,2),8),('G 48685 3',(1,1),4)]:
 x=g if act is None else [t for t in g if obs(act,t)==rs]; sortkey=lambda t:(signal[t],t)
 if act is None:
  W=sorted(Counter({s:sum(wt[t] for t in x if signal[t]==s)for s in set(map(signal.get,x))}).values());assert len(W)>10 and sum(W[:-9])>T;print('entire Y/L arity<=10 min dirty',sum(W[:-9]),W);continue
 d=defaultdict(list)
 for t in x:d[''.join(sorted(t))].append(t)
 yy=sum(sum(wt[t] for t in s)for s in d.values()if len(set(map(signal.get,s)))>=2)
 assert yy>T;print('Y',act,len(x),'dirty>=',yy)
 dist={(a,b):max(len(a),len(b))-obs('L '+a,b)[0]for a in x for b in x};available=sorted(x)
 def find(k,poss,clique=()):
  if not k:return clique
  for i,a in enumerate(poss):
   tail=[b for b in poss[i+1:]if signal[a]!=signal[b] and dist[a,b]<=K-2]
   if len(tail)>=k-1:
    z=find(k-1,tail,clique+(a,))
    if z:return z
 total=0
 for K in [3,4,5,6]:
  while total<=T:
   z=find(K,available)
   if not z:break
   assert len(z)==len(set(signal[t]for t in z))==K and max(dist[a,b]for a in z for b in z)<=K-2
   total+=sum(sorted(wt[t] for t in z)[:2]);available=[t for t in available if t not in z];print('L clique',K,*z)
  if total>T:break
 assert total>T;print('L',act,'dirty>=',total)
