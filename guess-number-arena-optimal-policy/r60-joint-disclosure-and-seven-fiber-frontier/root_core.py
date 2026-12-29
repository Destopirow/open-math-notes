import itertools as I,random,collections as C, pathlib,json
p=pathlib.Path(__file__).resolve().parent
if (p/'frozen').is_dir():p=p/'frozen'
r=random.Random(600)
def prof(sizes,m):
 a=len(sizes); c=sorted(sizes,reverse=True)
 return max([0]+[s for s in range(1,min(m,a)+1) if m<=s+sum(c[:a-s])])
for n in range(1,11):
 for _ in range(60):
  tb=[r.randrange(1,6)for i in range(n)]
  for m in range(1,n+1):
   h=max(sum(v==1 for v in C.Counter(tb[i] for i in z).values()) for z in I.combinations(range(n),m))
   assert h==prof(list(C.Counter(tb).values()),m)
# Cores' non-singleton deficits refer to members of their intersection with current posterior;
# test two-core bound exhaustively for many physical-label maps and arbitrary overlapping cores.
for _ in range(10000):
 n=r.randrange(2,30);tag=[r.randrange(1,8) for i in range(n)]
 Z={i for i in range(n) if r.randrange(2)}; A={i for i in range(n) if r.randrange(2)};B={i for i in range(n) if r.randrange(2)}
 def excess(S):
  if not S:return 0
  sizes=list(C.Counter(tag[i]for i in S).values());return len(S)-sum(v==1 for v in sizes)
 def d(core):
  if core and Z&core:return len(Z&core)-prof(list(C.Counter(tag[i]for i in core).values()),len(Z&core))
  return 0
 x,y=d(A),d(B);assert excess(Z)>=max(x,y,x+y-len(Z&A&B))
print('brute arbitrary subset profile and 10000 overlapping-core checks PASS',flush=True)
# Independently literal DP for LCS, and all cheap native profiles on the 77-name posterior.
def lcs(q,t):
 row=[0]*(len(t)+1)
 for a in q:
  prev=row.copy()
  for j,b in enumerate(t,1):row[j]=max(prev[j],row[j-1],prev[j-1]+(a==b))
 return row[-1]
T=next((p/'work').glob('n77-*.job')).read_text().split()[7:];assert len(T)==77
H=[[0]*78 for _ in range(5)];rows=[]
for w in range(1,5):
 seen=set()
 for q in map(''.join,I.product('0123456789',repeat=w)):
  hits=[[i<len(t) and t[i]==a for i,a in enumerate(q)] for t in T]
  vals=[[ (sum(x[:c]),sum(x[c:])) for x in hits] for c in (range(1,w) if w>1 else [0])]
  if ''.join(sorted(q))==q:vals.append([sum(a in t for a in q)for t in T])
  vals.append([lcs(q,t)for t in T])
  vals.append([tuple(sum(q[i:i+j] in t for i in range(w-j+1))for j in range(2,w+1))for t in T])
  for labels in vals:
   sizes=tuple(sorted(C.Counter(labels).values(),reverse=True))
   if sizes in seen:continue
   seen.add(sizes)
   if len(sizes)<=1:continue
   pref=[0]
   for x in sizes:pref.append(pref[-1]+x)
   for m in range(1,78):
    for s in range(min(m,len(sizes)),H[w][m],-1):
     if m<=s+pref[len(sizes)-s]:H[w][m]=s;break
 print('77 names, width',w,'distinct histograms',len(seen),'profile',H[w][1:],flush=True)
 f=next((p/'work').glob('n77-*.job.wide'))
 if f.exists():
  rr=[list(map(int,l.split()[2:]))for l in f.read_text().splitlines() if l.startswith('H ')]
  assert rr[w-1]==H[w][1:]
print('77 high-index literal profile independent PASS',flush=True)
