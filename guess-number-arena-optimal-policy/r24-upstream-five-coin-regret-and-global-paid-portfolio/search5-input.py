from pathlib import Path
import json
p=Path(__file__).parent;E=json.loads((p/'b5-origins.json').read_text())
with open(p/'search5.in','w') as o:
 for i,e in enumerate(E):
  if len(e[7])<=12:print(i,e[3],e[8],len(e[7]),*e[7],file=o)
