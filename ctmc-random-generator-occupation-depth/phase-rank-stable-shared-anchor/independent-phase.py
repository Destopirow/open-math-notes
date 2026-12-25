# Independent modular rank lower certificates; exact upper from distinct rows and number of columns.
from itertools import product
from fractions import Fraction as Q
from math import comb
import json
p=65537
i=256
assert i*i%p==p-1
z=(3+4*i)*pow(5,-1,p)%p
assert z* ((3-4*i)*pow(5,-1,p)%p)%p==1
def rank_mod(A):
    A=[a[:] for a in A]; r=0
    for c in range(len(A[0])):
        j=next((j for j in range(r,len(A)) if A[j][c]%p),None)
        if j is None: continue
        A[j],A[r]=A[r],A[j]
        inv=pow(A[r][c],-1,p)
        A[r]=[x*inv%p for x in A[r]]
        for j in range(r+1,len(A)):
            f=A[j][c]; A[j]=[(a-f*b)%p for a,b in zip(A[j],A[r])]
        r+=1
    return r
n=0
def check(m,E,want):
    global n
    E=list(E); A=[[pow(z,e*g,p) for g in range(m)] for e in E]
    assert rank_mod(A)==want==min(m,len(set(E))),(m,E,want)
    n+=1
for m in range(2,8):
    r=(m-1+1)//2
    for k in range(-2,3):
        for b in (m,m-1): check(m,[k*j for j in range(b)],b if k else 1)
    for j in range(r+1): check(m,range(-j,j+1),min(m,2*j+1))
    for k in range(-2,3):
        for j in range(r+1):
            E=list(range(-j,j+1))+[k*b for b in range(m)]
            check(m,E,min(m,len(set(E))))
assert n==168
# Laurent polynomials with exact Gaussian-rational coefficients.
def add(a,b): return a[0]+b[0],a[1]+b[1]
def mul(a,b): return a[0]*b[0]-a[1]*b[1],a[1]*b[0]+a[0]*b[1]
zero=(Q(0),Q(0))
def prod(a,b):
    c={}
    for u,x in a.items():
        for v,y in b.items(): c[u+v]=add(c.get(u+v,zero),mul(x,y))
    return {k:v for k,v in c.items() if v!=zero}
def scale(a,b):return {k:mul(v,b) for k,v in a.items()}
def sum_poly(P):
    a={}
    for b in P:
        for k,v in b.items():a[k]=add(a.get(k,zero),v)
    return {k:v for k,v in a.items() if v!=zero}
P=[{-1:(Q(1,40),0),0:(Q(1,3),0),1:(Q(1,40),0)},
   {-1:(0,Q(1,40)),0:(Q(1,3),0),1:(0,Q(-1,40))},
   {-1:(Q(-1,40),Q(-1,40)),0:(Q(1,3),0),1:(Q(-1,40),Q(1,40))}]
assert sum_poly(P)=={0:(1,0)}
Z=[(Q(40,3),Q(-20,3)),(Q(-20,3),Q(40,3)),(Q(-20,3),Q(-20,3))]
assert sum_poly(scale(a,b) for a,b in zip(P,Z))=={1:(1,0)}
assert sum_poly(scale(a,(b[0],-b[1])) for a,b in zip(P,Z))=={-1:(1,0)}
tested=0
for r in range(4):
    for t in range(-r,r+1):
        # Sum over every ordered expensive categorical outcome, with first |t| weighted
        pol=[]
        for J in product(range(3),repeat=r):
            a={0:(1,0)}
            for h,j in enumerate(J):
                b=(Z[j] if t>=0 else (Z[j][0],-Z[j][1])) if h<abs(t) else (1,0)
                a=prod(a,scale(P[j],b))
            pol.append(a)
        assert sum_poly(pol)=={t:(1,0)}
        tested+=1
# Exact binomial near-null identity on both positive/negative sampled exponents.
checks=0
for m in range(2,8):
    for k in range(-20,21):
        for b in range(m):
            w=pow(z,b*k,p); lhs=sum((-1)**g*comb(m-1,g)*pow(w,g,p) for g in range(m))%p
            assert lhs==pow(1-w,m-1,p); checks+=1
print(json.dumps(dict(prime=p,i_image=i,phase_image=z,ranks=n,ordered_categorical_tests=tested,binomial_checks=checks),indent=2))
