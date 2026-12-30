import hashlib,json
from importlib.util import spec_from_file_location,module_from_spec
from pathlib import Path as P
sp=spec_from_file_location('site375',P(__file__).with_name('site.py'));B=module_from_spec(sp);sp.loader.exec_module(B)
for l in P('PINS.tsv').read_text().splitlines():
 p,ref,sha,path=l.split('\t');x=P(p).read_bytes();assert hashlib.sha1(b'blob '+str(len(x)).encode()+b'\0'+x).hexdigest()==sha
g=B.makeboard();h=B.split('G 4860 2',g)[0,1];assert h==[l.split()[0]for l in P('pins/parent4').read_text().splitlines()[1:]]
H=B.split('R 25046',h)[B.lab('R 25046',h[0])];s=B.split('G 02 1',H)[B.lab('G 02 1',h[0])];assert len(s)==12 and s==h[:12]
t=P('pins/refined-25046-0.tsv').read_text().split();assert t[0]=='4095'and t[1]=='1'and t[4]=='7'
E=set()
for k,q in zip(t[5::2],t[6::2]):
 d=B.split(B.act(int(k),q),s);pair=[gg for gg in d.values()if len(gg)>1];assert len(pair)==1 and len(pair[0])==2;E.add(tuple(pair[0]))
assert E==set(map(tuple,json.loads(P('cert/frontier.json').read_text())['edges']))
c=P('cert/screen.log').read_text().splitlines();assert len(c)==32 and sum(l.startswith('clean 5')for l in c)==31 and set(l.split()[4]for l in c)=={'1'} and sum(l.startswith('clean 5')and l.endswith('9 0') for l in c)==16
rs=P('cert/transport.tsv').read_text().splitlines();assert [l for l in rs if l.startswith('refine ')]==['refine 5 139 25046 5 0']
for s in rs:
 if s.startswith('cost 4'):
  _,sw,ms,v,no,cmd,raw,nr,cmd2=s.split();assert int(v)==(47 if int(ms)else 0) and int(raw)==(45 if int(ms)else 0)and no==nr=='1' and cmd==cmd2=='139:25046'
bs=[l.split() for l in P('cert/global.tsv').read_text().splitlines()];req=[0,1,2,4,8,16,32,64,127]
for e in req:
 s=[v for v in bs if v[:2]==['survivor',str(e)]];assert len(s)==1 and s[0][2:6]==['130','4860','138','47'if e else'0']
 v=[v for v in bs if v[:2]==['summary',str(e)]][0];assert v[2:5]==(['7','1','185']if e else['2','1','138'])
assert [s.split()[-1]for s in P('cert/global.log').read_text().splitlines()]==list(map(str,[14,239,2297,24360,216414]))
true={};n=0
for r in P('cert/capacity.tsv').read_text().splitlines():
 _,k,q,l,ns,lo,hi,ka,qa,cf,_,_,L,U=r.split();assert L==U and lo==hi and int(lo)==int(L)
 a=B.act(int(k),q);z=B.split(a,H);size=int(ns)
 def rcode(x):
  if a.startswith('L'):return x[0]
  assert a=='R 514';return {(0,0):0,(0,1):1,(1,2):2}[x]
 gl=next(gs for label,gs in z.items()if rcode(label)==int(l));assert size==len(gl) and len(B.split(B.act(int(ka),qa),gl))==int(lo)
 true[a]=true.get(a,0)+int(L);n+=1
assert true=={'L 187':35,'L 314':30,'L 413':29,'R 514':35}and n==12
print('8 source blobs; actual gate reconstructed; seven literal witness pairs; exhaustive gate/delay/capacity identities verified.')
# The base (no extra edge) lower: literal R85 signed suffix within H, untouched positive R77 exterior.
old=B.pay(json.loads(P('pins/parent375.json').read_text()),g,6,{6,7,8,9});rt=json.loads(P('pins/fixed-tickets.json').read_text())['2'][0]['tree']
score=good=bad=0
for t in g:
 if t not in h:y=old[t]
 else:
  tr=rt;u={4,6,7,8,9};b=5
  while len(tr)>1:
   a,e=tr;wl=len(a.split()[1]);b=max(0,b-1-(wl in u));u=u|{wl};tr=dict((tuple(z),v)for z,v in e)[B.lab(a,t)]
  y=b if tr[0]=='S '+t else -1
 good+=int(y>0);bad+=int(y<0);score+=B.w(t)*y
assert (good,bad)==(374,1)
print('unchanged base transducer: 374 positive, one wrong on 375; exhibited weighted score',score)
