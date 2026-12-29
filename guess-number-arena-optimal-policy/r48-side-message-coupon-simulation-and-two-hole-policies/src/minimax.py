from pathlib import Path
from itertools import combinations
import json,sys,subprocess
D=Path('work')
def read(f):
 ls=f.read_text().splitlines();A=[(int(z[2]),int(z[3])) for z in (x.split() for x in ls[2:])]; assert len(A)==16384
 return A
a=read(D/'channel.txt'); masks=[i for i in range(1,16383,2) if a[i][0]+a[16383^i][0]==10]; (D/'candidate-cuts.txt').write_text(''.join(str(g)+'\n' for g in masks)); print(masks)
