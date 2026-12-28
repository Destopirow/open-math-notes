from pathlib import Path
import hashlib,json
p=Path(__file__).resolve().parent
m=json.loads((p/'MANIFEST.json').read_bytes())['files']
for row in m:
 n,z,h,s=row; b=(p/n).read_bytes();assert len(b)==z and hashlib.sha256(b).hexdigest()==s and hashlib.sha1(b'blob '+str(z).encode()+b'\0'+b).hexdigest()==h,n
print('PASS',len(m),'manifest rows')
