from pathlib import Path
import json,hashlib,zipfile
p=Path(__file__).resolve().parent/'archive';x=json.loads((p/'INDEX.json').read_text());out=p.parent/x['filename']
assert not out.exists()
with out.open('xb') as f:
 for q in x['parts']:
  b=(p/q['name']).read_bytes();assert len(b)==q['size'] and hashlib.sha256(b).hexdigest()==q['sha256'];f.write(b)
assert out.stat().st_size==x['size'] and hashlib.sha256(out.read_bytes()).hexdigest()==x['sha256']
with zipfile.ZipFile(out) as z:
 assert len(z.namelist())==len(set(z.namelist()))==113 and z.testzip() is None
 manifest=z.read('research/frozen/codex63-local-B7-20261230/MANIFEST.sha256').decode()
 for line in manifest.splitlines():
  digest,name=line.split('  ',1);assert hashlib.sha256(z.read('research/frozen/codex63-local-B7-20261230/'+name)).hexdigest()==digest
print(out,x['sha256'])
