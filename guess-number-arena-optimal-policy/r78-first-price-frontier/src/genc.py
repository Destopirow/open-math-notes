exec(open('src/bounds.py').read().split("P('work/combined")[0])
cut=174
delids={}; needs={}
for x,op in zip(RR,final):
 if op[4]<=cut or x[1]in ('04','040'):continue
 ids=list(map(int,x[9:]));hard=[j for j in ids if bounds[j][0]==NO]
 for j in ids:
  r=R[j];lo=list(map(int,r[10:13]))
  if any(u>a for u,a in zip(bounds[j],lo)):needs[j]=lo
 if len(hard)==1:
  j=hard[0];b=cut-sum(bounds[i][0]for i in ids if i!=j)
  delids[j]=min(b,delids.get(j,1000));needs[j]=[delids[j]]*3
with open('work/target-c.tsv','w')as f:
 for j,b in sorted(delids.items()):
  r=R[j];print(j,r[1],b,*r[4:7],file=f)
with open('work/need4c.tsv','w')as f:
 for j,b in sorted(needs.items()):
  r=R[j];print(*r[:4],*b,*r[4:7],file=f)
print('targeted deletion cutoffs',delids,'paid scans',len(needs))

