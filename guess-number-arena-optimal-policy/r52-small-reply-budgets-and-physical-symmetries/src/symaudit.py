from itertools import *
from collections import Counter
import numpy as np,json
from pathlib import Path
S=[s for s,h,_ in map(str.split,Path('work/world.txt').read_text().splitlines())];W=np.array([2 if len(s)==7 else 1 for s in S]);ix={s:i for i,s in enumerate(S)};digits='0123456789'
def rows(w):
 A=[];desc=[]
 for q in map(''.join,product(digits,repeat=w)):
  # w<=3; literal via Python functions on cached bit planes below
  ds=list(map(int,q));y=sum(PS[d] for d in ds);A.append(y);desc.append(('Y',q))
  # LCS with no repeat targets via subsequence lookup; red packed counts
  l=(y>0).astype(np.uint8);r=np.zeros(len(S),np.uint8)
  for k in range(2,w+1):
   for H in combinations(range(w),k):l=np.maximum(l,k*SEQ[''.join(q[j] for j in H)])
   r+=10**(k-2)*sum(SUB[q[j:j+k]] for j in range(w-k+1))
  A.extend([l,r]);desc.extend([('L',q),('R',q)])
  for c in range(1,w) if w>1 else [0]:
   a=sum(P[j,ds[j]] for j in range(c));b=sum(P[j,ds[j]] for j in range(c,w));A.append(10*a+b);desc.append(('G'+str(c),q))
 return np.array(A,np.uint8),desc
P=np.array([[[len(s)>k and s[k]==d for s in S] for d in digits] for k in range(7)],np.uint8);PS=np.array([[d in s for s in S] for d in digits],np.uint8)
def lookup(q,mode):
 if mode=='sub':return np.fromiter((q in s for s in S),np.uint8)
 def subseq(s):
  z=-1
  for c in q:
   z=s.find(c,z+1)
   if z<0:return False
  return True
 return np.fromiter((subseq(s) for s in S),np.uint8)
class Bank(dict):
 def __init__(self,mode):super().__init__();self.mode=mode
 def __missing__(self,q):
  r=lookup(q,self.mode);self[q]=r;return r
SEQ=Bank('seq');SUB=Bank('sub')
def index(g,t,flip):
 pos=list(range(9));dm=list(digits);a=list(permutations(range(3)))[g];d='806'
 for j,v in enumerate(a):pos[j]=v;dm[int(d[j])]=d[v]
 if t:pos[5],pos[6]=6,5;dm[3],dm[4]=dm[4],dm[3]
 if flip:dm[1],dm[2]=dm[2],dm[1]
 idx=[]
 for s in S:
  b=['?']*len(s)
  for j,u in enumerate(s):b[pos[j]]=dm[int(u)]
  idx.append(ix[''.join(b)])
 assert sorted(idx)==list(range(len(S))) and np.array_equal(W[idx],W)
 return np.array(idx),pos,dm
def best(bank,lab):
 A,Ds=bank;out=[]
 for row,d in zip(A,Ds):
  y=np.bincount(row,weights=W*lab,minlength=64).astype(int);n=np.bincount(row,weights=W,minlength=64).astype(int)
  out.append(int(np.minimum(y,n-y).sum()))
 v=min(out);return [v,sum(x==v for x in out),Ds[out.index(v)]]
if __name__=='__main__':
 banks={w:rows(w) for w in [1,2,3]};d={}
 for j in range(3):
  z=P[j,8];d['pos'+str(j)]=[best(banks[w],z) for w in range(1,4)]
 # group classification on binary witness bank: first-label move can use e.g. original G1('8'), then second-coordinate obstruction or red pair if preserves first two. If source-conjugacy moves 0,1,2 accordingly, pullbacks push along group g.
 out=[]
 for g,t,flip in product(range(6),range(2),range(2)):
  idx,pos,dm=index(g,t,flip);inv=idx.argsort()
  if pos[0]!=0:
   lab=P[0,8][inv];z=best(banks[1],lab);assert z[0]>0;info=['G0','8',1,z]
  elif pos[1]!=1:
   # G1(mn) includes second coord bit, source can compute. If no w2 action can simulate that bit, no w2 simulation for entire source action.
   lab=P[1,0][inv];z=best(banks[2],lab);assert z[0]>0;info=['second-bit','0',2,z]
  elif t:
   for q in ['34','08','43','01','56','39','68']:
    z=best(banks[2],SUB[q][inv])
    if z[0]:break
   assert z[0]>0;info=['R',q,2,z]
  else:info=['pure-digit',None,None,None]
  out.append([g,t,flip,pos,dm,info])
 print(d,out[:8]);Path('symmetry.json').write_text(json.dumps({'positions':d,'group':out},separators=(',',':'))+'\n')
