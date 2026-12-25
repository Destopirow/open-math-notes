import json,collections as C
A=json.load(open('pairs.json'));D=json.load(open('results.json'));P=json.load(open('previous-pairs.json'))
a=dict(A);assert len(a)==632 and len(P)==384 and all(a[k]==v for k,v in P)
expected={k:v[1:] for k,v in A};found={}
for l in open('register-log.txt'):
 m,i,j,*v=map(int,l.split());k=f'{"mixed" if m else "pure"}/{i}/{j}';assert expected.pop(k)==v,(k,v);found[k]=v
assert not expected
for l in open('register-progress.txt'):
 if l.startswith('kind '):
  a=l.split();kind='mixed' if a[1]=='1' else 'pure';r=D[kind];assert [int(a[i]) for i in (3,5,7,9)]==[r[k] for k in ('pairs','withCommon','common','placements')];assert list(map(int,a[13:]))==r['hist'];print(kind,'all counts and complete overlap histogram match')
profiles=json.load(open('profile-jobs.json'))
for P0 in (13,16):
 for k in ('pure','mixed'):
  p=profiles[f'{k}/{P0}'];r=D['profile'+str(P0)][k];rows,hrows,triples,scalars=p['counts'];j=p['jobs'];vs=[found[f'{kind}/{i}/{l}'] for kind,i,l in j];actual=[rows,scalars,hrows,triples,len(vs),sum(v[0]>0 for v in vs),sum(v[1] for v in vs),min(v[2] for v in vs)];expect=[r[x] for x in ('rows','scalars','histRows','triples','pairs','commonPairs','placements','overlapMin')];assert expect==actual,(k,P0,expect,actual);print('profile',P0,k,actual)
print('632 registrations exact; 384 prior unchanged, 248 independently new, all nonzero actual overlap')
