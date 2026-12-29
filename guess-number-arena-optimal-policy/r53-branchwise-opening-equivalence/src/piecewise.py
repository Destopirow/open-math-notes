"""Prove missing width-8/9 ties by actual per-reply bijections of digits (not root bijections)."""
from pathlib import Path
import itertools,collections,json,sys
base=Path(sys.argv[1]);U=[u for u in range(1024) if u.bit_count()<10 and not(u>>u.bit_count())&1]
def sig(S,d):return tuple(sum(u.bit_count()==l and u>>d&1 for u in S) for l in range(10))
def trans(t,p):return sum(1<<p[j] for j in range(10) if t>>j&1)
def isomap(A,B):
 if len(A)!=len(B):return
 ca=collections.defaultdict(list);cb=collections.defaultdict(list)
 for i in range(10):ca[sig(A,i)].append(i);cb[sig(B,i)].append(i)
 if {k:len(v) for k,v in ca.items()}!={k:len(v) for k,v in cb.items()}:return
 order=sorted(ca,key=lambda k:len(ca[k]));p=[-1]*10
 def rec(k):
  if k==len(order):return tuple(p) if all(trans(u,p) in B for u in A) else None
  s=order[k]
  for v in itertools.permutations(cb[s]):
   for a,b in zip(ca[s],v):p[a]=b
   z=rec(k+1)
   if z is not None:return z
  return None
 return rec(0)
def parts(m):
 d=collections.defaultdict(set)
 for u in U:d[sum(k for j,k in enumerate(m) if u>>j&1)].add(u)
 return d
def test(p):
 a,b=map(parts,[p['left'],p['right']]);seen={};perrow=[]
 for r in a:
  opts=[]
  for s in b:
   tr=isomap(a[r],b[s])
   if tr is not None:opts.append((s,tr))
  perrow.append((r,opts))
 def match(j):
  if j==len(perrow):return True
  r,opts=perrow[j]
  for s,t in opts:
   if s not in seen:
    seen[s]=(r,t)
    if match(j+1):return True
    del seen[s]
  return False
 assert match(0),(p,[(r,[s for s,t in opts]) for r,opts in perrow])
 out=[{'reply':r,'other_reply':s,'image_of_0123456789':''.join(map(str,t))} for s,(r,t) in sorted(seen.items())]
 assert len(seen)==len(a)==len(b)
 # Check on every attainable support as a separate last step.
 for l in out:
  t=list(map(int,l['image_of_0123456789']));assert len(set(t))==10 and {trans(u,t) for u in a[l['reply']]}==b[l['other_reply']]
 return {'left':p['left'],'right':p['right'],'maps':out}
rec={str(z['width']):[test(p) for p in z['pairs']] for z in json.loads(base.read_text())}
print(json.dumps(rec,indent=2,sort_keys=True))
