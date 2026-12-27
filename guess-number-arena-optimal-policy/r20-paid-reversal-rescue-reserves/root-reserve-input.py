import json,gzip,base64,pathlib
def read(prefix):
    out={}
    for f in sorted(pathlib.Path('.').glob(prefix+'-*.txt')):
        for l in f.read_text().splitlines():
            j,b=l.split()
            out[int(j)]=json.loads(gzip.decompress(base64.b64decode(b)))
    return out
t=read('joint'); b=read('pocket'); assert set(t)==set(b) and len(t)==271
with open('root-reserve.in','w') as f:
    print(len(t),file=f)
    for j,g in t.items():
        p=b[j]; assert len(p['cells'])==len(g['resp'])
        print(j,len(g['C']),g['m'],len(p['first']),len(p['cheap']),len(g['resp']),int(bool(p['stats'].get('hash'))),p['stats']['dict'],file=f)
        print(*g['C'],file=f);print(*g['P'],file=f)
        for q in p['first']+p['cheap']: print(*q,file=f)
        for x,y in zip(g['resp'],p['cells']):
            k,S,old,alt,caps,mul,ds,us,*_=x;assert [k,S]==y[:2]
            print(S,y[2]-1,old,alt,mul,*caps,*[-1 if v is None else v for v in ds],*us,file=f)
