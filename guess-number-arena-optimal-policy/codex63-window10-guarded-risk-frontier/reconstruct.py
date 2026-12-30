"""Recover the exact B10 source from this public delta and the prior public B9 source."""
from pathlib import Path
import base64,hashlib,json,sys,tarfile,io
root=Path(__file__).resolve().parent
sha=lambda b:hashlib.sha256(b).hexdigest()
meta=json.loads((root/'INDEX.json').read_text())
parent=json.loads((root/'PARENT-FILES.json').read_text())
if len(sys.argv)!=3: raise SystemExit('Usage: python reconstruct.py <extracted B9 source directory> <new empty B10 destination>')
src=Path(sys.argv[1]);dest=Path(sys.argv[2]);dest.mkdir(parents=True,exist_ok=True)
assert not any(dest.iterdir()),'destination must be empty'
parts=[]
for f in meta['parts']:
 b=base64.b64decode((root/f['path']).read_bytes())
 assert len(b)==f['bytes'] and sha(b)==f['sha256']
 parts.append(b)
archive=b''.join(parts)
assert len(archive)==meta['bytes'] and sha(archive)==meta['sha256']
with tarfile.open(fileobj=io.BytesIO(archive),mode='r:xz') as tar:
 for m in tar:
  assert m.isfile() and Path(m.name).name==m.name and not (dest/m.name).exists()
  (dest/m.name).write_bytes(tar.extractfile(m).read())
for name,f in parent.items():
 assert Path(name).name==name and Path(f['parent_name']).name==f['parent_name']
 b=(src/f['parent_name']).read_bytes();assert sha(b)==f['sha256'],name
 assert not (dest/name).exists()
 (dest/name).write_bytes(b)
manifest=(dest/'MANIFEST.sha256').read_bytes();assert sha(manifest)==meta['manifest_sha256']
files=dict((f,h) for h,f in (s.split('  ',1) for s in manifest.decode().splitlines()))
assert len(files)==189 and set(files)|{'MANIFEST.sha256'}=={x.name for x in dest.iterdir()}
for f,h in files.items():assert sha((dest/f).read_bytes())==h,f
print('exact B10 source recovered, 189 manifest entries verified')
