#!/usr/bin/env python3
"""Reconstruct exact B11 source from a reconstructed B10 directory and the public delta."""
import base64, hashlib, io, json, sys, zipfile
from pathlib import Path
here = Path(__file__).resolve().parent
idx = json.loads((here/'INDEX.json').read_text())
parents = json.loads((here/'PARENT-FILES.json').read_text())
def sha(x): return hashlib.sha256(x).hexdigest()
def manifest(data):
    out={}
    for row in data.decode().splitlines():
        h,n=row.split('  ',1)
        assert n not in out and Path(n).name==n
        out[n]=h
    return out
parent, dest = map(Path,sys.argv[1:3])
assert parent.is_dir() and not dest.exists()
assert sha((parent/'MANIFEST.sha256').read_bytes())==idx['parent_manifest_sha256']
pm=manifest((parent/'MANIFEST.sha256').read_bytes())
data={}
assert len(parents)==idx['parent_files']
for n,h in parents.items():
    assert Path(n).name==n and pm[n]==h
    data[n]=(parent/n).read_bytes()
    assert sha(data[n])==h
delta=b''
for part in idx['parts']:
    raw=base64.b64decode((here/part['path']).read_text())
    assert len(raw)==part['size_bytes'] and sha(raw)==part['raw_sha256']
    delta+=raw
assert len(delta)==idx['delta_size_bytes'] and sha(delta)==idx['delta_sha256']
with zipfile.ZipFile(io.BytesIO(delta)) as z:
    assert len(z.infolist())==idx['delta_files']
    for entry in z.infolist():
        n=entry.filename
        assert Path(n).name==n and n not in data and not entry.is_dir()
        data[n]=z.read(entry)
m=data['MANIFEST.sha256']
assert sha(m)==idx['final_manifest_sha256']
mf=manifest(m)
assert len(mf)==idx['final_manifest_entries'] and set(data)==set(mf)|{'MANIFEST.sha256'}
assert all(sha(data[n])==h for n,h in mf.items())
dest.mkdir(parents=True)
for n,b in data.items(): (dest/n).write_bytes(b)
print(f'Verified {len(parents)} inherited + {idx["delta_files"]} delta files; {len(mf)} manifest entries.')
