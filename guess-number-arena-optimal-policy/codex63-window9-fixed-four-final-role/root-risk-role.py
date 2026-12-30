import json, math, itertools, pathlib, collections, hashlib, gzip, base64, csv
from fractions import Fraction
import runpy, sys
m=runpy.run_path(str(pathlib.Path(__file__).with_name('root-literal.py')))
p=m['p'];T=m['T'];replay=m['replay'];feedback=m['feedback']
read=lambda f:json.loads((p/f).read_text(encoding='utf8'))
lines=lambda f:[json.loads(x) for x in (p/f).read_text(encoding='utf8').splitlines()]
masses={t:math.factorial(9-len(t)) for t in T}
profile=read('profiles.json'); root=profile['root']; cells=profile['cells']
D=collections.defaultdict(list)
for t in T: D[feedback(root,t)].append(t)
assert {tuple(v) for v in D.values()}=={tuple(c['names']) for c in cells}
assert sum(c['score'] for c in cells)==106
for c in cells:
 for z in c['outcomes']:
  runs=replay(z['tree'],c['names'],coins=3,stock=888|128)
  assert [runs[t][2] for t in c['names']]==z['pay']
  assert sum(masses[t]*runs[t][2] for t in c['names'])==c['score']
pairs=read('risk.json')['zero_sum_pairs']; A,B,D,E='312645078','612745803','526041378','526047138'
vectors=set(); safe=[]; counter=collections.Counter()
for combo in itertools.product(*(c['outcomes'] for c in cells)):
 x={t:y for c,z in zip(cells,combo) for t,y in zip(c['names'],z['pay'])}
 v=tuple(x[t] for t in T); assert v not in vectors;vectors.add(v)
 assert sum(masses[t]*x[t] for t in T)==106 and all(x[a]+x[b]==0 for a,b in pairs)
 err=sum(masses[t] for t in T if x[t]<0);assert x[A]+2*x[B]==1 and 2*err>=4*x[B]+x[D]+x[E]
 if err==0:safe.append(x)
 counter.update([(sum(v<0 for v in x.values()),sum(v==0 for v in x.values()),err)])
assert len(vectors)==1260 and len(safe)==4
zero=set.intersection(*({t for t in T if x[t]==0} for x in safe))
assert zero==set(profile['safe_forced_zero']) and len(zero)==12
a,b=lines('lottery.jsonl'); v0={row[0]:row[2] for row in a['signed']};v1={row[0]:row[2] for row in b['signed']}
assert all(2*v0[t]+v1[t]==read('risk.json')['means_numerators'][t] for t in T)
Z={t for pair in pairs for t in pair}; assert all(2*v0[t]+v1[t]==0 for t in Z) and min(2*v0[t]+v1[t] for t in T if t not in Z)==1
assert sum(masses[t] for t in T if v1[t]<0)==3
trees=[lines('policies.jsonl')[0],*lines('first.jsonl')]; weights=[3,1,3]
means={t:sum(w*{x[0]:x[2] for x in z['signed']}[t]for w,z in zip(weights,trees))for t in T}
assert min(means.values())==3 and sum(masses[t]*means[t] for t in T)==738
assert all(4*means[t]==read('cover.json')['means_numerators'][t] for t in T)
price=read('price.json');assert sum(c[3] for c in price['cases'])==2204 and max(sum(c[:3]) for c in price['cases'])==10
C=list(csv.DictReader((p/'competition.tsv').open(),delimiter='\t'))
assert len(C)==41904 and all(int(c['old_low'])<=int(c['new_low'])<=int(c['new_high'])<=int(c['old_high']) for c in C)
assert max(int(c['new_high']) for c in C)==106 and [c['query'] for c in C if int(c['new_high'])==106]==[root]
assert sum(int(c['new_high'])>=105 for c in C)==2204
pins=pathlib.Path(sys.argv[2])
def pinned(r,prefix):
 for meta in (pins/r).glob('meta-*.json'):
  for name,sha,count,lf in json.loads(meta.read_text())['names']:
   if not name.startswith(prefix):continue
   raw=(pins/r/name).read_text(encoding='utf8').encode()
   if not lf:raw=raw.rstrip(b'\n')
   assert hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()==sha
   rows=raw.splitlines()
   if name.endswith('.gz64'):rows=[z for w in rows for z in gzip.decompress(base64.b64decode(w)).splitlines() if z]
   assert len(rows)==count
   yield from map(json.loads,rows)
native=[v for v in pinned('r17','native') if v[0]==2954]
assert len(native)==1 and native[0][1]==1778
edits=[(r,v) for r in range(11,18) for v in pinned('r'+str(r),'edits') if v[0]==2954]
assert not edits
src=[]
for i,(typ,C,b,refs,rem) in pinned('r17','source'):
 if typ=='exchange':
  for k,ref in enumerate(refs):
   if ref[0]=='B:1778': src.append((i,k,C,ref[1],b[k],rem))
assert len(src)==4
assert len({tuple(x[2]) for x in src})==1
assert list(src[0][2])==T or set(src[0][2])==set(T)
assert 2954 not in {x['f'] for x in lines('B7-ledger.jsonl')}|{r[0] for g in read('crosswalk.json') for r in g['items']}
result=dict(physical_profiles=sum(len(c['outcomes']) for c in cells),profiles_cells=len(cells),vectors=len(vectors),safe=len(safe),forced_zero=sorted(zero),risk_endpoint=[1,3],error_weight_endpoint=1,all_name_floor=[3,7],all_name_score=[738,7],price_cases=2204,price_upper=[5,3],competition=41904,native=native[0],no_edits=True,source_rows=[x[:2]+x[3:] for x in src],role_multiplicity='conservative 1; actual multiplicity not asserted')
out=pathlib.Path('root-risk-role.json');out.write_text(json.dumps(result,indent=2,ensure_ascii=False),encoding='utf8');print(json.dumps(result))



