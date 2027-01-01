import base64,hashlib,json
from pathlib import Path
base=Path(__file__).resolve().parent
idx=json.loads((base/'INDEX.json').read_text());pieces=[]
for part in idx['parts']:
 b=(base/part['file']).read_bytes();assert hashlib.sha256(b).hexdigest()==part['sha256_text'];s=b.strip();assert len(s)==part['length'];pieces.append(s)
r=base64.b64decode(b''.join(pieces),validate=True);assert len(r)==idx['bytes'] and hashlib.sha256(r).hexdigest()==idx['sha256'];out=base/idx['archive'];out.write_bytes(r);print(out.name,len(r),idx['sha256'])
