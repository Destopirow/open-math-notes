from pathlib import Path as P
from fractions import Fraction as F
from collections import Counter
import json
D=[l.split() for l in P('work/price.tsv').read_text().splitlines()]
assert len(D)==396 and len({(r[0],r[1])for r in D})==len(D) and all(len(r)==75 for r in D)
rows=[]
for e in range(36):
 lo=max(int(r[3+e]) for r in D); hi=max(int(r[39+e])for r in D);v=35 if e<13 else 37 if e<24 else 38 if e<26 else 43
 assert lo==hi==v
 rows.append(dict(cost_numerator=585+e,whole_positive=330+v,hard_positive=v))
 assert 330+v<=365+F(4*e,13)
assert F(365)+F(4*36,13)>375
assert P('work/roots.tsv').read_text().splitlines()[-2:]==['h_candidate 139 25046 47','h_cost 47 1']
assert P('work/roots.tsv').read_text().splitlines()[0]=='survivor 127 130 4860 138 47 129:47:139,25046'
assert 'summary 127 7 1 185 7' in P('work/roots.tsv').read_text()
assert [l.split()[:5] for l in P('work/clean.tsv').read_text().splitlines()]==[['4095','12','11','7','10'],['4132248','12','12','1','12']]
tickets=json.loads(P('work/tickets87.json').read_text());assert [(p['cost'],p['pos']) for p in tickets]==[(585,365),(598,367),(609,368),(611,373)]
P('work/frontier.json').write_text(json.dumps(rows,separators=(',',':'))+'\n')
print('36 budget-specific exact extrema, 396 distinct eligible third partitions, 4 whole policies. Endpoints attain slope 4/13. Higher-cost unbounded support covered by cardinality ceiling 375.')
