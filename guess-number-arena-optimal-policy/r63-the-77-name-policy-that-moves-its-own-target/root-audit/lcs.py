from pathlib import Path
P=Path(__file__).parent;B=(P/'row77.txt').read_text().splitlines()
def lcs(a,b):
 d=[0]*(len(b)+1)
 for x in a:
  p=d[:]
  for i,y in enumerate(b,1):d[i]=max(d[i-1],p[i],p[i-1]+(x==y))
 return d[-1]
D=[[9-lcs(a,b) for b in B]for a in B]
assert max(max(r) for r in D)==5
checked=0
for line in (P/'paid-cells.txt').read_text().splitlines():
 a,b,stock,n,u=map(int,line.split());m=a+(b<<64);ids=[i for i in range(77) if m>>i&1];assert len(ids)==n
 d=max(D[i][j]for i in ids for j in ids);ar=d+1
 assert n+min(n,ar-(n>ar))<=u
 checked+=1
print('PASS LCS second-look diameter envelopes',checked)
