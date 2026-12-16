"""Replay one archive branch and prove it is disjoint from every public 406 patch.
Python 3 standard library only. No entrant imports or execution."""
import base64
import hashlib
import itertools
import json
import lzma
import sys
from urllib.parse import quote
from urllib.request import urlopen
from math import factorial

COMMIT = "c017a0d7f6a4fbc340f41c781b0493842b762b58"
ENTRY = "contest/选手程序及报告/solution-6.3A.py"
URL = "https://raw.githubusercontent.com/Yuritnos/guess-number-arena/" + COMMIT + "/" + quote(ENTRY)
SIZE = 5_519_686
SHA = "fd722769bd86239414cf1026b20a2ae0a39762a548e9c3f6cbb9db6043506c9c"
PACK = "7b53721f37a131e203cb0f556bd33701feb72dc6"
PATCH_URL = "https://raw.githubusercontent.com/Destopirow/open-math-notes/" + PACK + "/guess-number-arena-optimal-policy/r-endgame-patches.json"
PATCH_BLOB = "0b40c2a658cd3a90ba9c08071242364ca50abfbf"
GOAL = 417932
EXPECT = ["5803614","5803624","5803694","580361247","580361427","580361724","580361742","580362147","580362417","580362714","580362741","580367124","580367142","580367214","580367241","580367412","580367421"]

def decode_data(source):
    if len(source) != SIZE or hashlib.sha256(source).hexdigest() != SHA:
        raise ValueError("archive source failed pinned byte fingerprint")
    marker = b'_TREE = decompress(b64decode(b"""\n'
    _, found, payload = source.partition(marker)
    if not found:
        raise ValueError("missing fixed literal")
    payload, found, end = payload.partition(b'"""))')
    if not found or end.strip():
        raise ValueError("unexpected literal terminator")
    compressed = base64.b64decode(b"".join(payload.split()), validate=True)
    xz = lzma.LZMADecompressor(format=lzma.FORMAT_XZ, memlimit=64 << 20)
    tree = xz.decompress(compressed,max_length=64 << 20)
    if not xz.eof or xz.unused_data or len(tree) != 7_221_932:
        raise ValueError("unexpected bounded tree payload")
    return tree

def descent(tree,goal):
    lo,hi=0,len(tree)
    record=[]
    while lo!=goal:
        assert lo<goal<hi and len(record)<32
        tag=tree[lo]
        assert 128<=tag<=139 and lo+5<hi
        raw=str(int.from_bytes(tree[lo+1:lo+5],"big"))
        assert raw[0]=="1" and 2<=len(raw)<=10
        q=raw[1:]
        p=lo+5
        choice=None
        while p<hi:
            key,n=tree[p:p+2]
            p+=2
            if not n:
                n=int.from_bytes(tree[p:p+4],"big")
                p+=4
            assert n>0 and p+n<=hi
            if p<=goal<p+n:
                assert choice is None
                choice=(p,p+n,key)
            p+=n
        assert p==hi and choice is not None
        nxt,hij,key=choice
        record.append((lo,tag,q,key,nxt))
        lo,hi=nxt,hij
    return record

def key(tag,q,s):
    if tag<=136:
        cut=tag-128
        flags=[int(a==b) for a,b in zip(q,s)]
        if not cut:
            assert len(q)==1
            return sum(flags)
        assert 1<=cut<len(q)
        return 10*sum(flags[:cut])+sum(flags[cut:])
    if tag==137:
        return sum(x in s for x in q)
    if tag==138:
        dp=[0]*(len(s)+1)
        for x in q:
            a=[0]
            for j,y in enumerate(s):
                a.append(dp[j]+1 if x==y else max(a[-1],dp[j+1]))
            dp=a
        return dp[-1]
    # Each maximal run of d successful query digrams contributes one code
    # of d one-bits preceded by a zero. Sort the runs longest first.
    edges={s[i:i+2] for i in range(len(s)-1)}
    run=0
    runs=[]
    for i in range(len(q)-1):
        if q[i:i+2] in edges:
            run+=1
        elif run:
            runs.append(run);run=0
    if run:runs.append(run)
    out=0
    for d in sorted(runs,reverse=True):
        out=(out << (d+1)) | ((1<<d)-1)
    return out

