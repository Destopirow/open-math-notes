from collections import Counter,defaultdict
from itertools import product,combinations
import json
S=[(t,int(w),int(y)) for t,w,y in map(str.split,open('work/world.txt'))]
invs={''.join(sorted(t)) for t,w,y in S};ordered=sorted(invs);signal=lambda q,t:sum(c in t for c in q)
assert len({signal('122',t) for t in invs})==4
# Green is the only width-two mode which might reach four outcomes; include all its spellings.
perfect=[]
for a,b in product('0123456789',repeat=2):
 d=defaultdict(set)
 for t,w,y in S:d[(a==t[0],b==t[1])].add(''.join(sorted(t)))
 if all(len(x)==1 for x in d.values()):perfect.append(a+b)
assert perfect==[]
res={'inventories':ordered,'Y122':[signal('122',t) for t in ordered],'inventory_identifying_green_width2':perfect};json.dump(res,open('work/short.json','w'),separators=(',',':'));print(res)
