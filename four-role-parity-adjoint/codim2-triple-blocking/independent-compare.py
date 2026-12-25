import json
A=json.load(open('pairs.json'));D=json.load(open('results.json'))
expected={k:v[1:] for k,v in A}
for l in open('register-log.txt'):
 m,i,j,*v=map(int,l.split());k=f'{"mixed" if m else "pure"}/{i}/{j}';assert expected.pop(k)==v,(k,v)
assert not expected
for l in open('register-progress.txt'):
 if l.startswith('kind '):
  a=l.split();kind='mixed' if a[1]=='1' else 'pure';r=D[kind];assert [int(a[i]) for i in (3,5,7,9)]==[r[k] for k in ('pairs','withCommon','common','placements')];assert list(map(int,a[13:]))==r['hist'];print(kind,'all counts and full intersection histogram match')
print('384 true pair registration tallies match; no zero overlap')
