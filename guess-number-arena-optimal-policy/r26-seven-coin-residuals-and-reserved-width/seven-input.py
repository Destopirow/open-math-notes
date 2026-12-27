from pathlib import Path
import json
p=Path(__file__).resolve().parent; xs=json.loads((p/'records/next-seven.json').read_text())
for x in xs:
 c=sorted(s for v in x['cells'].values() for s in v)
 o,q,k=x['root']
 (p/f"seven-{len(c)}.txt").write_text(f'{len(c)} {x["M"]} {o} {q} {k}\n'+' '.join(c)+'\n')
