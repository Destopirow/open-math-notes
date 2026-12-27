"""Independent, fast arithmetic reconstruction; run after unpack. Does not substitute for the physical trie/optimization."""
from pathlib import Path
from collections import Counter
import json,hashlib
p=Path(__file__).resolve().parent
r=lambda n:json.loads((p/n).read_bytes());d=lambda k:r('records/'+k+'.json')
H=r('hosts.json');s=d('summary');rows=d('actual-four');z=d('five-incumbent-final');Y=d('true-prefix-program-final');n=d('six-held')
assert len(H)==15 and len({o[0] for g in H for o in g['orig']})==16 and sum(g['ct'] for g in H)==22
assert len(rows)==22 and [len(x['C']) for x in rows]==[35]*22
A=sum(t['old'] for t in rows);B=sum(t['v'] for t in rows);U=sum(t['upper'] for t in rows);assert U-A==534 and [A,B,B-A,U-B,sum(t['old']<t['v'] for t in rows)]==s['actualB4']
assert len(Y)==187 and len({v for t in Y for v in t['C']})==1035 and all(set(v['C']).isdisjoint(t['C']) for v in Y for t in rows)
assert sum(t['signed'][0] for t in Y)==5929 and z['selectionBase'][3]==5565
assert s['fixed']==[1200760+B-A,1262583-(U-B)] and s['global']==[15464290+B-A+364,21318993] and s['residual']==[1300,695,61289]
assert n['original']==87 and n['reoptimizedHoldingFirst']==90 and sum(x['optimal'] for x in n['facts'])==90
T=d('portfolio-9480');assert T['p1']['score']==[42,34,0,0] and T['p2']['score']==[44,34,0,0] and [len(x['dict']) for x in [T['p1'],T['p2']]]==[1,2] and all(v['tot']==11000000000 for v in T['caps'])
for g in H:
 j=str(g['j']);a=d('agenda-'+j);f=d('front-'+j);w=d('width-'+j);v=d('paid-'+j);assert a['F']==f['global'][0] and a['paid']==v['r']['v'] and s['mass']==3628800
 assert [x['named'] for x in w['out']]==f['firsts'] and w['fullMask']==str(2**35-1) and w['last']==str(2**34)
 assert all(t['v']==a['F'] for t in rows if t['j']==g['j'])
print('STORED RECOMPOSITION PASS:',s['actualB4'],s['actualB5'],s['global'],s['fixed'])
