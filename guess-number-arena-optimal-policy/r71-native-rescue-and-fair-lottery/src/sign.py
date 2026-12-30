from fractions import Fraction
from graft import *
d=D0[4];C=d['names'];U=used(d);o=d['score'];bad4=[t for t in C if o[t]==0]
assert (len(C),meas(o),d['b'],U)==(19,[19,16,0,3],3,{4,6,7,8,9})
for i in (0,1):
 d1=D0[i];old1=d1['score']; vals={}
 for line in Path(f'cert/f{i}').read_text().splitlines():
  _,f,ideal,loss,score,tr=line.split(' ',5);f,ideal,loss,score=map(int,(f,ideal,loss,score))
  assert (f,ideal)not in vals
  if not ideal:
   z=deploy(json.loads(tr),d1['names'],4,{w for w in range(1,10)if not f&(1<<(w-1))});assert min(z.values())>=1 and meas(z)[0]==score and sum(wt(t)*max(0,old1[t]-v)for t,v in z.items())==loss
  vals[f,ideal]=(loss,score)
 assert all(vals[f,0]==vals[f,1]==v for f,v in [(3,(5,20)),(7,(4,21)),(11,(3,22)),(15,(1,23))])
 print('twin',i,'actual',d1['stock'],'(min-collateral,max-score)',[vals[f,0]for f in (3,7,11,15)])
tr=str.maketrans('0658','6580');assert {t.translate(tr):v for t,v in D0[0]['score'].items()}==D0[1]['score']
cov=Path('cert/coverage.log').read_text().splitlines();n,val,cc=cov[0].split(' ',2);assert cov[1]=='fresh 16 19';assert meas(deploy(json.loads(cc),C,3,U))==[19,16,0,3]
print('late charged arity <=17; fresh maximum=(16 covered,19 signed); native signed max 19')
C7=None
for line in Path('cert/lottery.log').read_text().splitlines():
 m,s,n,tr=line.split(' ',3);m,s,n=map(int,(m,s,n));z=deploy(json.loads(tr),C,3,U);assert meas(z)==[s,n,0,len(C)-n]
 assert all(z[t]>0 for j,t in enumerate(bad4)if m>>j&1);assert s==(19 if m<2 else 18)
 if m==7:C7=json.loads(tr)
assert C7 is not None
diag=Path('cert/deadline2.log').read_text().splitlines();assert [int(l.split()[-1])for l in diag]==[17,16,16];assert [l.split()[0]for l in diag]==bad4
q=bind(read('cert/A.rescue.json'),d['path'],C7); R=deploy(read('cert/A.rescue.json'),A,8,{8,9});Y=deploy(q,A,8,{8,9});assert meas(R)==[22062,7326,0,3]and meas(Y)==[22061,7326,0,3]
assert all(R[t]==Y[t]for t in A if t not in C);assert min(R[t]+Y[t]for t in A)==1;assert min(min(R.values()),min(Y.values()))==0
Path('cert/A.mixed-ticket.json').write_text(json.dumps(q,separators=(',',':'))+'\n')
print('two tickets',meas(R),meas(Y),'uniform floor 1/2; local affine score 19-p and full fixed-exterior score 22062-p, 0<=p<=1/2')
print('R71 native numerator 15465868; upper 21318993; B6 fixed-four unchanged [1201104,1244489], never added.')
