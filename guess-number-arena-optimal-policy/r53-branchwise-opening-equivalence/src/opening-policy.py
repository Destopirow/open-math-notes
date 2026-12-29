"""A completely feasible two-read (optionally early guess) strategy for each of the eight pairs.
All scores are unnormalised signed totals at the genuine ten-credit root."""
import math,collections,itertools,json,sys
from pathlib import Path
src=Path(sys.argv[1]); rows=[]
# One atom per support and first digit (or -1 for empty). Preserve multiplicity of target names.
for k in range(10):
 for a in itertools.combinations([i for i in range(10) if i!=k],k):
  for h in (a or [-1]):
   mult=math.factorial(max(0,k-1));w=math.factorial(9-k);rows.append((a,h,mult*w,w))
def split(m):
 ret=collections.defaultdict(list)
 for a,h,mw,w in rows:ret[sum(m[i] for i in a)].append((a,h,mw,w))
 return ret
def hold(R,b):return max(0,(b+1)*max(w for a,h,mw,w in R)-sum(mw for a,h,mw,w in R)) if R else 0
def score(R,k):
 if k=='hold':return hold(R,9)
 op=k[0];d=int(k[1]);T=[[],[]]
 for a,h,mw,w in R:T[(d in a) if op=='Y' else h==d].append((a,h,mw,w))
 return sum(hold(c,8) for c in T)
def run(pair):
 ms=[pair['left'],pair['right']]; A,B=map(split,ms);source=0;trans=0;ind=0; naive=0;out=[]
 choices=['hold']+[m+str(i) for m in ['Y','G'] for i in range(10)]
 plan={r:max(choices,key=lambda k:score(C,k)) for r,C in A.items()}
 for z in pair['maps']:
  r,s=z['reply'],z['other_reply'];p=z['image_of_0123456789']
  k=plan[r];q=k if k=='hold' else k[0]+p[int(k[1])]
  i=score(A[r],k);j=score(B[s],q);v=max(score(B[s],other) for other in choices)
  assert i==j==v;source+=i;trans+=j;ind+=v; naive+=score(B[s],plan.get(s,'hold'))
  out.append({'r':r,'s':s,'original':k,'translated':q,'signed_contribution':i})
 assert source>0 and source==trans==ind
 return {'source_vector':ms[0],'other_vector':ms[1],'source_total':source,'transferred_total':trans,'destination_independently_optimized':ind,'same_numeric_reply_and_untouched_second_read':naive,'menu':out}
P=json.loads(src.read_text());out={k:[run(p) for p in v] for k,v in P.items() if v}
print(json.dumps(out,sort_keys=True,indent=2))
