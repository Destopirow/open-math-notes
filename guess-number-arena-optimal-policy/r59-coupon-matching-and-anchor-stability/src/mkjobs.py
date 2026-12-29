from pathlib import Path
import sys
p=Path(sys.argv[1])
for k in (p/'batch.list').read_text().split():
 f=(p/(k+'.in')).read_text().split();v=int((p/(k+'.lo')).read_text().split()[3]);f[3]=str(v)
 (p/(k+'.bound')).write_text(' '.join(f)+'\n')
