"""Small exhaustive checks of identities, layer prices, and literal ledgers."""
from collections import Counter
from itertools import product
from pathlib import Path
import json,math,hashlib
def runs(m,n):
    return [len(x)+1 for x in ''.join(str(m>>i&1) for i in range(n)).split('0') if x]
def verify_r():
    seen={};cards={}
    for mask in range(256):
        lens=sorted(runs(mask,8))
        tri=mask&(mask>>1)
        long=sorted(x+1 for x in runs(tri,7))
        assert long==[x for x in lens if x>=3]
        i=mask.bit_count()-sum(z-1 for z in long)
        assert 0<=i<=(9-sum(long))//2 and i==lens.count(2)
        val=tuple(sum(max(0,x-w+1) for x in lens) for w in range(2,10))
        assert seen.setdefault(val,lens)==lens
        assert cards.setdefault((tuple(long),i),val)==val
    assert len(seen)==len(cards)==30
    # Packed k separate components have at most floor(9/3) blocks.
    # A length-s filler string split between k+1 gaps gives C(s+k,k)
    # arrangements. Count repetitions even when components coincide.
    for (size,k),num in {(6,1):4321,(6,2):21262,(7,1):321,(7,2):1262,(8,1):21,(8,2):62,(9,1):1,(9,2):2,(9,3):6}.items():
        assert sum(10**s*math.comb(s+k,k) for s in range(10-size))*math.factorial(k)==num
def verify_plays():
    A={int(a[0]):(int(a[1]),a[2:]) for a in map(str.split,open('panel.in'))}
    outcome=Counter();freq=Counter();done=set()
    def ask(t,mode,q):
        if mode=='Y':return sum(d in t for d in q)
        if mode=='R':return tuple(sum(q[i:i+k] in t for i in range(len(q)-k+1)) for k in range(len(q),1,-1))
        if mode=='L':
            # scan subsequences of the target in order, dynamic programming
            x=[0]*(len(q)+1)
            for d in t:
                a=[0]
                for i,r in enumerate(q):a.append(x[i]+1 if r==d else max(x[i+1],a[-1]))
                x=a
            return x[-1]
        assert mode[0]=='G';c=int(mode[1:])
        assert (len(q)==1 and c==0) or 0<c<len(q)
        g=[a==b for a,b in zip(q,t)]
        return (sum(g[:c]),sum(g[c:]))
    for rec in map(json.loads,open('plays.jsonl')):
        j=rec['j'];ct,T=A[j];tag=rec['test']
        assert ct==rec['ct'] and (tag,j) not in done;done.add((tag,j))
        q=rec['q'];c=rec['cut'];assert 4<=len(q)<=9 and 0<c<len(q)
        if tag!='cut5':
            pi=rec['perm'];assert sorted(pi)==list('0123456789')
            assert q==''.join(pi[int(d)] for d in rec['template'])
        first={tuple(r):row for r,*row in rec['plan']}
        replies=[ask(t,'G'+str(c),q) for t in T]
        assert set(first)==set(replies)
        score=0
        for t,v,rep in zip(T,rec['signed'],replies,strict=True):
            branch=first[rep];action=branch[0]
            if action=='submit':w=2 if t==branch[1] else -1
            elif action=='zero':w=0
            else:
                mode,x=action.split(':');assert 1<=len(x)<=3
                answer=ask(t,mode,x)
                choices=[s for s in branch[1] if ask(s,mode,x)==answer]
                assert len(choices)<=1 and (not choices or choices[0]==t)
                w=int(bool(choices))
            assert w==v
            score+=math.factorial(9-len(t))*w
            freq[(tag,w)]+=ct
        assert score==rec['score'];outcome[tag]+=score*ct
    assert len(done)==135 and outcome=={'menu':2933,'cut5':2834,'one':2734}
    print('signed replay',dict(outcome),dict(freq))
def integrity():
    src=Path('MANIFEST.sha256')
    if not src.exists():return
    for line in src.read_text().splitlines():
        h,p=line.split('  ',1)
        assert hashlib.sha256(Path(p).read_bytes()).hexdigest()==h,p
    print('manifest checked')
if __name__=='__main__':integrity();verify_r();verify_plays()
