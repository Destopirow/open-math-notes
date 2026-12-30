import json, hashlib, zipfile, io, stat
from pathlib import Path
P=Path(__file__).resolve().parent
I=json.loads((P/'archive/INDEX.json').read_text())
parts=[]
for x in I['parts']:
    b=(P/'archive'/x['path']).read_bytes()
    assert len(b)==x['size'] and hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==x['sha']
    parts.append(b)
b=b''.join(parts)
assert len(b)==I['size'] and hashlib.sha256(b).hexdigest()==I['sha256']
with zipfile.ZipFile(io.BytesIO(b)) as z:
    names=z.namelist(); assert len(names)==len(set(names))==173
    prefix='research/frozen/codex63-local-B6-20261230-continuation/'
    assert all(n.startswith(prefix) for n in names)
    manifest=z.read(prefix+'MANIFEST.sha256'); assert hashlib.sha256(manifest).hexdigest()==I['manifestSha256']
    rows=[line.split(maxsplit=1) for line in manifest.decode().splitlines() if line.strip()]
    assert len(rows)==172
    for h,n in rows:
        n=n.strip().lstrip('*'); assert hashlib.sha256(z.read(prefix+n)).hexdigest()==h,n
    root=(P/'frozen').resolve(); assert not root.exists(), 'Use a new directory; do not overwrite prior work.'
    for n in names:
        info=z.getinfo(n); assert not stat.S_ISLNK(info.external_attr>>16)
        dest=(root/n.removeprefix(prefix)).resolve(); assert dest.is_relative_to(root) and dest!=root
    for n in names:
        dest=(root/n.removeprefix(prefix)).resolve(); dest.parent.mkdir(parents=True,exist_ok=True); dest.write_bytes(z.read(n))
print('PASS',len(parts),'parts',len(names),'ZIP entries; 172 manifest hashes')
