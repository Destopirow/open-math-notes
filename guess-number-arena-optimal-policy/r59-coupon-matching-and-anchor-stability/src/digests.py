from pathlib import Path
import hashlib,sys
p=Path(sys.argv[1]);fs=[]
for j in (p/'batch.list').read_text().split():
 for ext in 'in bound hh fresh upper G R width5 paidparent pp threshold peG peR prG prR pth teG teR trG trR sub sel subG subR cap tight'.split():
  f=p/(j+'.'+ext)
  if f.is_file():fs.append(f)
for f in 'A.aliases B.aliases A.templates B.templates A.retimed.json B.retimed.json retiming.json B0.parent B1.parent anchors.tsv cover.tsv repair.tsv padding.tsv ranges.json best.json seeds.json envelopes.json'.split():fs.append(p/f)
for f in sorted(fs):print(hashlib.sha256(f.read_bytes()).hexdigest(),f.name,sep='  ')
