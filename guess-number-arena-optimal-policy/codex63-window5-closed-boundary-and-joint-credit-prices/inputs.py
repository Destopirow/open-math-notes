"""Freeze inherited B4 upper data per role. Only static inputs from the author packets."""
from pathlib import Path
from collections import Counter,defaultdict
import sys,json,hashlib,math
home=Path(__file__).resolve().parent
b3=home.parent/'codex63-local-B3-20261229'
b4=home.parent/'codex63-local-B4-20261229-checkpoint'
if not b4.is_dir():
    b3=home/'../../outputs/research/frozen'/b3.name
    b4=home/'../../outputs/research/frozen'/b4.name
def check(d):
    for line in (d/'MANIFEST.sha256').read_text().splitlines():
        h,p=line.split('  ',1)
        assert hashlib.sha256((d/p).read_bytes()).hexdigest()==h,p
def tab(p):return {int(w[0]):w[1:] for w in map(str.split,p.open())}
def mass(t):return math.factorial(9-len(t))
def rebuild():
    check(b3);check(b4)
    X=tab(b4/'states.txt');P=tab(b3/'parents.txt');R=tab(b4/'rim.txt');G=tab(b4/'grid.txt');B=tab(b4/'branch.txt')
    assert len(X)==404 and X.keys()==R.keys()==G.keys()==B.keys()
    roles=[];rows={};total=0
    for v in map(json.loads,(b3/'ledger.jsonl').open()):
        j=v['J'];y=X[j];assert j in P and P[j][7:]==y[13:]
        T=sorted(y[13:],key=lambda t:-mass(t));assert len(set(T))==len(T)==v['size']
        assert v['weight']==sum(mass(t) for t in T)
        z,a,l,r,g=v['new_FYLRG'];assert list(map(int,y[:7]))==[v['lower'],v['upper'],z,a,l,r,g]
        scores=[min(z,int(B[j][15])),a,l,min(r,int(R[j][2])),g if G[j][0]=='keep' else min(g,int(G[j][0]))]
        low=v['lower'];upper=min(v['upper'],max(low,*scores))
        assert low<upper and (v['ct_exact'] or v['ct_min']==1)
        total+=v['ct_min']*(v['upper']-upper)
        roles.append(dict(j=j,f=v['F'],ct=v['ct_min'],exact=v['ct_exact'],site=v['site'],address=v['address'],low=low,high=upper,before=scores))
        k=[int(t) for t in B[j][1:9]]
        rec=[j,low,upper,*scores,*k,*T]
        assert rows.setdefault(j,rec)==rec
    assert total==2102 and len(roles)==416 and len(set(v['f'] for v in roles))==416
    pref=[9398,9176,9215,9218,9399,9178,9401,9409,9448,9972,9189,9243,9414,10126,2002,882,24,168,7957,231,7481]
    js=list(dict.fromkeys(pref+list(X)));assert len(js)==404
    out=''.join(' '.join(map(str,rows[j]))+'\n' for j in js)
    return out,''.join(json.dumps(v,separators=(',',':'))+'\n' for v in roles)
if __name__=='__main__':
    for fn,s in zip(('roots.txt','roles.jsonl'),rebuild()):
        Path(fn).write_text(s,encoding='utf8')
    print('checked inherited roles and 404 named classes')
