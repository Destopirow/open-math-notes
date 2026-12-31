from pathlib import Path as P
from itertools import combinations
from fractions import Fraction as F
import json
import sys
a=P(sys.argv[1])
read=lambda f:[z.split()for z in (a/f).read_text().splitlines()]
cells={};roots={}
for t in read('work/joint.tsv'):
 if t[0]=='root':roots[t[1]]=tuple(map(int,t[2:]))
 else:cells[int(t[1])]=(int(t[2]),int(t[3]),tuple(tuple(map(int,x.split(':'))) for x in t[4:]))
assert len(roots)==396 and len(cells)==853
for q,ids in roots.items():
 count=[0]*45
 for i in ids:
  m,_,_=cells[i]
  for j in range(45):count[j]+=(m>>j)&1
 assert count==[1]*45
special={}
for x in read('p91/cert/capsupport.tsv'):
 if x[0]=='allowed':special.setdefault(int(x[1]),[]).append(int(x[2]))
for m,f in [(5592009670688,'071'),(8375186288643,'357')]:special[m]=[int(z[0])for z in read('p91/cert/cap'+f+'.tsv')]
tails={4095:0,5592009670688:9,8375186288643:9,29592358285895:12,26808992858528:12}
assert set(special)==set(tails)
wlist=[]
tight={'129:02','138:071','138:357','138:781'}
out={}
for label,path in [('old','p91/inputs/cap610-weights.txt'),('new','inputs/dual-new.txt'),('plateau','inputs/dual-608.txt'),('before','inputs/dual-606.txt')]:
 w=list(map(int,(a/path).read_text().split()));assert len(w)==45 and min(w)>=0;wlist.append(w)
 def top(m,n):return sum(sorted([x for i,x in enumerate(w)if (m>>i)&1],reverse=True)[:n])
 big={int(t[0]):int(t[4])for t in read('cert/'+label+'-big.tsv')}
 clean={t[0]:int(t[3])for t in read('cert/'+label+'-clean.tsv')if t[0]!='ready'}
 values={}
 for q,ids in roots.items():
  # dp on cumulative budget (not exact charges, unlike author's code)
  old=[0]*26
  for i in ids:
   mask,width,opts=cells[i];score=[]
   for cost,n in opts:
    bound=top(mask,n)
    if q in ('138:071','138:357','129:02') and mask in special and (mask!=4095 or q=='129:02'):
     bound=min(bound,max([top(mask,min(n,tails[mask]))]+[top(m,n)for m in special[mask]]))
    if width==3 and mask in big:bound=min(bound,big[mask])
    score.append((cost,bound))
   old=[max((old[b-cost]+v for cost,v in score if b>=cost and old[b-cost]>=0),default=-1)for b in range(26)]
  if q in clean:old=[min(v,clean[q]) for v in old]
  values[q]=old
 assert sum(v[25]>=0 for v in values.values())==97
 for b in range(21,26):
  mx=max(v[b]for v in values.values());print(label,585+b,F(mx,sum(w)),[q for q,v in values.items() if v[b]==mx])
 out[label]=[max(v[b]for v in values.values()) for b in range(26)]
 if label in ('old','new'):assert {q for q,v in values.items()if v[25]==115}==tight and out[label][24:26]==[115,115]
assert out['before'][21]==18866 and out['plateau'][22:24]==[1009,1009]
assert min(x+y for x,y in zip(*wlist[:2]))>0
# pairwise separation, using different single-support weights and same literal capacity bound
R={t[0]:[tuple(map(int,s.split(':')))for s in t[1:]]for t in read('p91/cert/cap610.tsv')if t[0] in tight}
pair_data=json.loads((a/'inputs/pairs.json').read_text());assert {frozenset(k.split('/')) for k in pair_data}=={frozenset(p)for p in combinations(tight,2)}
for k,o in pair_data.items():
 w=o['w']
 vals=[]
 for q in k.split('/'):
  bound=0
  for m,n in R[q]:
   z=top(m,n)
   if m in special:z=min(z,max([top(m,tails[m])]+[top(s,n)for s in special[m]]))
   bound+=z
  vals.append(bound)
 assert vals==o['hi'] and max(vals)*139<115*sum(w)
 print('pair',k,F(max(vals),sum(w)))
for b in [23,24,25]:
 scores={}
 for q in sorted(tight):
  old=[0]*(b+1)
  for i in roots[q]:
   old=[max((old[j-c]+n for c,n in cells[i][2] if c<=j and old[j-c]>=0),default=-1)for j in range(b+1)]
  scores[q]=old[b]
 print('card',585+b,scores)
 assert max(scores.values())==(37 if b==23 else 38)
 assert {q for q,v in scores.items()if v==38}==({'138:071'} if b>=24 else set())
assert F(45*115,139)-37==F(32,139)
print('ROOT_UPPER_PASS')
