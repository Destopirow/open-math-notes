from r50base import *
import numpy as np,json,itertools
from pathlib import Path
def init_cap():
 n=np.arange(7027,dtype=np.int64)[:,None];h=np.arange(304,dtype=np.int64)[None,:];z=np.full((7027,304),99999999,dtype=np.int64)
 def add(a):np.minimum(z,a,out=z)
 for lam,x,y in terms:
  den=math.lcm(lam.denominator,x.denominator,y.denominator)
  add((int(lam*den)+int(x*den)*n+int(y*den)*h)//den)
 add(sum(np.minimum(n+2*h,k+np.minimum(k,h)) for k in caps))
 assert json.load(open('inputs/r50-exclusions.json'))['two_prices']==[[19,43,10,29978],[25,54,10,13583]]
 for p,q,D,C in [[19,43,10,29978],[25,54,10,13583]]:add((p*n+q*h+C)//D)
 return z
def main():
 U=init_cap()
 A=[line.split() for line in open('work/forms4.txt')];e=np.array([list(map(int,z[0])) for z in A]);nc=np.array([list(map(int,z[1:3])) for z in A]);ms=[(e==j).astype(np.int32) for j in range(5)]
 P=Path('work/per4.txt').read_text().splitlines();ix={p:i for i,p in enumerate(P)}
 total=[0,0];rem=[];keep=[];tops=[]
 for a in combinations('0123456789',4):
  tr=dict(zip(a,'0123'));pa=''.join(a);c=np.zeros((65,2),np.int32);proj=[]
  for t,w,_ in S:
   j=ix[''.join(tr[x] for x in t if x in tr)];c[j,w-1]+=1;proj.append(j)
  groups=[m@c for m in ms];score=sum(U[h[:,0],h[:,1]] for h in groups)
  yes=score>=21980;idx=np.flatnonzero(yes);look=len(idx);hh=nc[yes].sum(axis=0);total[0]+=int(hh[0]);total[1]+=int(hh[1]);rem.append(look)
  keep.append([pa,idx.tolist()]);j=int(score.argmax());tops.append((int(score[j]),pa,A[j][3],look))
 print('all shapes',len(A),'remaining',sum(rem),'spellings',total,'alphas',Counter(rem).most_common(12),min(rem),max(rem),'worst',sorted(tops,reverse=True)[:20]);Path('work/keep.json').write_text(json.dumps(keep,separators=(',',':')))
if __name__=='__main__':main()
