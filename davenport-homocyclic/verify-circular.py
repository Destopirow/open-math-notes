#!/usr/bin/env python3
"""Construct the circular sequence and replay its finite local checks.

Run with no arguments for self-tests, or with coprime integers P Q > 1 to
print one sparse integer row per term. Each entry is 1-based column:value.
This is not an exponential exhaustive search over the complete sequence.
"""
from collections import Counter
from itertools import product
from math import gcd
import sys


def eid(m,l):
    return l * pow(l,-1,m)


def add(*parts):
    result=Counter()
    for part in parts:
        c,v=part if isinstance(part,tuple) else (1,part)
        for i,x in v.items():
            result[i]+=c*x
    return {i:x for i,x in result.items() if x}


def matrix(P,Q):
    assert P>1 and Q>1 and gcd(P,Q)==1
    n=P*Q
    rows=[]
    terms=[]
    def bit():
        terms.append({})
        return {len(terms)-1:1}
    def equation(form):
        j=len(rows)
        rows.append(form)
        for i,x in form.items():
            if x%n:
                terms[i][j]=x%n
    def units(c):
        return [bit() for _ in range(c)]
    def crt(m,v,w):
        e=eid(m,n//m)
        return add((e,v),(1-e,w))
    def branch(m,x,y):
        k=eid(m,n//m)-1
        u=units(n-1)
        equation(add(x,y,*u))
        v=add((k,x),(k,y),(-1,add(*u[:k])))
        return v,add((-1,v))
    def filled(m,v,w):
        equation(add(crt(m,v,w),*units(n-2)))
    z=bit()
    a=units(n-1)
    k=n-min(P,Q)+1
    w=units(k)
    gates=[branch(P,z,wi) for wi in w]
    y=[]
    for i in range(k):
        ph,qh=gates[i-1]
        pj,qj=gates[i]
        u=units(n-1)
        equation(add(crt(P,pj,qh),*u))
        y.append((add(w[i-1],(-1,ph),pj,(-1,u[0])),
                  add(qh,w[i],(-1,qj),(-1,u[0]))))
    d=[z]+a[k:]
    e=[z]+a[k:]
    I=[]
    U=[]
    for i in range(k):
        b=bit()
        p,q=branch(P,z,b)
        s,t=branch(P,a[i],b)
        yp,yq=y[i]
        d.append(add(a[i],p,(-1,z)))
        e.append(add(a[i],q,(-1,z)))
        I.append(add(yp,a[i],(-1,s),p,(-1,z)))
        U.append(add(yq,t,q))
        filled(P,add(b,(-1,s),(-1,yp),z),
                 add(b,(-1,a[i]),t,(-1,yq),z))
    for i in range(k):
        filled(P,add(I[(i+1)%k],z),U[i])
    equation(crt(P,add(*d),add(*e)))
    R=6*k+1
    assert len(rows)==R and len(terms)==R*(n-1)+1 and all(terms)
    assert sum(v=={R-2:1} for v in terms)>=n-2
    return R,terms


def test(P,Q):
    n=P*Q
    def samples(m,x,y):
        l=n//m
        k=eid(m,l)-1
        u=(-x-y)%n
        out={((k*(x+y)-j)%m,(j-k*(x+y))%l)
             for j in range(max(0,u-(n-1-k)),min(k,u)+1)}
        assert out==({(1,0),(0,1)} if x*y else {(0,0)})
        return out
    # Inspect each occurrence type of the two source slots in a route.
    count=0
    for z,h,j in product(range(2),repeat=3):
        for ph,qh in samples(P,z,h):
            for pj,qj in samples(P,z,j):
                needed=(-eid(Q,P)*qh-eid(P,Q)*pj)%n
                for deleted in range(max(0,needed-(n-2)),min(1,needed)+1):
                    r=(h-ph+pj-deleted)%P
                    s=(qh+j-qj-deleted)%Q
                    if z:
                        assert r==s and r in (0,1)
                    else:
                        assert (r,s,needed)==(h,j,0)
                    count+=1
    for z,a,b in product(range(2),repeat=3):
        for p,q in samples(P,z,b):
            for s,t in samples(P,a,b):
                for yp,yq in product(range(2),repeat=2):
                    if z and yp!=yq:
                        continue
                    d=(a+p-z)%P
                    e=(a+q-z)%Q
                    I=(yp+a-s+p-z)%P
                    U=(yq+t+q)%Q
                    side=((b-s-yp+z)%P,(b-a+t-yq+z)%Q)
                    if z and side!=(1,1):
                        if d or I:
                            assert U==1
                        if e:
                            assert I==0
                    if not z:
                        assert d==e==a
                        if not a:
                            assert (I,U)==(yp,yq)
                            if yp==yq==0:
                                assert side==(b,b)
                    count+=1
    return count


def main(args):
    if args:
        P,Q=map(int,args)
        R,A=matrix(P,Q)
        print('# n',P*Q,'rank',R,'terms',len(A))
        for v in A:
            print(' '.join(f'{j+1}:{x}' for j,x in sorted(v.items())))
        return
    pairs=[(p,q) for p in range(2,17) for q in range(2,25)
           if gcd(p,q)==1]
    print('Local cases',sum(test(*pair) for pair in pairs),
          'on',len(pairs),'coprime pairs')
    for p,q in [(2,3),(3,4),(3,5),(4,5),(5,6),(5,7)]:
        R,A=matrix(p,q)
        print(p*q,R,len(A),sum(map(len,A)))


if __name__=='__main__':
    main(sys.argv[1:])
