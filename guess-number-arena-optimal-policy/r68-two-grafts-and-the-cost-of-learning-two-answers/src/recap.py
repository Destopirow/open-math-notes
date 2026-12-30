from entry import *
IX=[(0,1),(1,1),(0,0),(0,2),(0,3),(1,0),(1,2),(1,3),(2,0),(2,1),(2,2),(3,1)]
V=[245,220,83,124,15,74,99,15,15,122,37,30]
def run():
 T=(D/'inputs/names.txt').read_text().split(); G=split(T,131,'842452');signed=read('work/signed.json')
 it=signed['alt-fixed']['arms'];assert len(it)==12 and [a[3] for a in sorted(it,key=lambda x:IX.index(tuple(x[0])))]==[234]+V[1:]
 for i,answer in enumerate(IX):
  S=G[answer];W=sum(map(wt,S));H=W-len(S)
  if i in (4,7,8):assert len(S)==W==3 and V[i]==5*W;continue
  p=(D/f'work/proof{i}').read_text().splitlines();assert len(p)==6 and max(int(l.split()[5])for l in p[1:])<=V[i]
  if i in (5,10,11):assert 4*W<=V[i];continue
  if i not in (0,1,2,3,6,9):raise AssertionError(i)
  bound=256 if i==0 else V[i];A=[];seen=set()
  for l in (D/f'work/exception{i}').read_text().splitlines():
   z=l.split();g,w,r=map(int,z[:3]);assert g==i and (w,r)not in seen;seen.add((w,r));d=dict(zip(z[3::2],z[4::2]))if 'arg'not in z else {}
   if d:
    ar=int(d['algebraicArity']);A.append(ar);assert 3*W+(W if ar>=len(S)else ar-1+min(H,ar-1))<=bound
   else:
    get=lambda k:int(z[z.index(k)+1]);idx=z.index('arg');c,q=int(z[idx+1]),z[idx+2]
    assert len(q)==w and q.isdigit()
    RR=split(S,139 if r else 128+c,q);sg=sum(wt(a[0])for a in RR.values()if len(a)==1)
    assert sg==get('maxSingletonOnExceptions') and len(RR)<=get('exceptionArity')
    assert get('paidUpper')<=bound and get('words')<=get('draws') and get('lowArity')<get('thresholdColors')
    A.append(max(get('exceptionArity'),get('lowArity')))
  assert len(seen)==8 and 3*W+9+H<=bound
  if i==0:
   assert max(A)==20 and all(len(t)in (7,9) for t in S) and H==6
   assert all(set(t)==set('012345678')for t in S if len(t)==9)
   best=[0,0]
   for r in (0,1):
    for w in range(6,10):
     lines=(D/f'work/single{r}{w}').read_text().splitlines();assert len(lines)==(1 if r else w-1)
     for j,l in enumerate(lines):
      z=l.split();c=int(z[6]);assert(int(z[1]),int(z[3]),c)==(0,w,0 if r else j+1)
      v=int(z[12]);q=z[14];hist=dict(map(lambda x:map(int,x.split(':')),z[16:]));assert sum(hist.values())==int(z[10])==10**w and max(hist)==v
      R=split(S,139 if r else 128+c,q);assert v==sum(wt(a[0])for a in R.values()if len(a)==1);best[r]=max(best[r],v)
   assert best==[10,11] and 3*W+max(2*H,8+H,*best)==245
 assert sum(V[1:])==834 and V[0]+834==1079
 print('G842452 [1068,1079], all other rows exact',V[1:],'whole [22042,22053]; G4046 new lower 1079.')
if __name__=='__main__':run()
