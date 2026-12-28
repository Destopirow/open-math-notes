"""Checks completeness counts, threshold accounting, sign bridge on retained full-width representations."""
import json,pathlib as P,struct,hashlib
import runpy
from contextlib import redirect_stdout
import io
with redirect_stdout(io.StringIO()):sg=runpy.run_path('src/sign.py')
obs=sg['obs'];W=P.Path('work');J=lambda p:json.loads(p.read_text())
def parse(p):return [s.split() for s in (W/p).read_text().splitlines()]
def rows(p,k):return [s for s in parse(p)if s[0]==k]
def literal(k,q,C):
 d={};return bytes(d.setdefault(obs(k,q,t),len(d))for t in C)
def sample(path,c,k,w):
 raw=path.read_bytes();size=8+len(c);assert len(raw)%size==0;n=len(raw)//size
 for idx in sorted(set([0,n//4,n//2,3*n//4,n-1])) if n else ():
  at=idx*size;q,m=struct.unpack_from('<ii',raw,at);q=str(q).zfill(w)
  assert raw[at+8:at+size]==literal(139 if k=='r'else 126+m,q,c),(path,idx)
 return n
out={}
for y in (11,20):
 C=J(W/f's{y}.json')['C'];th,t0=(356,380)if y==11 else (305,330);diam=max(max(len(a),len(b))-obs(138,a,b)[0] for a in C for b in C);yrank=len({''.join(sorted(t))for t in C});assert yrank<=8 and diam+1<=8
 bounds=next(z for z in J(P.Path('inputs/bounds.json'))if z['y']==y)
 for z in bounds['paid'].values():assert max(z['yellowCap'],z['lcsCap'])<th
 boot=dict((int(a),int(b))for a,b in parse(f'boot{y}.txt'));assert max(boot.values())==(18 if y==11 else 20) and set(boot)==set(range(1,10))
 size=0;gate={};nrows={};famCounts={'p':0,'gp':0,'b':0,'z':0}
 for w in (5,6,7,8,9):
  for fam in ('b','z')+(()if w==7 else ('p','gp')):
   g=f'{fam}{y}-{w}';r0=(fam in ('b','p'));log=g+'.out';p=sample(W/(g+'.bin'),C,'r'if r0 else'g',w);nrows[g]=p
   s=rows(log,'sum'if r0 else'green')[0];assert int(s[3]if r0 else s[2])==10**w and int(s[4]if r0 else s[3])==p
   assert sum(int(v[2]) for v in rows(log,'cap'))==10**w*(1 if r0 else w-1)
   if r0:assert sum(int(v[2])for v in rows(log,'rank'))==10**w
   famCounts[fam]+=p
   if fam in ('p','gp'):size+=p
 br=parse(f'bridge{y}.out')[0];assert list(map(int,br[3::2]))==[famCounts[k]for k in ('p','gp','b','z')]
 for w in (1,2,3,4,7):
  g=f'g{y}-{w}.out';assert [int(v[3])for v in rows(g,'lane')]==[10**w]*3+[max(1,w-1)*10**w]
  mn,n=map(int,rows(g,'gate')[0][1:]);rg=rows(g,'candidate');assert mn==t0 and len(rg)==n and all(int(v[-1])>=t0 for v in rg)
  gate[w]=n
 p=rows(f'project{y}.out','summary')[0];assert [int(p[k])for k in [2,4,6,8,10,12]]==[th,(13223 if y==11 else 93271),th-1,th-1,(14842 if y==11 else 57357),0]
 f=f'fresh{y}.out';surv=[tuple(map(int,row[1:]))for row in rows(f,'survivor')];end=rows(f,'end');assert len(end)==5
 for row in end:
  w=int(row[1]);assert int(row[5])==gate[w]and int(row[9])==sum(s[0]==w for s in surv)
 rr=[tuple(map(int,v[1:]))for v in rows(f'res{y}.out','repriced')];assert sorted((w,q,m,u)for w,q,m,shape,u in surv)==sorted((w,q,m,u) for w,q,m,u,up in rr)
 hi=max([t0-1]+[z[4]for z in rr]);v=rows(f'res{y}.out','final')[0];assert (int(v[3]),int(v[5]))==(len(rr),hi);assert hi==(393 if y==11 else 331)
 refined=[tuple(map(int,v[1:]))for v in rows(f'short{y}.out','short')];assert sorted((w,q,m,u)for w,q,m,shape,u in surv if w!=7)==sorted((w,q,m,u)for w,q,m,u,z in refined)
 short={(w,q,m):z for w,q,m,u,z in refined};high7,nshort=(int(a)for a in rows(f'short{y}.out','named7')[0][1::2]);assert (high7,nshort)==((75849,20)if y==11 else(82111,5))
 relaxed=hi;hi=max([t0-1]+[min(z,short.get((w,q,m),z))for w,q,m,u,z in rr]);assert hi==t0-1
 out[y]=dict(gate=gate,freshResiduals=len(rr),whole=[358 if y==11 else 305,hi],physicalRankUpper=boot,firstResidualUpper=relaxed,width7NamedAboveSix=high7,shortRepriced=nshort,paidAtMost=th-1,namedPaid=int(p[4]),redGreenBeforeDedup=size,rank=[yrank,diam+1],bankRows=nrows)
# For both full LCS joins, check **every** emitted paid class against independent physical observation.
for key,num in [('h11-206518437',203),('h20-806147523',14883)]:
 C=J(W/(key+'.json'))['C'];raw=(W/(key+'-exact.bank')).read_bytes();size=12+len(C);assert len(raw)==size*num
 uniq=set()
 for at in range(0,len(raw),size):
  w,m,q=struct.unpack_from('<iii',raw,at);v=raw[at+12:at+size];assert v not in uniq;uniq.add(v)
  assert literal(137+m if m<=2 else 126+m,str(q).zfill(w),C)==v
 for v in rows(key+'.seam','seam'):assert int(v[2])*int(v[3])==int(v[4]) and int(v[5])==int(v[7])==10**int(v[1])
 out[key]={'classes':num}
print(json.dumps(out,separators=(',',':')))
