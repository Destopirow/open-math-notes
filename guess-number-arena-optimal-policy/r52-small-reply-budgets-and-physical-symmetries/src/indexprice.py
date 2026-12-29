from pathlib import Path
import numpy as np
from r50base import forms
a=np.fromfile('work/sur',np.int32).reshape(-1,1+9*181);assert sorted(a[:,0])==list(range(len(a)));a[:,0].argsort().astype(np.int32).tofile('work/offset.bin')
for w in range(5,8):Path(f'work/form{w}').write_text(''.join(' '.join(map(str,row))+'\n' for row in forms(w)[1]))
