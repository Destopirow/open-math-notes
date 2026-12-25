import json
from pathlib import Path
p=json.load(open('parents15.json')); a=json.load(open('atlas16.json'));e=json.load(open('coverage.json'));r=json.load(open('root-cases.json'))
print(len(p),len(a),len(e),len(r))
for l in p+a+e: print(*l)
for g,s,v in r:
 print(g,s,len(v),*(x for row in v for x in row))
for f in json.load(open('manifest.json')):
 print(Path(f).read_text().strip())
