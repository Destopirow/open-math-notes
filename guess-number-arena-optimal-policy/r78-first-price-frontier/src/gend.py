exec(open('src/stagec.py').read())
cut=173;delids={};needs={}
for row,z in zip(RR,C):
 if z[4]<174 or row[1]=='04':continue
 ids=list(map(int,row[9:]));hc=[j for j in ids if bounds[j][0]==NO]
 if hc:
  assert len(hc)==1
  j=hc[0];a=cut-sum(bounds[i][0]for i in ids if i!=j);delids[j]=a;needs[j]=[a]*3
 else:
  assert row[1]=='040'
  for j in ids:
   lo=list(map(int,R[j][10:13]))
   if bounds[j][2]+sum(bounds[i][0] for i in ids if j!=i)>cut:needs[j]=lo
with open('work/target-d.tsv','w')as f:
 for j,b in sorted(delids.items()):
  r=R[j];print(j,r[1],b,*r[4:7],file=f)
with open('work/need4d.tsv','w')as f:
 for j,b in sorted(needs.items()):
  r=R[j];print(*r[:4],*b,*r[4:7],file=f)
print('D cuts',delids,'prices',needs)

