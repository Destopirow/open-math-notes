"""Verifier II: decreasing integer partitions, exact rank over Q, exact primal simplex without row symmetrization."""
import itertools,math,json,sys,subprocess
from pathlib import Path as P
from fractions import Fraction as F
from collections import Counter
queries=[(12,19,2,89,9,0),(13,19,2,89,9,0),(12,10,1,83,8,0),(13,10,1,83,8,0),(14,10,1,83,8,0),(14,89,9,89,9,1),(14,283,28,283,28,1),(14,91,9,91,9,1),(14,83,8,83,8,1)]
def rr(M,n):
 A=[list(v)for v in M];h=0
 for j in range(n):
  k=next((i for i in range(h,len(A))if A[i][j]),None)
  if k is None:continue
  a=A[k];A[k],A[h]=A[h],a
  for k in range(h+1,len(A)):
   b=A[k]
   if not b[j]:continue
   p,z=a[j],b[j];c=[p*y-z*x for x,y in zip(a,b)];g=math.gcd(*c)
   A[k]=[x//g for x in c]if g else c
  h+=1
  if h==n:break
 return h
def simplex(rows,r):
 # Each subset gives an actual packing row. Zero is a feasible starting point.
 n=len(rows);T=[[F(v)for v in list(row)+[int(i==j)for j in range(n)]+[1]]for i,row in enumerate(rows)];T.append([F(-1)]*r+[F(0)]*(n+1));basis=list(range(r,r+n));seen=set()
 while 1:
  assert tuple(basis)not in seen;seen.add(tuple(basis))
  k=next((i for i,d in enumerate(T[-1][:-1])if d<0),None)
  if k is None:return T[-1][-1]
  # Bland's pivot tie break.
  j=min((T[i][-1]/T[i][k],basis[i],i)for i in range(n)if T[i][k]>0)[2]
  a=T[j]=[v/T[j][k]for v in T[j]];basis[j]=k
  for i in range(n+1):
   if i!=j and T[i][k]:T[i]=[x-T[i][k]*y for x,y in zip(T[i],a)]
def parts(S,r,up):
 if r==0:
  if not S:yield ()
  return
 for a in range(min(up,S-r+1),(S+r-1)//r-1,-1):
  for z in parts(S-a,r-1,a):yield (a,)+z
def second(N,l,ld,h,hd,eq):
 lo,hi=F(l,ld),F(h,hd);counts=[0,0,0];out=[]
 for t in range(N+1):
  for r in range(1,N-t+1):
   bound=math.isqrt((r+1)**(r+1))//(2**r)
   if t+F(r,2)<lo or t+F(r,2)==lo and not eq:continue
   assert r<=8
   for D in range(2,bound+1):
    # independently derive integer bounds for summed weights.
    v=(lo-t)*D; lower=max(r,math.ceil(v)if eq else math.floor(v)+1)
    upper=min((D-1)*r,D+bound,D*r//2,math.floor((hi-t)*D))
    for S in range(lower,upper+1):
     for q in parts(S,r,D-1):
      if math.gcd(D,*q)>1:continue
      counts[0]+=1
      # enumerate tight subsets by weight/number class composition, then instantiate masks.
      levels=sorted(set(q));index=[[i for i,u in enumerate(q)if u==a] for a in levels];sigs=[]
      def types(i,rest,pick):
       if i==len(levels):
        if not rest:sigs.append(pick)
        return
       for k in range(min(rest//levels[i],len(index[i]))+1):types(i+1,rest-k*levels[i],pick+[k])
      types(0,D,[])
      if sum(math.prod(math.comb(len(inds),k)for inds,k in zip(index,cc))for cc in sigs)<r:continue
      rows=[]
      for cc in sigs:
       for subsets in itertools.product(*(itertools.combinations(inds,k)for inds,k in zip(index,cc))):
        hit=set(itertools.chain.from_iterable(subsets));rows.append(tuple(int(i in hit)for i in range(r)))
      if rr(rows,r)<r:continue
      counts[1]+=1
      if simplex(rows,r)!=F(S,D):continue
      counts[2]+=1;out.append((str(t+F(S,D)),t,D,tuple(sorted(q))))
 return counts,sorted(out)
def verify(exe,out):
 doc={}
 for params in queries:
  raw=subprocess.check_output([exe,*map(str,params)],text=True);A=[];d=None
  for line in raw.splitlines():
   s=line.split()
   if s[0]=='type':A.append((str(F(s[1])),int(s[3]),int(s[4]),tuple(map(int,s[5].split(',')))))
   if s[0]=='candidate_vectors':d=list(map(int,[s[1],s[3],s[5]]))
  e,B=second(*params);assert e==d and sorted(A)==B,(params,e,d,A,B)
  doc[' '.join(map(str,params))]=dict(primitive_vectors=e[0],full_rank=e[1],balanced=e[2],types=B,certificate_cpp=raw.splitlines())
  print(params,'vectors/rank/balanced',e,'values',sorted(set(F(v[0])for v in B)),flush=True)
 P(out,'spectrum.json').write_text(json.dumps(doc,sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__': verify(sys.argv[1],sys.argv[2])
