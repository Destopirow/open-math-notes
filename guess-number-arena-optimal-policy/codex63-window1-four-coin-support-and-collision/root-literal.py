from pathlib import Path
from collections import defaultdict,Counter
from itertools import permutations,product
from math import factorial
import json,base64,gzip,hashlib
P=Path(__file__).parent
cases=json.loads((P/'s03-weighted-paid/atlas.json').read_text())
oldjson=json.loads((P/'s02-j930-native/native.json').read_text())
case930={'j':930,'M':1008,'old':31,'transcript':[[*a,y] for a,y,*_ in oldjson['trail']],'C':sorted(oldjson['proposal']['perName'])}
allcases=[case930]+cases
def reply(t,q):
    k,s,c=q
    assert k in 'GYRL' and len(k)==1 and 1<=len(s)<=9 and s.isascii() and s.isdigit()
    if k=='Y':return (sum(t.find(d)>=0 for d in s),)
    if k=='R':return tuple(sum(t.find(s[x:x+l])>=0 for x in range(len(s)-l+1)) for l in reversed(range(2,len(s)+1)))
    if k=='G':
        assert 0<c<len(s) if len(s)>1 else c==0
        same=[int(i<len(t) and t[i]==a) for i,a in enumerate(s)]
        return (sum(same[:c]),sum(same[c:])) if c else (sum(same),)
    assert k=='L' and c==0
    d=[[0]*(len(t)+1) for _ in range(len(s)+1)]
    for i in range(len(s)):
        for j in range(len(t)):
            d[i+1][j+1]=max(d[i+1][j],d[i][j+1],d[i][j]+int(s[i]==t[j]))
    return (d[-1][-1],)
def fee(b,used,q):
    w=len(q[1]);return max(0,b-(2 if w in used else 1)),used|{w}
def w(t):return factorial(9-len(t))
def partition(C,a):
    r=defaultdict(list)
    for t in C:r[reply(t,a)].append(t)
    return {k:sorted(v) for k,v in r.items()}
def signature(C):
    return tuple(sorted(C))
tree={};leafs=defaultdict(list)
for z in allcases:
    node=tree;b=10;used=set()
    for k,s,c,r in z['transcript']:
        a=(k,s,c)
        assert node.setdefault('q',a)==a
        b,used=fee(b,used,a)
        node=node.setdefault(tuple(r),{})
    assert b==4 and used==set(range(4,10)) and not node
    node['j']=z['j']
N=W=0
for k in range(10):
    for chars in permutations([str(d) for d in range(10) if d!=k],k):
        t=''.join(chars);N+=1;W+=w(t);a=tree
        while a and 'q' in a:a=a.get(reply(t,a['q']))
        if a:leafs[a['j']].append(t)
assert (N,W)==(986410,3628800)
for z in allcases:
    assert signature(leafs[z['j']])==signature(z['C'])
assert sum(map(len,leafs.values()))==len(set(sum(leafs.values(),[])))==801
print('ROOT_CENSUS',N,W,len(leafs),sum(map(len,leafs.values())),flush=True)
def zero(t,C,b,used):
    # Deterministic descending-length literal membership exhaustion, no wrong answer.
    for c in sorted(C,key=lambda x:(-len(x),x)):
        q=('L',c,0);b,used=fee(b,used,q)
        if reply(t,q)==(len(c),):
            assert t==c and b==0
            return 0
    raise AssertionError(t)
def settle(t,C,b,used,d):
    if d=='zero':return zero(t,C,b,used)
    assert d in C
    return (b if d==t else -1)*w(t)
def j930():
    C=leafs[930];used=set(range(4,10))
    for tag in ['proposal','priorFeasible']:
        x=oldjson[tag];g=partition(C,x['first']);b,m=fee(4,used,x['first']);res={}
        for y,S,a,s in x['branches']:
            S=sorted(S);assert S==g[tuple(y)]
            if a=='submit':
                assert len(S)==1;res[S[0]]=b
            else:
                b2,m2=fee(b,m,a)
                for B in partition(S,a).values():
                    for t in B:res[t]=b2 if len(B)==1 else zero(t,B,b2,m2)
            assert sum(res[t] for t in S)==s
        assert res==x['perName'] and sum(res.values())==x['score']
        print('ROOT_J930',tag,x['score'],Counter(res.values()),flush=True)
