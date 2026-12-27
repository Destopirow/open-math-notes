"""Reprice two competing openers on each small seven-coin parent; conditional upper only."""
from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);read=lambda f:json.loads(f.read_bytes())
import os,sys,re
B=Path(os.environ.get('R25','guess-audit-relay5/r25'));alts='--primary-only' not in sys.argv
S=read(R/'branches.json');book={a:v for a,_,v,_ in read(R/'repair-ledger.json')};caprows=[];group=defaultdict(lambda:[0,0]);N6=read(B/'records/six-witnesses.json')
for z in S:
 j=z['j'];C=z['C'];W=z['W'];n=len(C);M=z['M'];lo=book[j];assert W==sum(map(weight,C)) and all(weight(t) in [1,2] for t in C)
 h=max(map(weight,C));stop=max(0,7*h-W);upper=max(stop,5*W);paid=4*W;proven={};fresh=upper
 differentY=set(''.join(sorted(t)) for t in C);rho=len(differentY)
 if j in [1011,1034]:
  V=(134,142) if j==1011 else (130,130);nref=39 if j==1011 else 31
  assert lo==V[0] and sorted((B/f'six-{nref}.txt').read_text().splitlines()[1].split())==C
  assert any(s['signed'][0]==lo and s['C']==C and s['M']==M for s in N6)
  upper=V[1];proven={'R25-global':nref}
 elif lo<upper:
  f=R/f'cap-{j}.txt';lines=f.read_text().splitlines();K=[k for k in range(1,10) if not ((M>>k)&1)]
  banks={int(s.split()[1]):list(map(int,s.split()[2:])) for s in lines if s.startswith('BANK ')}
  assert set(K)==set(banks) and all(banks[k][0]==10**k*(3+max(1,k-1)) for k in K)
  header=[s for s in lines if s.startswith('INDEPENDENT ')][0].split();thr=int(header[3]);live=sum(q[1]for q in banks.values());levels=[]
  for s in lines:
   if not s.startswith('HORIZON '):continue
   a=s.split();lvl,inp,above,mx=int(a[1]),int(a[3]),int(a[5]),int(a[7]);assert inp==live and lvl==len(levels);live=above;fresh=max(min(fresh,thr),mx);levels.append([inp,above,mx])
  assert levels;proven={'freshUpper':fresh,'levels':levels,'threshold':thr,'paidBasic':paid}
  if paid>lo:
   # All used green widths here have length >=2, width nine is spent, and each suffix column has a zero-incidence digit.
   assert M>>9&1 and not(M>>1&1)
   missing=[''.join(d for d in D if all(i>=len(t) or t[i]!=d for t in C)) for i in range(9)];assert all(missing)
   ops={};raw=0
   for o,cuts in [('G',range(1,9)),('R',range(10))]:
    cnt=0;iso=rank=0;ha=defaultdict(int);hb=defaultdict(int);rb=ib=cb=0
    for c in cuts:
     a=read(R/f'paidiso-{o}-{c}-{j}.json');assert a['op']==o and a['cs']==c and sum(x or 0 for x in a['hist'])==a['raw']
     assert max(i for i,x in enumerate(a['hist']) if x)==a['max'];cnt+=a['raw'];iso=max(iso,a['max']);rank=max(rank,a['rankHi'])
     for i,value in enumerate(a['hist']):ha[i]+=value or 0
     if alts:
      b=read(R/f'paidisoalt-{o}-{c}-{j}.json')
      cb+=b['raw'];rb=max(rb,b['rankHi']);ib=max(ib,b['max'])
      for i,value in enumerate(b['hist']):hb[i]+=value or 0
      if o=='G':
       for prop in ['hist','rankHi','max','raw']:assert a[prop]==b[prop],(j,o,c,prop)
    if alts:assert (dict(ha),rank,iso,cnt)==(dict(hb),rb,ib,cb),(j,o,'all physical split buckets together')
    assert cnt==(8*10**9 if o=='G' else 10**9);raw+=cnt;ops[o]=[rank,iso,cnt]
   def rankMass(r):return W if r>=n else min(W,r-1+min(r-1,W-n))
   Y=sum(weight(t) for t in C if sum(''.join(sorted(v))==''.join(sorted(t)) for v in C)==1)
   L=rankMass(10);iso=max(ops['G'][1],ops['R'][1],Y,L)
   paid=min(paid,3*W+iso);proven.update(raw=raw,modes=ops,Ysupport=rho,Yisol=Y,Lupper=L,paidUpper=paid,zeroColumns=missing)
  upper=max(stop,paid,fresh)
 assert lo<=upper
 group[z['f']][0]+=lo;group[z['f']][1]+=upper;caprows.append(dict(j=j,source=z['f'],n=n,W=W,lo=lo,upper=upper,proof=proven))
assert group['free7-129.json']==[562,562] and group['held7-129.json']==[542,550]
assert group['free7-133.json']==group['held7-133.json']==[583,583]
out=dict(paired=group,oppositeChecked=alts,numeric=caprows,relationship='V(G8460030,c6 | 129,M832,b7) = 408 + V(39,M960,b6)')
(R/'paired-openers.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('PAIRED',dict(group),'seams',alts)
