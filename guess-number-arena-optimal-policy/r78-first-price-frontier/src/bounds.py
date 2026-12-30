from pathlib import Path
from collections import Counter
from itertools import product
P=Path;NO=-9999
def rows(n):return [s.split()for s in P(n).read_text().splitlines() if s]
def key(r):return (r[1],*r[4:7])
R=rows('work/rough.tsv');RR=rows('work/front.tsv')
bounds=[list(map(int,r[13:16]))for r in R]; S={ (x[0],*x[1:4]):list(map(int,x[4:7])) for x in rows('work/low4a.tsv') }
def lowerUpper(j,z):
 bounds[j][:]=[min(a,b)for a,b in zip(bounds[j],z)]
for j,r in enumerate(R):
 if key(r) in S:lowerUpper(j,S[key(r)])
for x in rows('work/low4b.tsv'):
 j=next(i for i,r in enumerate(R)if key(r)==tuple(x[:4]));v=list(map(int,x[4:7]))
 if j==99:
  # 39-row R75 strict impossible, so sole wrong-name has to be in this reply. No normalized one-zero loophole.
  # row 99 here is the full four-coin board. Paid possibilities exact with threshold 40; high checked; cheap deletion below.
  a=rows('work/deletion-b.tsv');a=[l for l in a if int(l[0])==j];assert len(a)==len({l[1]for l in a})==39; m=max(int(l[2])for l in a);assert m==40
  v=[NO,max(m,v[2]),max(m,v[2])];assert max(map(int,R[j][7:10]))==NO
 else:v=[max(a,b)for a,b in zip(v,map(int,R[j][10:13]))]
 lowerUpper(j,v)
# Fixed independently reproduced R75 static inputs; identify by exact board and fresh stock.
blocked={(x[4],tuple(x[5:8]),23^(1<<(int(x[0])-1)))for x in rows('inputs/R75-final.tsv')if x[3]=='blocked'}
for j,r in enumerate(R):
 if (r[2],tuple(r[4:7]),int(r[1]))in blocked:bounds[j][0]=NO
# R75-opt-paid.log tags correspond to R75 oracle's exact boards, each of these sizes is unique under that opening.
exact={}
for x in rows('inputs/R75-opt-paid.log'):
 if x[0].isdigit():exact[int(x[0])]=int(x[x.index('out')+1])
for x in rows('inputs/R75-oracle.log'):
 if x[0]!='row':continue
 jj=int(x[1]);w,q=x[2].split(':');op=next(a for a in RR if a[1]==q)
 ids=[int(v)for v in op[9:] if R[int(v)][2]==x[4]];assert len(ids)==1;idx=ids[0];val=exact[jj];bounds[idx][0]=NO if val<0 else min(bounds[idx][0],val)
def agg(rows0,mode):
 def ss(a):return NO if NO in a else sum(a)
 ans=ss([r[0]for r in rows0])
 if mode:ans=max([ans]+[ss([e[mode if i==j else 0]for j,e in enumerate(rows0)])for i in range(len(rows0))])
 return ans
final=[]
for x in RR:
 v=[bounds[int(i)]for i in x[9:]]; z=[agg(v,j)for j in range(3)]
 # inherited fixed 04 closure; separate width three simulates as explained in METHOD
 if x[1]in ('04','040'):z[1]=min(z[1],174);z[2]=min(z[2],175)
 final.append((x[0],x[1],*z))
P('work/combined.tsv').write_text(''.join(' '.join(map(str,x))+'\n'for x in final))
print('current upper leaders', sorted(final,key=lambda t:-t[4])[:18])

