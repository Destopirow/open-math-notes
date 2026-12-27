"""Independent physical fee, every named answer, signed terminal score for the supplied native b6 strategy files."""
from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0])
import sys,os
B=Path(os.environ.get('R24','./r24'))
parents=json.loads((B/'records/next-six.json').read_bytes())['choice'];old=json.loads((R/'parent-ledger.json').read_bytes())['inc']; assert len(old)==len(parents)
def replay(f,context):
 lines=f.read_text().splitlines();data={}
 for line in lines:
  z=line.split()
  if z and z[0]=='NODE':
   dep,mask,b,a,l,h=map(int,z[1:7]);t=(dep,mask);assert t not in data;data[t]=(b,a,l,h,z[7],z[8],int(z[9]))
 assert data
 S=sorted(sum(context['cells'].values(),[]));n=len(S);root=(1<<n)-1;avail=1022^context['M'];key=(0,root);isHeld=not(key in data);held=context['action'];oldscore=next(t['afterR24ifAllClosed'] for t in old if t['n']==n);assert oldscore!=None
 if isHeld:
  v=[s.split() for s in lines if s.startswith('HELD ')][0];l,h=map(int,v[2:4]);data[key]=(6,avail,l,h,*held)
 used=set()
 def get(dep,m,b,a):
  q0=data[dep,m];used.add((dep,m));bb,aa,l,h,op,q,c=q0;assert (bb,aa)==(b,a) and l<=h
  S0=[s for i,s in enumerate(S) if m>>i&1]
  if op=='Z':p=None
  else:
   tag={'L':138,'Y':137,'R':139}.get(op,128+c);k=len(q);assert 1<=k<=9 and all(x in D for x in q)
   if op=='G':assert c==0 if k==1 else 1<=c<k
   cost=1 if a>>k&1 else 2;assert cost<=b;groups=defaultdict(int)
   for i,t in enumerate(S):
    if m>>i&1:groups[obs(op,q,c,t)]|=1<<i
   children=[]
   for y,ms in sorted(groups.items()):
    one=S[(ms&-ms).bit_length()-1];sub=get(dep+1,ms,b-cost,a&~(1<<k));children.append([one,sub])
   p=[tag,q,children]
  Sc=rec(S0,b,1022^a,p)
  assert Sc[0]==l,(n,b,q0,Sc)
  return p
 plan=get(0,root,6,avail);assert set(data)==used
 native=rec(S,6,context['M'],plan);assert native[0]==data[key][2] and len(set(S))==n
 return dict(file=f.name,n=n,b=6,M=context['M'],C=S,transcript=context['history'],prior=oldscore,freeRoot=not isHeld,plan=plan,signed=native)
sums=[]
for ctx in parents:
 n=ctx['n']
 for p in sorted(R.glob('*-'+str(n)+'.txt')):
  if p.name in {'held-27.txt','held-31.txt','held-39.txt','look-27.txt','fast-31.txt','fast6-31.txt'} and 'NODE ' in p.read_text():
   sums.append(replay(p,ctx))
 p=R/('six-'+str(n)+'.out')
 if p.is_file():sums.append(replay(p,ctx))
(R/'six-witnesses.json').write_text(json.dumps(sums,separators=(',',':'))+'\n')
print('ORIGINAL-PLAY',[(s['file'],s['prior'],s['signed']) for s in sums])
