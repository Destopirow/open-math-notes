"""Static-input and accounting replay. No network or original participant files."""
from readpins import *
from roles import roles,load_inputs
from panel import panel
from math import factorial
def verifyinputs():
    P=load_inputs();source=parents();hall=dict(pinned('r11','hall'))
    F={x[0]:x for x in pinned('r10','ledger')}
    N=list(pinned('r17','native'))
    J={}
    for row in N:
        f,j,ol,l,ou,st,u,fr,paid,origin,stop=row
        if j not in source or l>=u:continue
        a=source[j]
        if len(a)!=4 or len({x[0] for x in a})!=1 or not all(x[3]=='0123456789' for x in a):continue
        T=a[0][2]
        if len(T)<38 or len(hall[j][0]['cuts'])!=2:continue
        assert [x[1] for x in a]==[0,1,2,3] and all(x[2]==T for x in a)
        assert [x[4] for x in a]==paid
        assert len(set(T))==len(T) and all(t.isdigit() and len(t)==len(set(t)) and 6<=len(t)<=9 for t in T)
        assert len({factorial(9-len(t)) for t in T})<=2
        assert F[f][1]==j and 0<=stop<=l<=u and u<=ou
        datum=([l,u,fr,*paid],T)
        assert J.setdefault(j,datum)==datum
    assert len(P)==406 and P==J
    assert {j for j in P if min(P[j][0][2],max(P[j][0][3:]))<=P[j][0][0]}=={1564,4305}
    content=''.join(' '.join(map(str,[j,*P[j][0],*P[j][1]]))+'\n' for j in sorted(J))
    assert Path('parents.txt').read_text()==content
    assert Path('panel.in').read_text()==''.join(' '.join(map(str,[j,m,*T]))+'\n' for j,m,T in panel())
    print('input source rows checked',len(J),len(roles(P)))
    return P
def read(name,size,P):
    D={}
    for line in open(name+'.txt'):
        a=line.split()
        assert len(a)==size,(name,len(a))
        j=int(a[0]);assert j not in D
        D[j]=[int(t) if i!=11 or name!='triple' else t for i,t in enumerate(a)]
    assert list(P)==list(D)
    return D
def cells(r,k,n):
    if n<=k:return 2*n
    if r==1:return 2*(k-1)+int(n==k+1)
    if n>k*r:return r*k-1
    return n+k-(n-k+r-2)//(r-1)
def costcheck():
    for r in range(1,7):
        f=[0]+[max(0,3-s,s if s<=r else r-1) for s in range(1,131)]
        assert all(f[i+j]<=f[i]+f[j] for i in range(66) for j in range(66))
        z=f
        for k in range(1,7):
            assert all(cells(r,k,s)==v for s,v in enumerate(z))
            z=[max(f[a]+z[s-a] for a in range(s+1)) for s in range(131)]
def produce():
    costcheck();P=verifyinputs()
    R=read('triple',17,P);C=read('deep',9,P);G=read('green',7,P);F=read('fresh',16,P)
    for j,(scores,T) in P.items():
        weights=[factorial(9-len(t)) for t in T]
        assert R[j][1:5]==[len(T),min(weights),max(weights),sum(w>min(weights) for w in weights)]
        assert R[j][5:7]==[max(F[j][1:4]),max(F[j][4:7])]
        assert C[j][1:4]==[R[j][8],R[j][10],R[j][-1]] and C[j][-1]<=R[j][-1]
        assert F[j][7]==min(len(T),max(10,C[j][4],G[j][4]))
        assert F[j][8]==min(R[j][4],max(10,C[j][5],G[j][5]))
        assert F[j][15]==max(F[j][9:12])
    ledger=[];hist=collections.Counter();parts=collections.Counter();savings=collections.Counter();openclasses=set()
    known={}
    for i in range(11,18):
        for f,j,*_ in pinned('r'+str(i),'edits'):known.setdefault(f,[]).append(i)
    for f,j,s,a,t in roles(P):
        (l,u,z,y,b,r,g),T=P[j]
        assert (s=='F')==(f not in known)
        new=[min(z,F[j][-1]),y,b,min(r,C[j][-1]),min(g,G[j][-1])]
        result=min(u,max(new));assert l<result<=u
        peak=''.join(o for o,w in zip('FYLRG',new) if w>=result)
        row=dict(F=f,J=j,site=s,address=a,from_edits=known.get(f,[]),ct_min=t,ct_exact=(s!='F'),size=len(T),weight=sum(factorial(9-len(w)) for w in T),lower=l,before=u,old_FYLRG=[z,y,b,r,g],new_FYLRG=new,upper=result,active=peak,drop=u-result,drop_min=t*(u-result))
        if u>result:openclasses.add(j);hist[s]+=t
        savings[s]+=row['drop_min'];parts[peak]+=1;ledger.append(row)
    with open('ledger.jsonl','w',encoding='utf8') as f:
        for item in ledger:print(json.dumps(item,separators=(',',':')),file=f)
    total=sum(savings.values())
    out=dict(checked_classes=len(P),roles=len(ledger),included_classes=len({x['J'] for x in ledger}),improved_classes=len(openclasses),improved_roles=sum(x['drop']>0 for x in ledger),min_histories=sum(x['ct_min'] for x in ledger),min_improved_histories=sum(hist.values()),drop=total,lower=1200826,upper=1260467-total,gap=59641-total,drop_by_site=dict(savings),min_changes_by_site=dict(hist),limiting_roles=dict(parts),red_projections=sum(x[8] for x in R.values()),literal_completions=sum(x[6] for x in C.values()),green_leaves=sum(x[3] for x in G.values()),coarse_G=sum(x[1]>1200000 for x in G.values()))
    assert total==6157 and len(openclasses)==389
    Path('summary.json').write_text(json.dumps(out,indent=2)+'\n',encoding='utf8')
    print(out)
if __name__=='__main__':produce()
