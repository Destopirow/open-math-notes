from roles import load_inputs,roles
from collections import defaultdict
def panel():
    P=load_inputs();D=roles(P);M=defaultdict(int)
    for f,j,s,a,t in D:
        T=P[j][1]
        if s=='F' or len({len(x) for x in T})!=1 or len(T)>64:continue
        size=1
        for r in zip(*T):
            if len(set(r))>1:size*=1+len(set(r))
        if size<=60000:
            assert all('9' not in x for x in T)
            M[j]+=t
    assert len(M)==45
    return [(j,M[j],P[j][1]) for j in sorted(M)]
if __name__=='__main__':
    with open('panel.in','w') as f:
        for j,t,T in panel():print(j,t,*T,file=f)
