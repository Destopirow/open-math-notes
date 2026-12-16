# Reproduce: curl -fsSL 'https://raw.githubusercontent.com/Yuritnos/guess-number-arena/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/%E9%80%89%E6%89%8B%E7%A8%8B%E5%BA%8F%E5%8F%8A%E6%8A%A5%E5%91%8A/solution-6.3A.py' | python audit-support-price-archive-root.py
# Data only: Python reads the archive bytes, never imports/executes them.
import base64, hashlib, json, lzma, re, sys
EXPECTED = 'fd722769bd86239414cf1026b20a2ae0a39762a548e9c3f6cbb9db6043506c9c'
src=sys.stdin.buffer.read(6000000)
assert len(src)==5519686 and hashlib.sha256(src).hexdigest()==EXPECTED
a=re.search(rb'(?m)^_TREE = decompress\(b64decode\(b"""\r?\n([A-Za-z0-9+/=\r\n]+)\r?\n"""\)\)\s*\Z',src)
assert a is not None
xz=base64.b64decode(b''.join(a.group(1).split()),validate=True)
decomp=lzma.LZMADecompressor(format=lzma.FORMAT_XZ,memlimit=64<<20)
t=decomp.decompress(xz,max_length=16<<20)
assert decomp.eof and not decomp.unused_data and len(t)==7221932
be=lambda start,end:int.from_bytes(t[start:end],'big')
assert t[0]==137 and str(be(1,5))=='1000344568'
p=5
roots={}
while p<len(t):
    assert p+2<=len(t)
    y=t[p]; n=t[p+1]; p+=2
    if n==0:
        assert p+4<=len(t);n=be(p,p+4);p+=4
    assert y<=9 and n>0 and y not in roots and p+n<=len(t)
    roots[y]=(p,p+n)
    p+=n
assert p==len(t) and set(roots)==set(range(10))
assert roots[8]==(2786674,4436194)
print(json.dumps(dict(src_sha256=EXPECTED,tree_sha256=hashlib.sha256(t).hexdigest(),size=len(t),root=['Y','000344568'],children=roots),sort_keys=True))
