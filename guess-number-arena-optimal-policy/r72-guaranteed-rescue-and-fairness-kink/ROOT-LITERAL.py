import itertools,collections,math,json,hashlib
from fractions import Fraction
from pathlib import Path
import sys
D=Path(sys.argv[1]); W=D/"cert"; read=lambda s:json.loads((D/s).read_text())
def weight(s): return math.factorial(9-len(s))
def ans(k,q,s):
    if 128<=k<=136:
        c=k-128
        return (sum(a==b for a,b in zip(q[:c],s[:c])),sum(a==b for a,b in zip(q[c:],s[c:])))
    if k==137:return sum(s.count(x)>0 for x in q)
    if k==138:
        # With unique target symbols, LCS equals LIS of the matching query indices in target.
        import bisect
        tails=[]
        for x in q:
            p=s.find(x)
            if p<0:continue
            i=bisect.bisect_left(tails,p)
            if i==len(tails):tails.append(p)
            else:tails[i]=p
        return len(tails)
    assert k==139
    return tuple(sum(s.find(q[j:j+l])>=0 for j in range(len(q)-l+1)) for l in range(2,len(q)+1))
def groups(k,q,S):
    G=collections.defaultdict(list)
    for t in S:G[ans(k,q,t)].append(t)
    return G
def run(tree,S,b,used):
    assert S and b>=0
    if tree is None:
        z=sorted(S,key=lambda t:(-weight(t),t))[0]
        gamble=(b+1)*weight(z)>sum(map(weight,S))
        return {t:(b if t==z else -1) if gamble else 0 for t in S}
    k,q,children=tree
    assert q.isdigit() and 1<=len(q)<=9 and (k>=137 or len(q)==1 and k==128 or 0<k-128<len(q))
    T=groups(k,q,S); B=b-1-(len(q) in used); assert B>=0
    C={}
    for t,p in children:
        assert t in S; a=ans(k,q,t); assert a not in C; C[a]=p
    out={}
    for a,S1 in T.items():out.update(run(C.get(a),S1,B,used|{len(q)}))
    return out
def metric(z):return (sum(weight(t)*v for t,v in z.items()),sum(v>0 for v in z.values()),sum(v<0 for v in z.values()),sum(v==0 for v in z.values()))
def follow(tree,S,b,u,route):
    for k,q,a in route:
        assert tree[:2]==[k,q]
        S=groups(k,q,S)[a]; tree=next((p for t,p in tree[2] if ans(k,q,t)==a),None)
        b-=1+(len(q) in u);u=u|{len(q)}
    return tree,S,b,u
A=[];count=mass=yellow=0
for l in range(10):
    for p in itertools.permutations([str(i) for i in range(10) if i!=l],l):
        count+=1;mass+=math.factorial(9-l);s=''.join(p)
        if ans(137,'000344568',s)!=9:continue
        yellow+=1
        if ans(132,'80655437',s)==(1,2):A.append(s)
A.sort(); assert (count,mass,yellow,len(A))==(986410,3628800,378000,7329)
assert sorted(groups(133,'8016513',A)[3,1])==(D/'inputs/names.txt').read_text().split()
N=read('inputs/A.native.json');R=read('inputs/A.rescue.json');Z=read('cert/A.all-positive.json')
n,r,z=[run(t,A,8,{8,9}) for t in (N,R,Z)]
assert [metric(t) for t in (n,r,z)]==[(22063,7325,1,3),(22062,7326,0,3),(21956,7329,0,0)]
route=[(133,'8016513',(1,1)),(131,'815164',(0,0))]
p,S,b,u=follow(N,A,8,{8,9},route)
pz,Sz,bz,uz=follow(Z,A,8,{8,9},route)
assert len(S)==375 and b==6 and p[:2]==[130,'4860'] and pz[:2]==[130,'04645']
assert set(S)==set(Sz) and metric({x:z[x] for x in S})==(678,375,0,0)
Sset=set(S)
assert all(z[x]==r[x] for x in A if x not in Sset)
assert [x for x in '0123456789' if all(ans(130,'4860'+x,t)==ans(130,'4860',t) for t in S)]==list('3679')
p,S,b,u=follow(N,A,8,{8,9},route+[(130,'4860',(0,1))])
assert len(S)==129 and b==5 and p[:2]==[132,'246850381']
G=sorted(groups(132,'246850381',S).items())
sumv=collections.Counter(); seen=set()
for line in (D/'cert/swap.log').read_text().splitlines():
    i,f,s,v,rough,t=line.split(' ',5);i,f,s,v=map(int,(i,f,s,v));assert (i,f,s) not in seen;seen.add((i,f,s))
    pay=run(json.loads(t),G[i][1],3,{w for w in range(1,10) if not f&(1<<(w-1))}); assert metric(pay)[0]==v and (not s or min(pay.values())>=0)
    sumv[f,s]+=v
