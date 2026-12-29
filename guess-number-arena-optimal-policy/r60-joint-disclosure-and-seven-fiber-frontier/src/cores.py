from mkprofiles import *
from collections import Counter
if __name__=='__main__':
 for n,th in [(42,92),(59,123)]:
  f=next(p.glob(f'n{n}-*.job'));T=f.read_text().split()[7:]
  pred=Counter(int(x) for l,u in zip(open(str(f)+'.elite'),open(str(f)+'.project'),strict=True) if int(u.split()[3])>th for x in l.split()[3:] if int(x).bit_count()>=8)
  with open(p/f'cores{n}.jobs','w') as o:
   for z,count in sorted(pred.items(),key=lambda x:(-x[1],x[0]))[:32]:
    C=[t for i,t in enumerate(T) if z>>i&1];print(z,5,992,0,129,'00',len(C),*C,file=o)
