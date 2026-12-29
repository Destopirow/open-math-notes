from pathlib import Path
import json,base64,gzip,hashlib,collections
def pinned(folder,pattern):
    D=Path('pins')/folder
    for meta in D.glob('meta-*.json'):
        for name,h,c,nl in json.loads(meta.read_text())['names']:
            if not name.startswith(pattern):continue
            b=(D/name).read_text(encoding='utf-8').encode()
            if not nl:b=b.rstrip(b'\n')
            assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==h,name
            lines=[line for line in b.splitlines() if line]
            if name.endswith('.gz64'):
                lines=[l for e in lines for l in gzip.decompress(base64.b64decode(e)).splitlines() if l]
            assert len(lines)==c,(name,len(lines),c)
            yield from map(json.loads,lines)
def parents():
    Z=collections.defaultdict(list)
    for i,(typ,C,b,ref,rem) in pinned('r17','source'):
        if typ!='exchange':continue
        for k,(s,pi) in enumerate(ref):
            if not s.startswith('B:'):continue
            Z[int(s[2:])].append((i,k,C,pi,b[k]))
    return Z
