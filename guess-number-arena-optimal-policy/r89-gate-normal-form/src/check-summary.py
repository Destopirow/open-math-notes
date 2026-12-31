from pathlib import Path as P
from collections import Counter
d=P('generated'); nums=[14,239,2297,24360,216414];bound={(int(w),a):int(n) for w,a,n in (l.split()for l in (d/'bound.log').read_text().splitlines())}
assert [sum(v for (w,a),v in bound.items()if w==i)for i in range(1,6)]==nums
assert sum(n for (w,a),n in bound.items()if a=='surv')==2869 and (bound[4,'project'],bound[5,'project'])==(718,5595)
s=[l.split()for l in (d/'second.log').read_text().splitlines()];assert sum(int(z[3])for z in s if z[0]=='cnt')==2869
x={(a,b,c):int(z) for _,a,b,c,dd,e,z in (r for r in s if r[0]=='surv')};y={(a,b,c):(int(z),int(t))for a,b,c,_,z,_,t in map(str.split,(d/'third.log').read_text().splitlines())}
assert len(x)==40 and x.keys()==y.keys() and all(y[k][0]==x[k]for k in x)
f={k:v[1]for k,v in y.items()if v[1]<813};assert f=={('5','130','48645'):804,('5','130','48685'):804,('5','131','48685'):808}
zz=[l.split()for l in (d/'final3.log').read_text().splitlines()if 'third-cut' in l]
assert {tuple(l[:3])for l in zz}==set(f) and all(l[-1]=='813' for l in zz)
for name in ('paid','paid-a','paid-b','paid-c'):
 lines=[l for l in (d/(name+'.log')).read_text().splitlines()if 'canonical-survivors' in l];assert len(lines)==11 and all(l.endswith(' small 0') for l in lines)
print('fresh width-specific partitions',sum(nums),'= screened out except',len(x),'at second;',len(f),'at third; 0 at strengthened third, plus 6313 constant-H width-4/5 projected.')
print('All paid-first reads excluded below 813. All remaining projected onto G4860/c2; positivity-vector dominance, not score dominance. Perfect threshold exactly 813; C796 through C812 exactly 374. First 374 lies between 671 and 796 inclusive.')
print('Six 374-positive tickets, disjoint single failures, uniform guarantee 5/6 at mean 2398/3. All counted on 375 name board, mass 400; this is not the native game score.')
