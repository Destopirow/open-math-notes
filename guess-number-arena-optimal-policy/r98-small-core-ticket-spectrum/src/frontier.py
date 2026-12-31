"""Exact fair/support deductions and equality-pattern certificates; no floating comparisons."""
import json, math,sys,itertools
from fractions import Fraction as F
from pathlib import Path as P
B=P(sys.argv[1]);O=P(sys.argv[2]);parent=P(sys.argv[3]);J=lambda p:json.loads(p.read_text())
S=J(O/'spectrum.json');C=J(O/'checks.json');W=J(parent/'parent/out/r96-results.json');P97=J(parent/'out/checks.json')
def types(n,lo,hi,eq=0):
 p=(n,lo.numerator,lo.denominator,hi.numerator,hi.denominator,eq)
 return S[' '.join(map(str,p))]['types']
def here(n,x,y):return {F(t[0])for t in types(n,x,y)}
assert here(12,F(19,2),F(89,9))=={F(29,3)}
assert here(13,F(19,2),F(89,9))=={F(29,3),F(39,4),F(48,5),F(49,5)}
assert not here(12,F(10),F(83,8))
assert here(13,F(10),F(83,8))=={F(31,3),F(41,4)}
assert here(14,F(10),F(83,8))=={F(31,3),F(41,4),F(51,5),F(61,6),F(71,7),F(72,7),F(81,8)}
def forced(sig,dual,D):
 r=len(sig);Pats=sorted(tuple(i for i in range(r) if mask>>i&1)for mask in range(1<<r)if sum(sig[i]for i in range(r)if mask>>i&1)==D)
 assert len(Pats)==r
 y=[F(dual[p]) for p in Pats];assert all(v>0 for v in y)and all(sum(v for p,v in zip(Pats,y)if i in p)==1 for i in range(r))
 # determinant recorded by separate Bareiss-free permutation sum
 def perm_sign(a):return (-1)**sum(a[i]>a[j] for i in range(r)for j in range(i+1,r))
 det=sum(perm_sign(a)for a in itertools.permutations(range(r))if all(j in p for j,p in zip(a,Pats)));assert det
 return dict(saturated=8,core_numerators=sig,denominator=D,tight=[[p,str(v)]for p,v in zip(Pats,y)],determinant=det)
q12=(1,1,1,2);q13=(1,1,2,2,3);q14=(1,2,2,3,4,5)
F12=forced(q12,{(i,3):F(1,3)for i in range(3)}|{(0,1,2):F(2,3)},3)
F13=forced(q13,{(2,4):F(1,5),(3,4):F(1,5),(0,1,4):F(3,5),(0,2,3):F(2,5),(1,2,3):F(2,5)},5)
F14=forced(q14,{(4,5):F(1,9),(0,3,5):F(5,9),(1,2,5):F(3,9),(1,3,4):F(2,9),(2,3,4):F(2,9),(0,1,2,4):F(4,9)},9)
for n,target,src,f in [(12,F(29,3),types(12,F(19,2),F(89,9)),F12),(13,F(49,5),types(13,F(19,2),F(89,9)),F13),(14,F(89,9),types(14,F(89,9),F(89,9),1),F14)]:
 assert [t[1:]for t in src if F(t[0])==target]==[[8,f['denominator'],list(f['core_numerators'])]]
prec={}
for cap in (611,615,617,619):
 z=W[str(cap)];p=F(z['p']);L=1/(1-p);assert L=={611:F(89,9),615:F(283,28),617:F(91,9),619:F(83,8)}[cap]
 if cap!=611:assert not types(14,L,L,1)
 beta,alpha=z['beta'],z['alpha'];s=12*F(alpha,beta);bb=F(z['low_at_full_high']);assert s==F(z['pareto_slope'])and bb==1-s/6
 for h in [F(5,6),p,F(19,20),F(1)]:
  t=6*(1-h);assert (1-s*(h-F(5,6)))==t+(1-t)*bb
 prec[cap]=dict(unrestricted_floor=str(p),conditional_B_floor=str(bb),floor_at_support_12=C['banks']['twelve']['floor'] if cap==611 else '9/10',
                support_endpoint_lower=14 if cap==611 else 15,conditional_B_min_support_lower=8 if cap==611 else 9,conditional_B_witness_support=z['ticket_count']-6)
assert set(P97['floors'])=={'9/10','17/19'}
O.joinpath('frontier.json').write_text(json.dumps(dict(caps=prec,certified_611_support={'10':'8/9','11':'17/19','12':'26/29','13':'44/49'},endpoint_rigid_12=F12,endpoint_rigid_13=F13,necessary_for_top_14_at_611=F14),sort_keys=True,separators=(',',':'))+'\n')
print('four caps, three rigid signatures and falling-face algebra checked')
