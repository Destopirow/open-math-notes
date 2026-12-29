"""One representative for each nonempty six-digit-support maximum-yellow family."""
from pathlib import Path
import itertools,sys
from collections import defaultdict
work=Path(sys.argv[1]);W=(work/'root.txt').read_text().splitlines();by=defaultdict(list)
for t in W:by[sum(1<<int(d) for d in t)].append(t)
for b in range(15):
 S=[6+i for i in range(4) if b>>i&1];S=sorted([*list(range(6-len(S))),*S]);m=sum(1<<i for i in S)
 names=sorted(t for u,ls in by.items() if (m&u)==m for t in ls)
 (work/('T%02d.txt'%b)).write_text(''.join(t+'\n' for t in names))
