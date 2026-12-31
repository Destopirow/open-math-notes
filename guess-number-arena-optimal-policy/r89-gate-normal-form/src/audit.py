"""Read independent literal simulator from pinned R88 until its strict-only terminal assumption.
No decision-tree builder or C++ kernel is imported. Every wager/observation is recomputed."""
from pathlib import Path
code=Path('prior88/src/audit_literal.py').read_text()
exec(compile(code.split('trees=json.loads')[0], 'pinned_literal', 'exec'))
for tr in json.loads(Path('generated/soft-tickets.json').read_text()):
 by={};doublets=[]
 def check(node,cell,bal=6,used=frozenset([6,7,8,9]),at=None):
  assert cell and bal>0
  if at is None and len({signal[t]for t in cell})==1 and not any(set(e)<=cell for e in edge):at=6-bal
  act=node[0]
  if len(node)==1:
   assert act.startswith('S ') and act[2:] in cell and at is not None and len(cell)<=2
   if len(cell)==2:doublets.append(sorted(cell))
   for t in cell:assert t not in by;by[t]=(at,bal if t==act[2:] else -1)
   return
  w=len(act.split()[1]);d=defaultdict(set)
  for t in cell:d[obs(act,t)].add(t)
  for r,sub in node[1]:check(sub,d.pop(tuple(r)),bal-1-int(w in used),used|{w},at)
  assert not d
 check(tr['tree'],set(g));assert len(doublets)==1 and sorted(by)==g
 rows=[(k,*by[k])for k in g];C=sum(wt[t]*c for t,c,v in rows);N=sum(v>0 for _,c,v in rows);S=sum(wt[t]*v for t,c,v in rows);HS=sum(wt[t]*v for t,c,v in rows if t in h)
 d=hashlib.sha256(json.dumps(rows,separators=(',',':')).encode()).hexdigest()
 assert (C,N,S,HS,d)==(tr['price'],tr['positives'],tr['score'],tr['Hscore'],tr['outcome_sha256'])
 print(tr['branch'],C,N,S,HS,*doublets[0],d)
