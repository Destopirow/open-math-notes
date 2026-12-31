#!/usr/bin/env python3
"""Compare POSIX replay to the exact frozen source, allowing only line ending changes."""
import hashlib,json,sys
from pathlib import Path
original,replay=map(Path,sys.argv[1:3])
m=(original/'MANIFEST.sha256').read_text().splitlines()
expected={n:h for h,n in (line.split('  ',1) for line in m)}
expected['MANIFEST.sha256']=hashlib.sha256((original/'MANIFEST.sha256').read_bytes()).hexdigest()
sha=lambda x:hashlib.sha256(x).hexdigest()
norm=lambda x:x.replace(b'\r\n',b'\n')
result={'raw_equal':[],'newline_only':[],'different':[]}
for n,h in sorted(expected.items()):
    a,b=(original/n).read_bytes(),(replay/n).read_bytes()
    assert sha(a)==h
    if a==b: result['raw_equal'].append(n)
    elif norm(a)==norm(b): result['newline_only'].append(n)
    else: result['different'].append(n)
print(json.dumps(result,indent=2))
assert not result['different']
