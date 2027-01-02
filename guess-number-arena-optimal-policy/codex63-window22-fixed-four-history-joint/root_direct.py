from itertools import permutations, product
from collections import defaultdict, Counter

def signature(word, target):
    # Literal count of all contiguous matching substrings, by length.
    return tuple(sum(word[i:i+l] in target for i in range(len(word)-l+1)) for l in range(2,len(word)+1))

def case(k,word,expect):
    names=tuple(map(str,range(k))); size=Counter(); prefix=defaultdict(set)
    for perm in permutations(names):
        t=''.join(perm); r=signature(word,t); size[r]+=1; prefix[t[:3]].add(r)
    gain={r:3 for r in size}
    for w in product(names+('9',),repeat=3):
        for s in (1,2):
            bins=defaultdict(set)
            for h, rs in prefix.items():
                a=sum(h[i]==w[i] for i in range(s)); b=sum(h[i]==w[i] for i in range(s,3)); bins[a,b].update(rs)
            bins_per_reply=Counter(r for v in bins.values() for r in v)
            for r,v in bins_per_reply.items():gain[r]=max(gain[r],v)
    cap=sum(max(2,min(v,gain[r])) for r,v in size.items())
    print(k,word,'rank',len(size),'paid-cap',cap,'expected',expect,flush=True)
    assert cap==expect
for a in [(7,'012345012',112),(8,'012345601',141),(9,'012345601',161)]:case(*a)
print('literal direct paid-R witness checks OK')
