from lateprep import *
from fractions import Fraction as Fr
p,c,b,u=follow(N,A,8,U,route);grp=sorted(split(c,*p[:2]).items());assert len(grp)==18
paid={}
for l in Path('cert/paid.log').read_text().splitlines():
 z=l.split();i,w=int(z[0]),int(z[1]);h,cap=int(z[-3]),int(z[-1]);assert cap==h-1+2;paid[i]=max(paid.get(i,0),cap)
assert set(paid)=={1,6} and paid=={1:16,6:16}
sums={};profs={};seen=set()
for line in Path('cert/swap.log').read_text().splitlines():
 i,f,s,x,rough,t=line.split(' ',5);i,f,s,x,rough=map(int,(i,f,s,x,rough));key=(i,f,s);assert key not in seen;seen.add(key);v,C=grp[i];tr=json.loads(t);UU={w for w in range(1,10)if not(f&1<<(w-1))}
 z=deploy(tr,C,3,UU);assert meas(z)[0]==x and (not s or min(z.values())>=0)
 assert max(x,paid.get(i,rough))==x
 sums[f,s]=sums.get((f,s),0)+x
 if i==6 and s==1:profs[f]=meas(z)
assert len(seen)==18*3*2 and sums=={(f,s):v for f,v in [(15,168),(23,186),(31,195)]for s in (0,1)}
print('fixed second gate exact native, swapped, both',*(sums[f,0]for f in (23,15,31)),'same values with no negative realization; late 19',profs)
firsts={};roots={}
for line in Path('cert/latefresh.log').read_text().splitlines():
 i,s,v,ub,tr=line.split(' ',4);i,s,v,ub=map(int,(i,s,v,ub));p,C,b,u=follow(N,A,8,U,late[i]);z=deploy(json.loads(tr),C,b,u);assert v==ub==meas(z)[0] and (not s or min(z.values())>=0);firsts[i]=v
for line in Path('cert/latepaid.log').read_text().splitlines():
 if line.startswith('winner'):
  _,j,v,tr=line.split(' ',3);i=int(j)-200;val=int(v);_,C,b,u=follow(N,A,8,U,late[i]);zz=deploy(json.loads(tr),C,b,u);assert meas(zz)[0]==val;roots[i]=val;print('paid literal',i,meas(zz))
assert firsts=={2:22,5:21} and roots=={2:25,5:21}
for i in late:
 p,C,b,u=follow(N,A,8,U,late[i]);lcs_ub=len(C)+8;assert max(firsts[i],roots[i],lcs_ub)==meas(deploy(p,C,b,u))[0]
print('16/13 local signed upper meets installed lower: 25,21; native delta 0; independent B6 unchanged.')
