# Python 3 + SymPy. Everything in this replay is exact.
from itertools import combinations
from math import comb
from sympy import Matrix, eye, zeros
def masks(n,j):
    return [sum(1<<i for i in t) for t in combinations(range(n),j)]
def product(z,w):
    a,b=z;c,d=w
    return (a*c-7*b*d,a*d+b*c)
pairs=[(8,0),(-3,-1),(-3,1),(-2,0)] # twice the unnormalized weighted pair
def run(k):
    n=2*k
    z={}
    for x in range(1<<n):
        pos=(1,0)
        for u in range(k):
            pos=product(pos,pairs[(x>>(2*u))&3])
        z[x]=pos
    layers=[masks(n,j) for j in range(n+1)]
    direct=[sum(z[x][0]**2+7*z[x][1]**2 for x in L) for L in layers]
    assert all(direct[j]==comb(n,j)*4**k*4**(n-j) for j in range(n+1))
    recon=[0]*(n+1)
    for r in range(k+1):
        H=layers[r]
        if r:
            U=Matrix([[int(S&T==T) for T in layers[r-1]] for S in H])
            P=eye(len(H))-U*(U.T*U).inv()*U.T
            assert P*U==zeros(P.rows,U.cols)
        else:
            P=eye(1)
        assert P**2==P and P.T==P
        coord=[Matrix([[sum(z[x][u] for x in layers[j] if x&S==S)
                       for u in range(2)] for S in H])
               for j in range(r,n-r+1)]
        M=Matrix([[ (A.T*P*B)[0,0]+7*(A.T*P*B)[1,1]
                    for B in coord] for A in coord])
        for j in range(r,n-r+1):
            recon[j]+=M[j-r,j-r]/comb(n-2*r,j-r)
        if r<k:
            Q=Matrix([[(-1)**(j-l)*comb(k-r,j-l) if 0<=j-l<=k-r else 0
                       for l in range(r,n-k+1)] for j in range(r,n-r+1)])
            C=Matrix([[comb(j-r,t-r) if t<=j else 0 for j in range(r,n-r+1)]
                      for t in range(r,k)])
            assert C*Q==zeros(C.rows,Q.cols)
            assert C*M==zeros(C.rows,M.cols)
            S=(Q.T*Q).inv()*Q.T
            assert Q*S*M*S.T*Q.T==M
    assert recon==direct
    return {'n':n,'k':k,'levels':len(recon),'words':2**n}
print([run(k) for k in (1,2,3)])