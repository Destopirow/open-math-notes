from array import array
from pathlib import Path
a=[array('i') for _ in range(4)]
for i in range(4):a[i].frombytes(Path('output/complex%d.bin'%(i+1)).read_bytes())
out=array('i')
for k in range(0,len(a[0]),3):
 w=next((v for v in a if v[k]),a[0]);out.extend(w[k:k+3])
Path('output/complex5.bin').write_bytes(out.tobytes())
