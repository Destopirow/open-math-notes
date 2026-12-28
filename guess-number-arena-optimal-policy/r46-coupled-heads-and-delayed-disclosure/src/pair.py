import json,subprocess as S,sys,itertools,collections
from pathlib import Path
D=Path('work')
def readcap(y):return {(w,i):h for w,i,h,m,q in(map(int,l.split())for l in (D/f'{y}.caps').read_text().splitlines())}
ys=[41,32];caps=list(map(readcap,ys));phys=[tuple(map(int,l.split()))for l in (D/'joint.txt').read_text().splitlines()]
class Price:
 def __init__(self,y):
  self.y=y;self.s=S.Popen(['work/jserver',f'work/{y}.bank','server','-',f'work/{y}.in'],text=True,stdin=S.PIPE,stdout=S.PIPE,bufsize=1);self.val={}
 def get(self,k):
  if k not in self.val:
   w,i=k;self.s.stdin.write(f'{w} {i} 0\n');self.s.stdin.flush();l=self.s.stdout.readline();assert l;ww,ii,lo,hi,p=l.strip().split(' ',4);assert (int(ww),int(ii))==k;self.val[k]=(int(lo),int(hi),json.loads(p))
  return self.val[k]
