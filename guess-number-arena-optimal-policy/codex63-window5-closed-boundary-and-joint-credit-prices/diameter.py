"""Layer-wise transfer of a common L-query to a pair of targets."""
from jobs import *
from bisect import bisect_left
from functools import lru_cache
def diameter(T):
 if not T:return 0
 n=len(T);r=0
 for i,s in enumerate(T):
  pos={a:k for k,a in enumerate(s)}
  for j in range(i):
   t=T[j];x=[]
   for a in t:
    if a not in pos:continue
    k=bisect_left(x,pos[a])
    if k==len(x):x.append(pos[a])
    else:x[k]=pos[a]
   r=max(r,max(len(t),len(s))-len(x))
 return r+1
@lru_cache(None)
def capacity(k,r,n):
 if n==0:return 0
 assert k>=1 and r>=1
 f=[0]+[max(3-i,i if i<=r else r-1)for i in range(1,n+1)]
 dp=f
 for _ in range(1,k):dp=[max(f[j]+dp[i-j]for j in range(i+1))for i in range(n+1)]
 return dp[n]
def calculations(B):
 for j,z in B.items():
  T=z['T'];r=z['r'];b,d,h=layers(T);k=diameter(T);m=diameter(T[:h])
  yield j,k,m,b*capacity(k,max(r[10:13]),len(T))+d*capacity(m,max(r[13:16]),h)
def caps():return {int(l[0]):int(l[3])for l in map(str.split,open('diameter.txt'))}
if __name__=='__main__':
 B=load()
 with open('diameter.txt','w') as f:
  for row in calculations(B):print(*row,file=f)
 C=caps()
 print(sum(v<B[j]['r'][5]for j,v in C.items()),[(j,C[j],B[j]['r'][5]) for j in list(B)[:15]])
