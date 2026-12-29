from root_literal_audit import *
from fractions import Fraction as Q
import numpy as np
labels=[C[4,1],C[3,2],C[4,0]]
stock={1,2,3,4,5,6}
assert [(len(s),sum(map(w,s)))for s in labels]==[(24,26),(30,32),(46,48)]
def decode(win):
    width,*_,n,m=win
    q=str(n).zfill(width)
    k=137+m if m<3 else (128 if width==1 else 126+m)
    return k,q
objectives=[]
rows=load('cert/advice.json')
for z in rows:
    (k,q)=decode(z['win'])
    vv=[]
    for i,p in zip(z['subset'],z['trees']):
        v=score(labels[i],7,stock,[k,q,p[2]])[0];vv.append(v)
    assert vv==[a for a,b in z['marginal']] and sum(vv)==z['best']
    objectives.append((tuple(int(i in z['subset'])for i in range(3)),z['best']))
for z in load('cert/quarter-oracles.json')+load('cert/curve-oracles.json'):
    k,q=decode(z['win'])
    vv=[score(labels[i],7,stock,[k,q,p[2]])[0] if z['co'][i] else 0 for i,p in enumerate(z['trees'])]
    assert vv==z['point'] and sum(c*v for c,v in zip(z['co'],vv))==z['best']
    objectives.append((tuple(z['co']),z['best']))
assert len(objectives)==48
caps=[];arrays=[]
for i,y in enumerate([41,32,40]):
    cap={}
    mx=[131,152,228][i]
    for line in open(f'work/l{y}.strong'):
        d,j,h=map(int,line.split());cap[d,j]=min(h,mx)
    for typ in ['price','weighted-price','curve-price']:
        for d,j,th,l,h in load(f'cert/{typ}{y}.json'):
            assert 0<=l<=h
            cap[d,j]=min(cap[d,j],h);assert l<=cap[d,j]
    if i==2:cap[5,14716]=min(cap[5,14716],203)
    caps.append(cap);arrays.append(np.memmap(f'work/l{y}.bank.idx',dtype='<i4',mode='r'))
counts=[];boxes=set();start=0
for d in range(1,7):
    n=10**d*max(4,d+2)
    columns=[a[start:start+n].astype(np.int64)+1 for a in arrays]
    assert all(np.min(a)>=0 and np.max(a)<2**21 for a in columns)
    # Lexical sort of packed rows over all raw physical spellings, independent of author's representative join.
    keys=(columns[0]<<42)|(columns[1]<<21)|columns[2]
    unq=np.unique(keys);counts.append(len(unq))
    tri=((unq>>42)-1,((unq>>21)&(2**21-1))-1,(unq&(2**21-1))-1)
    boxes.update(tuple(caps[i][d,int(j)]for i,j in enumerate(v))for v in zip(*tri))
    start+=n
assert all(start==len(a)for a in arrays)
assert counts==[7,107,793,3793,22754,152668]
boxes.add((123,147,211))
assert len(boxes)==4396
for co,value in objectives:assert max(sum(a*b for a,b in zip(co,v))for v in boxes)==value
pareto={a for a in boxes if not any(a!=b and all(x<=y for x,y in zip(a,b))for b in boxes)}
assert len(pareto)==49
assert pareto==set(map(tuple,load('cert/boxes.json')['nondominatedUpperTriplesIncludingPaid']))
# Build optimal binary split envelope by direct max over verified upper boxes at every rational corner and midpoint; support lower uses verified oracle rows.
def sup(co):return max(sum(a*b for a,b in zip(co,v))for v in boxes)
def val(p,cut):
    a=p.numerator;d=p.denominator
    return Q(sup(tuple(d-a if i==cut else a for i in range(3)))+sup(tuple(a if i==cut else d-a for i in range(3))),d)
knots=[Q(0),Q(2,9),Q(8,23),Q(3,8),Q(2,5),Q(1,2)]
lines=[(507,55),(505,46),(497,23),(494,15),(492,10)]
for l,r,(a,b) in zip(knots,knots[1:],lines):
    for p in [l,(l+r)/2,r]:assert max(val(p,j)for j in range(3))==a-b*p
assert [val(Q(1,4),j)for j in range(3)]==[488,Q(1965,4),Q(987,2)]
assert val(Q(10,23),1)>max(val(Q(10,23),0),val(Q(10,23),2))
# Independent coupon demand witnesses and actual leaf structure.
N=part(C[1,2],131,'14505')[0,2]
vv=[]
def leafs(T,b,stock,P):
    if P is None:return [len(T)]
    k,q,_=P;d=len(q);fee=1+(d not in stock);assert b>=fee;M=chmap(T,P)
    return sum((leafs(V,b-fee,stock-{d},M.get(r))for r,V in part(T,k,q).items()),[])
for line in open('cert/n12_2.cube'):
    b,F,l,h,p=line.split(' ',4);b,F,l,h=map(int,[b,F,l,h]);P=json.loads(p);S={i for i in range(1,10)if F>>i&1}
    assert score(N,b,S,P)[0]==l==h
    if b==4:assert set(leafs(N,b,S,P))=={1};vv.append(l+20)
assert vv==[40,42,44,44,45,46,46,46]
assert all(vv[i]+vv[j]>=vv[i|j]+vv[i&j]for i in range(8)for j in range(8))
for prices,target in [([1,2,4],5),([1,2,6],2)]:
    u=[2*v-sum(x for j,x in enumerate(prices)if i>>j&1)for i,v in enumerate(vv)]
    assert [i for i,v in enumerate(u)if v==max(u)]==[target]
print('raw physical rows',start,'joint classes',counts,'upper boxes',len(boxes),'pareto',len(pareto),'all',len(objectives),'literal and upper objectives pass; coupon',vv,'noise knots/quarter verified')