j930()
def verify_red(z):
    C=leafs[z['j']];assert z['prefix']==next(a['transcript'] for a in cases if a['j']==z['j'])
    b,m=fee(4,set(range(4,10)),z['first']);assert b==2
    g=partition(C,z['first']);out={}
    for y,S,a,d, *opt in z['branches']:
        S=sorted(S);assert S==g[tuple(y)]
        if a=='submit':
            for t in S:out[t]=settle(t,S,b,m,d)
            assert sum(out[t] for t in S)==opt[0]
        else:
            b2,m2=fee(b,m,a);assert b2==1
            gp=partition(S,a)
            for r,B,x,v in d:
                B=sorted(B);assert B==gp[tuple(r)]
                for t in B:out[t]=settle(t,B,b2,m2,x)
                assert sum(out[t] for t in B)==v
    assert out==z['gains'] and sum(out.values())==z['score']
    print('ROOT_RED',z['j'],z['score'],Counter(out.values()),flush=True)
for z in json.loads((P/'s04-red-blocks/witnesses.json').read_text()):verify_red(z)
C=leafs[4056];b,m=fee(4,set(range(4,10)),('G','490',2));assert b==3 and m==set(range(3,10))
out={}
for y,S in partition(C,('G','490',2)).items():
    a={(0,0):('R','091616435',0),(1,0):('G','691043529',4),(1,1):('G','690243519',1),(2,0):('R','021035120',0)}.get(y)
    if not a:
        for n in [1,2]:
            for x in product('0123456789',repeat=n):
                q=''.join(x)
                for k,c in [('Y',0),('R',0),('L',0),('G',int(n>1))]:
                    t=(k,q,c)
                    if len(partition(S,t))==len(S):
                        a=t;break
                if a:break
            if a:break
    assert a and len(partition(S,a))==len(S)
    b2,_=fee(b,m,a)
    for t in S:out[t]=w(t)*b2
    print('ROOT_J4056_BRANCH',y,len(S),a,b2,flush=True)
assert len(out)==36 and sum(out.values())==40 and Counter(out.values())=={1:32,2:4}
print('ROOT_J4056',sum(out.values()),Counter(out.values()),flush=True)
# Independent previous-branch ledger, decoding only inert data and validating every byte.
sha=lambda x:hashlib.sha256(x).hexdigest()
prior={}
for d in (P/'prior').iterdir():
    i=int(d.name[1:3]);idx=json.loads((d/'data-index.json').read_text())
    def load(f,h):
        x=(d/f).read_bytes();assert sha(x)==h;return x
    enc=b''.join(load(f,h).strip() for f,h in idx['chunks'])
    zipped=base64.b64decode(enc,validate=True);assert sha(zipped)==idx['gzip_sha256']
    raw=gzip.decompress(zipped);assert sha(raw)==idx['raw_sha256']
    rows=idx['items'][:]
    for f,h in idx.get('item_chunks',[]):rows.extend(json.loads(load(f,h)))
    cursor=0;data={}
    for name,n,git,h in rows:
        x=raw[cursor:cursor+n];cursor+=n
        assert sha(x)==h
        assert hashlib.sha1(b'blob '+str(n).encode()+b'\0'+x).hexdigest()==git
        if name.startswith('records/') and name.endswith('.json'):data[name[8:-5]]=json.loads(x)
    assert cursor==len(raw)
    prior[i]=data
    print('ROOT_PRIOR_PACK',i,len(rows),len(raw),flush=True)
checks={24:['actual-four','true-prefix-program-final'],25:['partial-actual-four','six-witnesses'],26:['seven-native','sibling-native','active-four'],27:['new-seven'],28:['new-seven']}
for i,fs in checks.items():
    for f in fs:
        rows=prior[i][f];targets=set(t for row in rows for t in row['C'])
        overlap={j:len(targets.intersection(C)) for j,C in leafs.items() if targets.intersection(C)}
        assert overlap==({1896:37} if f=='active-four' else {})
        print('ROOT_COVER',i,f,len(rows),len(targets),overlap,flush=True)
atlas={z['j']:z for z in prior[26]['native-atlas']}
for z in allcases:
    a=atlas[z['j']]
    assert a['C']==z['C'] and a['old']==z['old'] and a['M']==z['M'] and a['transcript']==z['transcript']
olds={j:atlas[j]['old'] for j in (930,3988,4002,4056)}
assert olds=={930:31,3988:33,4002:37,4056:38}
assert prior[28]['joint']['globalBracket']==[15464908,21318993]
assert prior[28]['joint']['fixed']==[1200812,1260884]
assert sum(leafs[j] and len(leafs[j]) for j in olds)==145
print('ROOT_NATIVE_INCREMENT',olds,'=>', [32,34,38,40], 'net',5, 'global',15464913, 'fixed',1200817,flush=True)
