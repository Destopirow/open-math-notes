import json,collections,math,pathlib,hashlib
from pathlib import Path
B3=Path('../codex63-local-B3-20261229')
def loadrows(fn):
    return [s.split() for s in (B3/fn).read_text(encoding='utf-8').splitlines()]
T={int(s[0]):s[8:] for s in loadrows('parents.txt')}
D=[json.loads(t) for t in (B3/'ledger.jsonl').read_text().splitlines()]
def table(fn):
    return {int(s[0]):list(map(int,s[1:])) for s in loadrows(fn+'.txt')}
G=table('green');F=table('fresh');R=table('deep')
def weight(t):return math.factorial(9-len(t))
def gaps():
    for k in ('F','R','G','FR','RG','FG'):
        v=[r for r in D if r['active']==k]
        x='FYLRG'.index(k[0]);a=[(r['upper']-r['lower'])*r['ct_min'] for r in v]
        b=[max(0,r['upper']-max([r['lower']]+[y for i,y in enumerate(r['new_FYLRG']) if i!=x]))*r['ct_min'] for r in v]
        print(k,len(v),sum(a),sum(b))
        for h,r in sorted(zip(a,v),key=lambda p:-p[0])[:3]:
            j=r['J'];print(j,h,r['size'],r['weight'],r['lower'],r['upper'],r['new_FYLRG'],F[j][:11],R[j][3:5],G[j][3:5])
if __name__=='__main__':gaps()
