# Read cold replay certificates with a different cardinal DP and exact literal witness routing.
import sys,pathlib,itertools,collections,json
from functools import lru_cache
P=pathlib.Path(sys.argv[1])
def part(t,q,k):
 if k==137:return sum(x in t for x in q)
 if k==139:return tuple(sum(q[i:i+l] in t for i in range(len(q)-l+1)) for l in range(2,len(q)+1))
 if k==138:
  return max(len(a) for l in range(len(q)+1) for a in itertools.combinations(q,l) if issub(a,t))
 c=k-128
 return sum(a==b for a,b in zip(q[:c],t[:c])),sum(a==b for a,b in zip(q[c:],t[c:]))
def issub(a,t):
 i=iter(t)
 return all(x in i for x in a)
def lines(p):return (P/p).read_text().splitlines()
for j,(N,H,R) in enumerate([(51,1,7),(55,2,6),(54,1,7)]):
 ts=lines(f'G{j}.in')[0].split()[7:];assert len(ts)==N
 prof={int(s[2]):[0]+list(map(int,s[3:])) for l in lines(f'K{j}.out') if (s:=l.split())[1]=='profile'}
 canon={int(s[2]):int(s[3]) for l in lines(f'K{j}.out') if (s:=l.split())[1]=='cardinal'}
 def cap(n,h):
  if not n:return 0
  if n==1:return 3*(1+h)
  W=n+h;f=max(p[n] for p in prof.values())
  return max(0,4*(1+bool(h))-W,W+f+min(f,h))
 @lru_cache(None)
 def card(r,n,h):
  if r==0:return 0 if n==h==0 else -10**9
  return max(cap(x,y)+card(r-1,n-x,h-y) for x in range(n+1) for y in range(min(x,h)+1) if n-x>=h-y)
 assert all(card(r,N,H)==v for r,v in canon.items())
 assert (card(2,N,H),card(R,N,H))==[(65,101),(69,94),(73,112)][j]
 # Independent direct recomputation of paid survivor partition identities and caps.
 files=['cutG0.out','cutR0.out'] if j==0 else ['eliteG1.out','eliteR1.out'] if j==1 else []
 for filename in files:
  seen=set()
  for l in lines(filename):
   k,q,v,*mask=l.split();g=collections.defaultdict(list)
   for i,t in enumerate(ts):g[part(t,q,int(k))].append(i)
   m=tuple(sorted(sum(2**i for i in x) for x in g.values()))
   assert m==tuple(map(int,mask)) and m not in seen
   seen.add(m)
   assert sum(cap(len(x),sum(len(ts[i])==7 for i in x)) for x in g.values())==int(v)
  print(filename,len(seen),flush=True)
 print('cardinal',j,canon,flush=True)
