from pathlib import Path
import base64,hashlib
here=Path(__file__).resolve().parent
b=base64.b64decode(''.join((here/('B21-%02d.b64'%i)).read_text().strip() for i in range(5)),validate=True)
assert len(b)==61289 and hashlib.sha256(b).hexdigest()=='88f8cf7c612a1408a8be02d435ba3277b0eac76e4294f4789632fae5f2444798'
(here/'B21-PUBLIC.zip').write_bytes(b)
print('PASS B21 public archive')