assert len(seen)==108 and sumv=={(f,s):v for f,v in [(15,168),(23,186),(31,195)] for s in (0,1)}
print('full universe, A three trees, genuine 375/129 history, alias set and 108 fixed-price witness rows verified',flush=True)
late={2:[(133,'8016513',(1,0)),(131,'386264',(1,0)),(130,'1368',(1,1)),(139,'36458',(1,0,0,0))],5:[(133,'8016513',(1,1)),(131,'815164',(0,1)),(131,'6081',(0,0)),(139,'84361',(2,1,0,0))]}
# RED answers here are ascending substring width, opposite printed route convention.
for i,rt in late.items():
    p,ss,bb,uu=follow(N,A,8,{8,9},rt)
    assert (len(ss),bb,metric(run(p,ss,bb,uu))[0])==({2:16,5:13}[i],4,{2:25,5:21}[i])
    for l in (D/'cert/latepaid.log').read_text().splitlines():
        if l.startswith('winner '+str(200+i)+' '):
            _,_,v,t=l.split(' ',3);assert metric(run(json.loads(t),ss,bb,uu))[0]==int(v)=={2:25,5:21}[i]
    for l in (D/'cert/latefresh.log').read_text().splitlines():
        j,s,v,ub,t=l.split(' ',4)
        if int(j)==i:assert metric(run(json.loads(t),ss,bb,uu))[0]==int(v)==int(ub)=={2:22,5:21}[i]
L=sorted(dict(G)[(2,2)]);assert len(L)==19
for fname,design,price,cap,num in [('face-policies.log','face.json',{'046258317'},19,10),('kink-policies.log','kink.json',{'046258317','026857314','046758312','126857340'},21,57)]:
    data=read('inputs/'+design); dual={x:Fraction(v) for x,v in data['dual'].items()};p=Fraction(data['p'])
    assert sum(dual.values())==1 and all(v>=0 or x in price for x,v in dual.items())
    profiles=[]
    for ln in (W/fname).read_text().splitlines():
        a,b,t=ln.split(' ',2);a,b=int(a),int(b);tree=json.loads(t)
        pay=run(tree,L,3,{4,6,7,8,9});g=tuple(pay[x] for x in L)
        assert g==tuple(2*((a>>i)&1)+((b>>i)&1) for i in range(19)) and min(g)>=0
        assert metric(pay)[0]+sum(pay[x] for x in price)==cap
        assert sum(dual.get(x,0)*pay[x] for x in L)<=p
        profiles.append((tree,g))
    assert len(profiles)==num and len(set(g for _,g in profiles))==num
    ex=[Fraction(0) for _ in L];ws=Fraction(0)
    for row in data['primal']:
        j=row.get('pure-index',row.get('index'));tree,g=profiles[j];w=Fraction(row['weight']);assert w>0 and tree==row['tree'] and list(g)==row['payoffs'];ws+=w
        ex=[x+w*y for x,y in zip(ex,g)]
    assert ws==1 and min(ex)==p and all(ex[L.index(x)]==p for x in price)
    assert sum(weight(x)*v for x,v in zip(L,ex))==cap-len(price)*p
    print('lottery',design,'profiles',num,'floor',p,'weighted total',cap-len(price)*p,flush=True)
print('PASS independent literal audit',flush=True)
