import json,itertools,numpy as np
from collections import Counter,defaultdict
from math import factorial
N=json.load(open('inputs/names.json')); W=np.array([factorial(9-len(t)) for t in N],dtype=np.int64)
T=np.array([[int(x)for x in t]+[-1]*(9-len(t))for t in N],dtype=np.int8)
q=np.array(list(map(int,'8026523')))
y=(T[:,:5]==q[:5]).sum(1)*10+(T[:,5:7]==q[5:]).sum(1); labels,Y=np.unique(y,return_inverse=True); L=len(labels)
assert W.sum()==7632 and L==14
def err(z):
 _,v=np.unique(z,return_inverse=True);return int(W.sum()-np.bincount(v*L+Y,weights=W,minlength=(v.max()+1)*L).reshape(-1,L).max(1).sum())
def group(cols):
 if not cols:return np.zeros(len(N),dtype=np.int64)
 v=np.zeros(len(N),dtype=np.int64)
 for j in cols:v=v*11+T[:,j]+1
 return np.unique(v,return_inverse=True)[1]
lb={}
for i,j in itertools.combinations(range(9),2):
 G=group([k for k in range(9)if k not in (i,j)])
 # Distinct labels and equality bits with group id determine sufficient observation.
 mat=np.zeros((11,11),dtype=np.int64)
 for a,b in itertools.product(range(11),repeat=2):
  r=G*4+(T[:,i]==a)*2+(T[:,j]==b)
  mat[a,b]=err(r)
 lb[i,j]=mat
def enumerate_all(threshold,maxw):
 out=[]
 for w in range(1,maxw+1):
  outside=list(range(w,9));groups=[group(list(range(k,w))) for k in range(w+1)]
  def dfs(d):
   k=len(d)
   if k==w:
    eq=T[:,:w]==np.array(d)
    for c in ([0]if w==1 else range(1,w)):
     e=err(eq[:,:c].sum(1)*10+eq[:,c:].sum(1))
     if e<=threshold:out.append((w,e,c,''.join(map(str,d)),len(np.unique(eq[:,:c].sum(1)*10+eq[:,c:].sum(1)))))
    return
   for a in range(10):
    if any(lb[i,k][d[i],a]>threshold for i in range(k)) or any(lb[k,j][a,10]>threshold for j in outside):continue
    z=d+[a]; eq=T[:,:k+1]==np.array(z); bits=eq@ (2**np.arange(k+1))
    if err(groups[k+1]*(1<<(k+1))+bits)>threshold:continue
    dfs(z)
  if all(lb[i,j][10,10]<=threshold for i,j in itertools.combinations(outside,2)):dfs([])
  print(threshold,w,len(out),flush=True)
 return sorted(out)
for t,w,file in [(860,7,'cert/green860.txt'),(210,9,'cert/rigid210.txt')]:
 a=enumerate_all(t,w);b=[]
 for line in open(file):
  z=line.split()
  if z[0]=='hit':b.append((int(z[1]),int(z[2]),int(z[3]),z[4],int(z[5])))
 assert a==sorted(b),(a,b);print('independent green',t,len(a),flush=True)
