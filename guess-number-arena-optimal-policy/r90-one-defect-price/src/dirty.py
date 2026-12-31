import sys
from pathlib import Path as P
sys.path.insert(0,'prior88/src')
from play import *
for row in P('inputs/rough.tsv').read_text().splitlines():
 x=row.split();nums=[int(m,16)for m in x[4:7]];g=[v for i,v in enumerate(H)if (nums[i//64]>>(i%64))&1];assert len(g)==int(x[2]) and sum(z.w(v)for v in g)==int(x[3]);print(x[0],int(not pure(g)))
