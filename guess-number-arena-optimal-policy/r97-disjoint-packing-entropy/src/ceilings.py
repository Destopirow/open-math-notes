"""Optional postcheck: stitch the certified parent integer maxima to this round's literal lower/upper comparisons."""
from pathlib import Path as P
from fractions import Fraction as F
from math import ceil
import json,sys
p=P(sys.argv[1]);b=P(sys.argv[2]);read=lambda f:json.loads(f.read_text())
parent=read(p/'r96-results.json');raw=read(p/'r96-global-profiles.json');ours=read(b/'checks.json')
assert ours['floors']==['9/10','17/19'] and ours['ten_union']==45 and ours['triangle_pair_intersections']==[[8,9,5],[8,10,4],[9,10,3]]
for x,z in sorted(parent.items()):
 c,e=z['cap'];K=9 if c==611 else 10;w=z['dual'];u=z['U'];hi=F(u,w)
 assert hi==F(z['p'])
 for cap in range(c,e+1):assert max(t[cap-585]for t in raw[x].values())==u
 assert F(K-1,K)<=hi<F(K,K+1) and ceil(2/(1-hi)-K+1)==12
 if K==9:assert F(17,19)<hi and 1-F(2,11+K-1)==F(17,19)
 else:assert F(9,10)<hi and 1-F(2,11+K-1)==F(9,10)
 print(c,e,'physical packing',K,'inherited',u,w,'unrestricted optimum support >=12')
