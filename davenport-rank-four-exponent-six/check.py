"""Run without -O. Python >= 3.10. Input: stdout of tensors.cpp."""
import sys
from collections import Counter
from functools import reduce
from itertools import combinations, product
from operator import xor

def exceptional():
    result=Counter()
    space=set(range(16))
    for m in range(1,16,2):
        for H in combinations(range(16),m):
            row=[sum((1<<i) for i,q in enumerate(H)
                     if (q&v).bit_count()%2) for v in range(16)]
            limit=(m-3)//2
            if any(all((r^bits).bit_count()>=limit for r in row)
                   for bits in range(1<<m)):
                continue
            q=reduce(xor,H)
            assert q not in H
            U=set(H)|{q}
            result[len(U)]+=1
            if len(U)==8:
                assert any(all((q&v).bit_count()%2 for q in U) for v in space)
            else:
                W=space-U
                assert len(W)==4 and all(x^y in W for x in W for y in W)
    assert result == {12:420,8:120}
    print("odd supports",result)

def add(*vs):
    return tuple(sum(x)%3 for x in zip(*vs))


def scale(u,k):
    return tuple(a*k%3 for a in u)


def val(t):
    return tuple(t//(3**i)%3 for i in range(4))


def TT(u,v,w):
    # Normal form T4, with its last argument position symmetric.
    a,b,c=u[:3],v[:3],w[:3]
    def q(x,y):
        return sum(s*t for i,s in enumerate(x) for j,t in enumerate(y) if i!=j)
    return (u[3]*q(b,c)+v[3]*q(a,c)+w[3]*q(a,b))%3


e=list(map(val,[1,3,9,27]))
zero=val(0)
G=list(map(val,range(81)))
singular=[x for x in G if x!=zero and not any(TT(x,x,j) for j in e)]


def auto(images):
    if len(images)==4:
        yield images
        return
    for x in singular:
        if all(TT(x,u,v)==TT(e[len(images)],e[i],e[j])
               for i,u in enumerate(images)
               for j,v in enumerate(images[:i])):
            yield from auto(images+[x])


def pairs():
    out=set()
    group=list(auto([]))
    assert len(group)==48
    for a in group:
        for eps in product([1,2],repeat=4):
            g=scale(add(*a[:3]),(-1)**eps.count(2))
            out.add(tuple(sorted([scale(x,s) for x,s in zip(a,eps)]+[g])))
    return out


def impossible(vectors,paired):
    # Split the first of the five sorted pair sums. The remaining four
    # pairs and the 12 singletons may be used as whole blocks.
    attainable={(0,zero)}
    for h,u in list(enumerate(vectors,4))+[(0,w) for w in paired[1:]]:
        attainable |= {(j^h,add(s,u)) for j,s in attainable}
    for h in range(4,16):
        for u in G:
            v=add(paired[0],scale(u,-1))
            if (h,scale(u,-1)) not in attainable and (h,scale(v,-1)) not in attainable:
                return False
    return True


def check():
    exceptional()
    candidates=pairs()
    mode=None
    counts=Counter()
    compatible=0
    finished=[]
    for line in sys.stdin:
        fields=line.split()
        if not fields:
            continue
        if fields[0]=='type':
            mode=int(fields[1])
            if fields[2].startswith('good='):
                assert int(fields[2][5:])==counts[mode]
                finished.append(mode)
        elif fields[0]=='hit:':
            assert mode==4 and len(fields)==13
            counts[mode]+=1
            v=list(map(val,map(int,fields[1:])))
            for h in candidates:
                if add(*v,*h)!=zero:
                    continue
                compatible+=1
                assert impossible(v,h)
        else:
            raise ValueError(line)
    assert finished==[2,3,4,5] and counts=={4:25}
    assert compatible==11
    print("tensor hits",counts,"normalized pair sets",len(candidates),
          "compatible",compatible,"possible splits",0)


if __name__=="__main__":
    if not __debug__:
        raise RuntimeError("Do not run this replay with -O")
    check()
