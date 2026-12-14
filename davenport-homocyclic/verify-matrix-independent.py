#!/usr/bin/env python3
"""Check a circular matrix generator's every coefficient (Python 3 stdlib).
Usage: python3 verify-davenport-circular-matrix-audit.py davenport-circular-v2.py
"""
from runpy import run_path
from sys import argv

def check(P,Q,output):
    n=P*Q
    B=n-1
    k=n-min(P,Q)+1
    R=6*k+1
    # For CRT, look up the two-residue integer rather than using idempotent arithmetic.
    crt={(x%P,x%Q):x for x in range(n)}
    K=crt[1,0]-1
    def c(v,w):
        return crt[v%P,w%Q]
    start=1+B+k
    gating=[start+i*B for i in range(k)]
    receiving=[start+(k+i)*B for i in range(k)]
    start+=2*k*B
    cell_len=1+2*B+(B-1)
    cells=[start+i*cell_len for i in range(k)]
    start+=k*cell_len
    links=[start+i*(B-1) for i in range(k)]
    L=start+k*(B-1)
    assert L==R*B+1==len(output)
    for bit,v in enumerate(output):
        z=int(bit==0)
        data=[int(bit==i+1) for i in range(B)]
        w=[int(bit==1+B+i) for i in range(k)]
        def switch(x,y,index):
            units=int(index<=bit<index+B)
            marked=int(index<=bit<index+K)
            return ((x+y+units)%n, K*(x+y)-marked, marked-K*(x+y))
        route=[switch(z,w[i],gating[i]) for i in range(k)]
        # Preallocate only numeric equation values for this singleton.
        row=[x[0] for x in route]
        Y=[]
        for i,index in enumerate(receiving):
            h=(i-1)%k
            _,ph,qh=route[h]
            _,pj,qj=route[i]
            units=int(index<=bit<index+B)
            first=int(bit==index)
            row.append((c(pj,qh)+units)%n)
            Y.append((w[h]-ph+pj-first, qh+w[i]-qj-first))
        ds=[];es=[];I=[];U=[]
        for i,index in enumerate(cells):
            a=data[i];b=int(bit==index)
            r,p,q=switch(z,b,index+1)
            v1,s,t=switch(a,b,index+1+B)
            row.extend([r,v1])
            yp,yq=Y[i]
            ds.append(a+p-z);es.append(a+q-z)
            I.append(yp+a-s+p-z);U.append(yq+t+q)
            o=index+1+2*B
            row.append((c(b-s-yp+z,b-a+t-yq+z)+int(o<=bit<o+B-1))%n)
        for i,index in enumerate(links):
            row.append((c(I[(i+1)%k]+z,U[i])+int(index<=bit<index+B-1))%n)
        tail=z+sum(data[k:])
        row.append(c(tail+sum(ds),tail+sum(es)))
        assert len(row)==R
        assert v=={i:r for i,r in enumerate(row) if r},(P,Q,bit)
    axes=[2*k+3*i+2 for i in range(k)]+list(range(5*k,6*k))
    for j in axes:
        assert sum(t=={j:1} for t in output)>=n-2
    return L, R, len(axes)

if __name__=="__main__":
    assert len(argv)==2 and __debug__
    matrix=run_path(argv[1])["matrix"]
    total=axes=0
    for P,Q in [(2,3),(3,2),(3,4),(4,3),(3,5),(5,3),(4,5),(5,6),(5,7)]:
        R,out=matrix(P,Q)
        a,b,c=check(P,Q,out)
        assert b==R
        total+=a*b
        axes+=c
    print("checked entries",total,"splice axes",axes)
