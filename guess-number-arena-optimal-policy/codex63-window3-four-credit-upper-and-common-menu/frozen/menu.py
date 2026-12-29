import json,functools
from pathlib import Path
def bits(v):
    while v:
        yield (v&-v).bit_length()-1
        v&=v-1
def menu(write=False):
    S={int(x):(q,int(c)) for x,q,c in map(str.split,open('winners.txt'))}
    J=[int(x.split()[0]) for x in open('panel.in')];allset=(1<<len(J))-1
    M=[]
    for a in sorted(S,key=lambda z:(-z.bit_count(),z)):
        if all(a&b!=a for b in M):M.append(a)
    through=[[h for h in M if h>>i&1] for i in range(len(J))]
    conflict=[]
    for H in through:
        x=allset
        for h in H:x&=~h
        conflict.append(x)
    @functools.lru_cache(None)
    def independent(A):
        if not A:return ()
        p=min(bits(A),key=lambda i:(conflict[i]&A).bit_count())
        # max set of mutually incompatible rows
        a=(p,)+independent(A&conflict[p])
        b=independent(A^(1<<p))
        return a if len(a)>len(b) else b
    def trim(A,H):
        seen=[]
        for h in sorted(H,key=lambda h:-(h&A).bit_count()):
            if all(A&h&~k for k in seen):seen.append(h)
        return seen
    @functools.lru_cache(None)
    def solve(A):
        if not A:return ()
        p=min(bits(A),key=lambda i:len(through[i]))
        best=None
        for h in trim(A,through[p]):
            if best and 1+len(independent(A&~h))>=len(best):continue
            v=(h,)+solve(A&~h)
            if best is None or len(v)<len(best):best=v
        return best
    I=independent(allset);sol=solve(allset)
    W=[];left=allset
    for h in sol:
        W.append([*S[h],[J[i] for i in bits(h&left)]])
        left&=~h
    assert not left
    d={'all_masks':len(S),'maximal_masks':len(M),'clique':[J[i] for i in I],'states':solve.cache_info().currsize,'minimum':len(W),'menu':W}
    if write:Path('menu.json').write_text(json.dumps(d,indent=1)+'\n',encoding='utf8')
    return d
if __name__=='__main__':print(menu(True))
