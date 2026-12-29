import numpy as np,json,sys
from pathlib import Path
n=Path('cells.bin').stat().st_size//917;j=int(sys.argv[1]);l=json.loads(Path('layout.json').read_text());Path('layout.txt').write_text('\n'.join(' '.join(map(str,[len(x),*x])) for x in l))
for k in range(j):Path(f'work/batch{k}').write_text('\n'.join(str(i) for i in range(k,n,j)))
print(n)
