from jobs import *
def tables(red='hall.txt',partial=False,prefix=''):
    a=[l.split() for l in open(prefix+'needs.txt')]
    cols=[l.split() for l in open(prefix+'column.txt')]
    rows=[l.split() for l in open(red)]
    assert len(cols)==len(a) and (partial or len(a)==len(rows))
    Z={}
    for i,(s,g,r) in enumerate(zip(a,cols,rows)):
        assert s[0]==g[0]==r[0]==str(i)
        j=int(s[1]);I=tuple(map(int,s[2].split(',')))
        n,y,l,u=map(int,g[1:5]);assert n==len(I)
        v=max(y,l,u,int(r[1]));lb=max(int(r[3]),u)
        if v==n-1:v=n-2
        assert lb<=v<=n
        Z[j,I]=(v,lb,i)
    return Z
def quote(B,Z,exactg=None,details=False):
    D={}
    for j,z in B.items():
        T=z['T'];r=z['r'];_,l,u,f,y,bl,red,g,k,h=r[:10]
        b,d,nh=layers(T);v=z['v'];p=z['p']
        upper=z['c'][3];org=upper;win=[];priority=defaultdict(int)
        def single(I,N):
            n=len(I)
            lim=n if n<=N else N-1
            if lim==n-1:lim=n-2
            return min(lim,Z.get((j,I),(n,))[0])
        for i,word,old,bill,ids in p:
            cost=0;parts=[]
            for key in ids:
                _,cheap,paid,q1,q2,stop=v[key,i]
                A=z['s'][key];E=tuple(t for t in A if t<nh)
                cash=min(paid,b*single(A,k)+d*single(E,h))
                if exactg is not None:cash=min(cash,exactg.get((j,A,i),cash))
                cost+=max(cheap,cash)
                if details:parts.append((key,len(A),cheap,cash,q1,q2))
            assert cost<=bill<=old
            org=max(org,bill)
            if cost>upper:upper=cost;win=[]
            if cost==upper and details:win.append((word,parts))
        cap=min(f,upper);left=min(u,max(l,cap,y,bl,red,g))
        D[j]=(l,u,f,cap,left,win)
    return D
def rows(D):
    for v in map(json.loads,open('roles.jsonl')):
        j=v['j'];l,u,f,cap,left,_=D[j]
        assert (l,u,f)==(v['low'],v['high'],v['before'][0])
        v.update(fresh=cap,upper=left,gain=v['ct']*(u-left))
        yield v
def stats(D):
    A=list(rows(D));chg=[v for v in A if v['gain']];done=[v for v in A if v['upper']==v['low']]
    print('gain',sum(v['gain'] for v in chg),'J',len({v['j'] for v in chg}),'roles',len(chg),'hist',sum(v['ct'] for v in chg),'done',len(done),[v['j'] for v in done][:20])
    print('known',sum(v['gain'] for v in chg if v['exact']),'unknown',sum(v['gain'] for v in chg if not v['exact']))
if __name__=='__main__':
    import sys
    B=load();Z=tables(sys.argv[1],True);D=quote(B,Z,details=True);stats(D)
    for j,x in list(D.items())[:8]:print(j,x[:5],len(x[5]),x[5][:1])
    print('Z',len(Z),sum(l==u for u,l,k in Z.values()),Counter(u-l for u,l,k in Z.values()))
