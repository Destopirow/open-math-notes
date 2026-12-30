from pathlib import Path
R=[s.split()for s in open('work/rough.tsv')]
req=set()
for l in open('work/front.tsv'):
 x=l.split()
 if int(x[7])>181:
  for j in map(int,x[9:]):
   v=list(map(int,R[j][10:]))
   if v[3:6]!=v[:3]:req.add(j)
with open('work/need4.tsv','w')as f:
 for j in sorted(req):
  x=R[j];print(*x[:4],*x[10:13],*x[4:7],file=f)
print('need',len(req))

