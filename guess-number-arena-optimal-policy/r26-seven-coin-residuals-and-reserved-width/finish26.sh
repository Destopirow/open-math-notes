#!/bin/bash
set -eu
D=$(cd "$(dirname "$0")"&&pwd);export D
python - <<'PY'
import json,os,pathlib
p=pathlib.Path(os.environ['D']);d=p/'records';G=[g for n in ['hosts.json','hosts37.json']for g in json.loads((p/n).read_bytes())];xs=sorted(g['j']for g in G if all((d/f"{s}-{g['j']}.json").exists()for s in ['paid','agenda','front','width']));(d/'closed-class-ids.json').write_text(json.dumps(xs)+'\n');print('LOCKED',xs)
PY
python "$D/firm-front.py" --missing-only --only-closed
python "$D/reserve-stitch.py"
python "$D/native7.py" >"$D/logs/final-seven.out"
python "$D/sibling-native.py"
python "$D/certify.py"
python "$D/tax-price.py"
python "$D/orbits.py" >"$D/logs/final-orbits.out"
python "$D/regression37.py"
PARTIAL=1 node "$D/sites4.cjs"
python "$D/shell-native.py"
python - <<'PY'
import json,os,pathlib
r=pathlib.Path(os.environ['D'])/'records';get=lambda z:json.loads((r/z).read_bytes());e=get('partial-actual-four.json');q=get('active-four.json');a={(x['j'],tuple(sorted(x['C']))):x for x in q if x['exact']};assert len(a)==len(e)
for z in e:
 k=(z['j'],tuple(sorted(z['C'])));assert all(a[k][p]==z[p]for p in ['signed','plan','M','v','transcript'])
PY
python "$D/research-cut.py"
python "$D/categorical.py"
python "$D/union26.py"
python "$D/summarize26.py"
python "$D/write26.py"
python "$D/check-package.py"
