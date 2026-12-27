"""Independent direct positional counts of the entire feasible green inventory on the 129-name host, weighted with literal alias multiplicity."""
from pathlib import Path
import itertools,json,collections,math
P=Path(__file__).resolve().parent;R=P/'records';audit={}
for n in (129,133,243,276):
 f=R/f'green-{n}.txt';counts=collections.defaultdict(collections.Counter);batches={};cols=[]
 for l in f.read_text().splitlines():
  s=l.split();a=s[0]
  if a=='COLUMN':cols.append(int(s[2]))
  if a=='BATCH':k,c,num,proj=map(int,s[1:]);batches[k,c]=(num,proj)
  if a=='PROFILE':k,c,r,i,ct=map(int,s[1:]);counts[k,c][r,i]+=ct
 C=(P/f'seven-{n}.txt').read_text().splitlines()[1].split();M=int((P/f'seven-{n}.txt').read_text().split()[1]);A=[k for k in range(1,10)if not M>>k&1]
 assert len(C)==n and set(batches)=={(k,c)for k in A for c in range(0 if k==1 else 1,k)}
 for (k,c),(h,p) in batches.items():assert h==sum(counts[k,c].values())==10**k and p==math.prod(cols[:k])
 if n==129:
  reps=[];weights=[math.factorial(9-len(t)) for t in C]
  for j in range(max(A)):
   opts=collections.defaultdict(list)
   for d in '0123456789':
    hit=tuple(t[j:j+1]==d for t in C);opts[None if all(hit) or not any(hit) else hit].append(d)
   reps.append([(ds[0],len(ds))for ds in opts.values()])
  for k in A:
   check=collections.defaultdict(collections.Counter)
   for terms in itertools.product(*reps[:k]):
    q=''.join(d for d,_ in terms);mult=math.prod(z for _,z in terms);matches=[[(i<len(t) and t[i]==d) for i,d in enumerate(q)]for t in C]
    for c in range(0 if k==1 else 1,k):
     hist=collections.defaultdict(list)
     for u,z in enumerate(matches):hist[sum(z[:c]),sum(z[c:])].append(weights[u])
     check[c][len(hist),sum(v[0] for v in hist.values()if len(v)==1)]+=mult
   for c,h in check.items():assert h==counts[k,c]
 audit[n]=dict(widths=A,raw=sum(x[0]for x in batches.values()),projections=sum(x[1]for x in batches.values()),rank=max(r for h in counts.values()for r,i in h),iso=max(i for h in counts.values()for r,i in h))
(R/'green-inventory.json').write_text(json.dumps(audit,separators=(',',':'))+'\n');print('GREEN',audit)
