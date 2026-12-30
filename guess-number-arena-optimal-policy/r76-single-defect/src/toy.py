# Model check of the deletion identity only. Abstract finite probes; not used to bound real states.
from functools import lru_cache
from itertools import combinations
NEG=-10**7
def parts(n):
 v=[(0,)]
 for i in range(1,n):v=[p+(x,)for p in v for x in range(max(p)+2)]
 return v
def chk():
 n=4;P=parts(n);cnt=0
 for p,q in combinations(P,2):
  for widths in ((0,0),(0,1)):
   for w in ((1,1,1,1),(1,3,2,1),(4,3,2,1)):
    @lru_cache(None)
    def D(C,b,F):
     # (n_nonpositive up to 2, loss-present), store best total score.
     if C==0:return {(0,False):0}
     ids=[i for i in range(n)if C>>i&1];z={}
     def add(h,s,v):
      if h<=2:z[h,s]=max(z.get((h,s),NEG),v)
     add(len(ids),False,0)
     if b>0:
      for i in ids:add(len(ids)-1,len(ids)>1,b*w[i]-sum(w[j]for j in ids if j!=i))
     for part,t in zip((p,q),widths):
      rem=b-2+((F>>t)&1)
      if rem<0:continue
      gs={}
      for i in ids:gs[part[i]]=gs.get(part[i],0)|(1<<i)
      r={(0,False):0}
      for g in gs.values():
       s={}
       for (h,l),v in r.items():
        for (j,k),vv in D(g,rem,F&~(1<<t)).items():
         if h+j<=2:s[(h+j,l or k)]=max(s.get((h+j,l or k),NEG),v+vv)
       r=s
      for (h,l),v in r.items():add(h,l,v)
     return z
    for b in range(1,6):
     for F in (0,1,3):
      c=15;z=D(c,b,F);plus=z.get((0,False),NEG);s=max((v for (h,l),v in z.items()if h<=1),default=NEG)
      rhs=max([plus]+[D(c^(1<<i),b,F).get((0,False),NEG)-w[i]for i in range(4)])
      assert s==rhs and max((v for (h,l),v in z.items()if not l and h<=1),default=NEG)==plus
      assert max((v for (h,l),v in z.items()if not l),default=NEG)<=s;cnt+=1
 print('abstract root cases',cnt,'verified: signed-one deletion equality, single zero normalizes away, no-loss two-zero <= signed-one')
if __name__=='__main__':chk()
