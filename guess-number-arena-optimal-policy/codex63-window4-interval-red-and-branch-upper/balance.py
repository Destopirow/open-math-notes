from inspectb import *
def read(pre,name):
    out={}
    for row in Path(pre+name+'.txt').read_text().splitlines():
        a=row.split();j=int(a[0]);assert j not in out
        out[j]=a
    return out
def stocks():
    Z={j:w for j,w in T.items() if any(a['J']==j for a in D)}
    return Z,{int(l[0]):l[14:] for l in map(str.split,open('wide.txt'))}
def bases():
    yield from ([v['F'],v['J'],3,v['size'],v['weight'],v['lower'],v['upper'],v['new_FYLRG'],v['site'],v['address'],v['ct_min']] for v in D)
    yield from ([f,j,m,n,w,l,u,[z,*paid],sector,site,ct] for f,j,m,n,w,l,u,z,paid,sector,site,ct in json.loads(Path('wide.json').read_text()))
def combine():
    mats=[[read(p,k) for k in ('rim','grid','branch')] for p in ('','wide-')]
    for f,j,m,n,w,l,u,old,site,address,ct in bases():
        (rr,gg,ff)=mats[int(m!=3)]
        A=rr[j];B=gg[j];C=ff[j];assert int(C[1])==m
        z,y,b,r,g=old;capr=min(r,int(A[3]));capg=min(g,int(B[1])) if len(B)>2 else g
        fresh=min(z,int(C[16]));new=[fresh,y,b,capr,capg]
        e=min(u,max(new+[l]));assert max(new)>=l
        k=''.join(d for d,t in zip('FYLRG',new) if t>=e)
        stages=[min(u,max(l,z,y,b,capr,g)),min(u,max(l,z,y,b,capr,capg)),e]
        yield dict(F=f,J=j,m=m,n=n,w=w,L=l,U=u,old=old,new=new,ct=ct,site=site,address=address,limit=k,upper=e,stage=stages,gain=(u-e)*ct,gap=(e-l)*ct)
def analyze(L):
    for s in (3,4,5,6,7,0):
        a=[v for v in L if s==0 or v['m']==s]
        print('m',s,len(a),'old-gap',sum((v['U']-v['L'])*v['ct'] for v in a),'drops',[sum((v['U']-v['stage'][i])*v['ct'] for v in a) for i in range(3)],'ct',sum(v['ct'] for v in a if v['gain']),'closed',[(v['J'],v['L'])for v in a if not v['gap']][:12])
    print('remaining',collections.Counter(v['limit'] for v in L))
    for k in ('gain','gap'):
       print(k,[(z['J'],z['m'],z['ct'],z['L'],z['U'],z['upper'],z['new'],z['limit']) for z in sorted(L,key=lambda v:-v[k])[:8]])
if __name__=='__main__':analyze(list(combine()))
