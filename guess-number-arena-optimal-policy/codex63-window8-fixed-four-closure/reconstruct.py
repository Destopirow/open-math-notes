from pathlib import Path
import hashlib
p=Path(__file__).resolve().parent
parts=sorted((p/'parts').glob('part-*.bin'))
assert len(parts)==14
b=b''.join(x.read_bytes() for x in parts)
assert len(b)==2145576 and hashlib.sha256(b).hexdigest()=='b75edee691b345bc9e7da67d553984dcee7c86c196f63cd03eddf4427756c589'
with (p/'B8-SOURCE.tar.xz').open('xb') as f: f.write(b)
print('B8-SOURCE.tar.xz verified')
