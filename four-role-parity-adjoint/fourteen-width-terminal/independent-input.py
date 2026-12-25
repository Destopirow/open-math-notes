import json, pathlib
from collections import Counter
J=lambda x:json.load(open(x))
G=J('shapes14.json')
A=J('../cut14-fine-coarse-pair-transfer/atlas.json')
assert G==[v for n,v in A] and len(G)==582
# independently audited exact catalogue coverage is in num15-audit/independent-decode.cjs.
P=J('parents13.json'); assert P==J('../all-profile-cut13-singleton/rank8-13.json')
S=J('secondary.json'); F={(i,j):v for i,j,v in S['floating']}; R={(i,j,h):v for i,j,h,v in S['rooted']}
assert len(F)==len(S['floating']) and len(R)==len(S['rooted'])
abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
lines=sum([pathlib.Path(x).read_text().splitlines() for x in J('chart-parts.json')],[])
assert len(lines)==len(G)
print(len(G))
for i,(v,line) in enumerate(zip(G,lines)):
    print(*v)
    p=0
    for j in range(32):
        n=abc.index(line[p]);p+=1;x=[]
        for _ in range(n):
            a,b,c=map(abc.index,line[p:p+3]);p+=3;x.append(4096*a+64*b+c)
        y=F.pop((i,j),[])
        z=[(h, R.pop((i,j,h))) for h in range(256) if (i,j,h) in R]
        print(len(x),*x,len(y),*y,len(z),*(v for t in z for v in t))
    assert p==len(line)
assert not F and not R
