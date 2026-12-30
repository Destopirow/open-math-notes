from collections import Counter
from pathlib import Path
import json
from walk import *
def readrows(name):return [x.split() for x in (D/'cert'/name).read_text().splitlines() if x]
qraw=readrows('joint.tsv')
s={}; counts=Counter(); maxima={}
for w,k,q,j,u in qraw:
 w,k,j,u=map(int,(w,k,j,u)); assert len(q)==w and j>=235 and u<=j
 assert (k,q) not in s; s[k,q]=u; counts[w]+=1;maxima[w]=max(maxima.get(w,0),u)
assert counts=={3:153,5:3633,6:4965}
sur={k:u for k,u in s.items() if u>=235}
assert Counter(len(q) for k,q in sur)=={5:47,6:204} and Counter(sur.values())=={235:106,236:70,237:31,238:30,239:7,240:7}
assert all((w,n) in [(3,231),(5,240),(6,240)] for w,n in maxima.items())
orr={};maxs={}
for ks,q,v,children in readrows('oracle.tsv'):
 k=int(ks);v=int(v); assert v==sum(map(int,children.rstrip(',').split(',')))
 assert (k,q) in sur and (k,q) not in orr and v<=sur[k,q];orr[k,q]=v
assert orr.keys()==sur.keys()
assert {(k,q):v for (k,q),v in orr.items() if v>=235}=={(130,'04005'):237,(130,'840651'):235}
als=readrows('aliases.tsv');assert len(als)==100 and {(k,q) for k,q in als}=={('130',f'{a}40{b}5') for a in range(10) for b in range(10)}
print('named partition filter at >=235:',counts, 'actual-reply refinement',dict(Counter(len(q) for k,q in sur)), 'above 234 after named oracle',{(k,q):v for (k,q),v in orr.items() if v>=235})
# Compare 15 price/support policies at their actual stated prior to the fixed-head support curve.
fan=json.loads((D/'cert/fan.json').read_text());assert len(fan)==15
physical_all=set()
lines={(203,11),(202,15),(196,19),(189,20),(128,21)}
for line in fan:
 a,h,L,U,j=line.split(maxsplit=4);a,h,L,U=map(int,(a,h,L,U));p=json.loads(j);assert p[:2]==[130,'840651'];z=literal(p,S,6,{4,7,8,9},a,h)
 x,y=(sum(v for t,v in z.items() if(len(t)==7)==flag) for flag in (False,True))
 assert a*x+h*y==L==U==max(a*m+h*n for m,n in lines)
 if all(v>0 for v in z.values()):physical_all.add((x,y))
assert {(202,15),(196,19),(189,20)}<=physical_all
nd={}
for a,h,L,U,*_ in readrows('noerror.tsv'):
 a,h,L,U=map(int,(a,h,L,U));assert L==U;nd[a,h]=U
assert all(i in nd and nd[i]==j for i,j in { (1,0):202,(4,1):823,(0,1):20,(1,61):1409 }.items())
print('fixed older 840651 all-name positive price over lambda >=0: max(1-4lambda,0,lambda-61)')
print('R69: only one real width/partition class attains 237; runners-up (unrestricted other classes) exactly 234 via older real 840651.')
print('Proof scope: 66-name subboard, NOT its 276-name parent optimum or a new global upper. Native lower candidate +3 only.')
