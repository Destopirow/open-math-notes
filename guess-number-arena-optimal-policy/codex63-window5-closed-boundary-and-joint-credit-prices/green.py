from priority import *
def redp(paths=('leaders','more','small')):
 R={}
 for f in paths:
  for row in map(str.split,open(f+'.out')):
   j,l,r=map(int,row[:3]);assert j not in R
   R[j]=(l,r,row[3])
 return R
def panel():
 B=load();P=redp();A=[]
 T={int(l.split()[0]):l for l in open('roots.txt')}
 for j,z in B.items():
  l=z['r'][1];y,a,r,g=z['r'][4:8];R=P[j][1] if j in P else r
  t=cost(z['T']);u,d,h=layers(z['T'])
  if g>l and (R<=g or j in P) and d*h<=4 and len(z['T'])<128 and t<2000000:A.append((t,j))
 return ''.join(T[j] for _,j in sorted(A))
if __name__=='__main__':Path('gset.txt').write_text(panel())
