"""Independent direct support-set verification of every JSON witness, without candidate search."""
from itertools import combinations
import sys,json,collections,math
from pathlib import Path
p=Path(sys.argv[1])
support=[frozenset(s) for n in range(10) for s in combinations([i for i in range(10) if i!=n],n)]
ms=json.loads((p/'yellow-menus.json').read_text());pw=json.loads((p/'yellow-piecewise.json').read_text())
rows=[list(map(int,r.split())) for r in (p/'menu-independent.txt').read_text().splitlines()]
for a,r in zip(ms,rows,strict=True):
 w=a['width'];ds=pw[str(w)];assert [w,a['spellings'],a['multiplicity_vectors'],a['unlabeled_root_partitions'],a['histogram_signatures'],len(ds)]==r[:-1]
 assert len(ds)==len(a['pairs']) and ds==[x for x in ds if sum(x['left'])==w==sum(x['right'])]
 for x,y in zip(a['pairs'],ds,strict=True):
  assert x['left']==y['left'] and x['right']==y['right']; A,B=map(lambda v:collections.defaultdict(set),[0,0])
  for s in support:
   A[sum(x['left'][j] for j in s)].add(s);B[sum(x['right'][j] for j in s)].add(s)
  assert len(A)==len(B)==len(y['maps']) and {r['reply'] for r in y['maps']}==set(A) and {r['other_reply'] for r in y['maps']}==set(B)
  for z in y['maps']:
   t=list(map(int,z['image_of_0123456789']));assert sorted(t)==list(range(10))
   assert {frozenset(t[j] for j in u) for u in A[z['reply']]}==B[z['other_reply']]
for f in ['opening-atlas.json','atlas.json','top-atlas.json']:
 d=json.loads((p/f).read_text());assert all(x['exact'] and x['lower']==x['full_upper'] for x in d.values())
assert len(support)==512 and sum(x[1] for x in rows)==1111111110
print('all-width independent counts, eight reply-map ties and all listed group bounds checked')
