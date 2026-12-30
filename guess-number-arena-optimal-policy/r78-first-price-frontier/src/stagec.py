exec(open('src/bounds.py').read())
dl={}
for x in rows('work/deletion-c.tsv'):dl.setdefault(int(x[0]),[]).append(x)
for x in rows('work/low4c.tsv'):
 j=next(i for i,r in enumerate(R)if key(r)==tuple(x[:4]));v=list(map(int,x[4:7]))
 if j in dl:
  assert len(dl[j])==len({l[1]for l in dl[j]})==int(R[j][2]) and bounds[j][0]==NO
  y=max(max(int(l[2])for l in dl[j]),v[2],int(R[j][9]));lowerUpper(j,[NO,y,y])
 else:lowerUpper(j,[max(u,vv)for u,vv in zip(v,map(int,R[j][10:13]))])
def fold(old):
 L=[]
 for x,f in zip(RR,old):
  v=[bounds[int(i)]for i in x[9:]];z=[min(a,agg(v,j))for j,a in enumerate(f[2:])];L.append((x[0],x[1],*z))
 return L
C=fold(final)
print('C upper leaders',sorted(C,key=lambda y:-y[4])[:18])

