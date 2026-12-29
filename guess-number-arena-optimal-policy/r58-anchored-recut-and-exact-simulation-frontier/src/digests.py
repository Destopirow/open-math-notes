from pathlib import Path
import sys,hashlib
p=Path(sys.argv[1]);files=['B.census','B.green','B.indgreen','B.greenoffers','B.cross.json','B.anchors','B.prices','B.fibers','B.fiber-index.json','residuals.in','residuals.G','residuals.R','o0.tight','n1.tight','n1.actcap','o0.actcap','jobs.json']
for k in ['o','n']:
 for i in range(5):
  n=k+str(i);files.append(n+'.in')
  if i!=4:files += [n+'.'+x for x in ['hh','fr','upper','G','R']]
for f in sorted(files):print(hashlib.sha256((p/f).read_bytes()).hexdigest(),f)
