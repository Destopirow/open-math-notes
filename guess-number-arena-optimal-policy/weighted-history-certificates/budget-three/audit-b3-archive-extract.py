"""Independent target-only archive branch replay. Python 3 standard library; no entrant imports."""
import base64
import hashlib
import itertools
import json
import lzma
import re
import sys
from urllib.parse import quote
from urllib.request import urlopen

COMMIT = "c017a0d7f6a4fbc340f41c781b0493842b762b58"
ENTRY = "contest/选手程序及报告/solution-6.3A.py"
URL = "https://raw.githubusercontent.com/Yuritnos/guess-number-arena/" + COMMIT + "/" + quote(ENTRY)
SIZE = 5_519_686
SHA = "fd722769bd86239414cf1026b20a2ae0a39762a548e9c3f6cbb9db6043506c9c"
GOALS = {
    208459: (3, 1012, ["4653801","4653802","4653809","465380127","465380217","465380712","465380721"],
             [378000,151640,56792,12029,288,66,7]),
    365944: (3, 992, ["5608431","5608432","5608439","560841723","560841732","560842731","560843127","560847213"],
             [378000,151640,56792,2834,246,8])
}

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

def main():
    if len(sys.argv)>1 and sys.argv[1]=="--stdin":
        source=sys.stdin.buffer.read(SIZE+1)
    else:
        with urlopen(URL,timeout=12) as f:source=f.read(SIZE+1)
    tree=decode_data(source)
    for goal,(want_b,want_mask,want_words,want_counts) in GOALS.items():
        words = ("".join(t) for k in range(10)
                 for t in itertools.permutations("0123456789".replace(str(k),""),k))
        b,mask=10,0
        counts=[]
        for lo,tag,q,h,nxt in descent(tree,goal):
            words=[s for s in words if key(tag,q,s)==h]
            flag=1<<len(q)
            b=max(0,b-1-int(bool(mask&flag)));mask|=flag
            counts.append(len(words))
        assert (b,mask,words)==(want_b,want_mask,want_words)
        if want_counts is not None:
            assert counts==want_counts
        print(json.dumps({"offset":goal,"balance":b,"mask":mask,"posterior":words,
                          "lineage_candidate_counts":counts}))

if __name__=="__main__":
    main()