def children(tree,lo,hi):
    p=lo+5
    seen=set()
    while p<hi:
        assert p+2<=hi
        h,n=tree[p:p+2]
        assert h not in seen
        seen.add(h)
        p+=2
        if not n:
            assert p+4<=hi
            n=int.from_bytes(tree[p:p+4],"big")
            p+=4
        assert n>0 and p+n<=hi
        yield h,p,p+n
        p+=n
    assert p==hi

def interval(target,tree):
    lo,hi=0,len(tree)
    while lo!=target:
        assert lo<target<hi and 128<=tree[lo]<=139
        matches=[(a,b) for _,a,b in children(tree,lo,hi) if a<=target<b]
        assert len(matches)==1
        lo,hi=matches[0]
    return lo,hi

def subtree(tree,secrets,lo,hi,C,b,used):
    tag=tree[lo]
    if tag<128:
        assert hi-lo==3
        label=secrets[int.from_bytes(tree[lo:hi],"big")]
        return sum(factorial(9-len(s))*(b if s==label else -1) for s in C)
    assert 128<=tag<=139
    intword=str(int.from_bytes(tree[lo+1:lo+5],"big"))
    assert intword.startswith("1") and 2<=len(intword)<=10
    q=intword[1:]
    groups={}
    for s in C:
        groups.setdefault(key(tag,q,s),[]).append(s)
    flag=1<<len(q)
    rest=max(0,b-1-int(bool(used&flag)))
    v=sum(subtree(tree,secrets,a,z,groups.pop(h,()),rest,used|flag)
          for h,a,z in children(tree,lo,hi))
    assert not groups
    return v

def main():
    if len(sys.argv)>1 and sys.argv[1]=="--stdin":
        source=sys.stdin.buffer.read(SIZE+1)
    else:
        with urlopen(URL,timeout=20) as f:source=f.read(SIZE+1)
    tree=decode_data(source)
    if len(sys.argv)>2:
        with open(sys.argv[2],"rb") as f: data=f.read(50001)
    else:
        with urlopen(PATCH_URL,timeout=20) as f:data=f.read(50001)
    assert len(data)<50001
    assert hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()==PATCH_BLOB
    pack=json.loads(data)
    assert (pack["archive_commit"],pack["archive_sha256"],pack["weighted_points"])==(COMMIT,SHA,15424439)
    paths=descent(tree,GOAL)
    D="0123456789"
    secrets=["".join(p) for k in range(10) for p in itertools.permutations(D.replace(str(k),""),k)]
    assert len(secrets)==986410
    C,b,H=secrets,10,0
    counts=[]
    for _,tag,q,h,_ in paths:
        C=[s for s in C if key(tag,q,s)==h]
        f=1<<len(q)
        b=max(0,b-1-int(bool(H&f)));H|=f
        counts.append(len(C))
    assert (C,b,H)==(EXPECT,6,960)
    lo,hi=interval(GOAL,tree)
    archived=subtree(tree,secrets,lo,hi,C,b,H)
    assert archived==78
    checks=sorted(interval(row[0],tree) for row in pack["replacements"])
    assert len(checks)==406
    assert all(a[1]<=b[0] for a,b in zip(checks,checks[1:]))
    assert all(right<=lo or hi<=left for left,right in checks)
    before=max((p for p in checks if p[1]<=lo),default=None)
    after=min((p for p in checks if hi<=p[0]),default=None)
    print(json.dumps({"interval":[lo,hi],"balance":b,"used":H,"ancestor_counts":counts,"archive_value":archived,
                      "public_patches":len(checks),"before":before,"after":after,
                      "prior_points":pack["weighted_points"],"improved_points":pack["weighted_points"]+79-archived}))

if __name__=="__main__":
    main()
