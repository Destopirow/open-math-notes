"""Exact named reprices only where the localized upper is insufficient."""
from pathlib import Path
import subprocess as S,hashlib,json,sys
from collections import defaultdict
from fractions import Fraction
sys.path.insert(0,str(Path(__file__).resolve().parent));from facts import obs
def run(y,T):
 W=Path('work');O=Path('output');td=W/f'scoped{y}';td.mkdir(exist_ok=True);cc=[l.split()for l in (W/f's{y}.in').read_text().splitlines()];ix={t:i for i,(t,h)in enumerate(cc)};rows=defaultdict(list);head={}
 for l in (O/f'sw{y}.txt').read_text().splitlines():
  a=l.split();k=tuple(map(int,a[1:4]))
  if a[0]=='child':rows[k].append(tuple(map(int,a[4:7])))
  else:assert a[0]=='head';head[k]=[int(a[4]),int(a[5])]
 def encode(ls):return ''.join(t+' '+h+'\n'for t,h in ls).encode()
 def maskkey(ls):
  bits=sum(1<<ix[t] for t,h in ls);return tuple(bits>>(64*i)&((1<<64)-1)for i in range(3))
 known={};mem={};records=[]
 for st in json.loads((Path('records')/'ledger.json').read_text())['stages']:
  for r,rep,n,m,v in st['kids']:known[(W/(st['id']+'-'+rep+'.in')).read_bytes()]=v
 def price(b,f):
  if (b,f)in mem:return mem[b,f]
  n=b.count(b'\n');assert n<=60;mass=sum(int(r.split()[1])for r in b.splitlines());assert mass-n<10
  p=td/hashlib.sha256(b).hexdigest()[:24];bank=p.with_suffix('.bank');p.with_suffix('.words').write_text('')
  def exe(n,args):
   with open(p.with_suffix('.log'),'ab')as e:a=S.run(['work/'+n,*map(str,args)],input=b,stdout=S.PIPE,stderr=e,check=True)
   return a.stdout.decode()
  if f==0:
   bank.write_bytes(b'');a=exe('local',[p,n+1])
  else:
   assert n>=9
   if f==1:exe('localbank',[9,bank])
   a=exe('local' if f==1 else 'local0',[p,9])
  r=[z.split(' ',4)for z in a.splitlines()];v=max(int(x[2])for x in r),max(int(x[3])for x in r);mem[b,f]=v;return v
 for (w,q,m),(orig,localized) in head.items():
  from redproof import qs
  if y==11 and m==2 and q in qs:continue
  assert w==7;g=defaultdict(list)
  for t,h in cc:g[obs(t,w,m,q)].append((t,h))
  ls=sorted(g.values(),key=maskkey);parts=[];cells=[]
  # Include exact fixed action certificates already costed in this packet or pinned R43.
  anchor={(11,3000884,7):359,(11,3065184,2):358,(20,1345213,2):308,(20,8063475,7):307}.get((y,q,m))
  for j,(vv,(n,h,v))in enumerate(zip(ls,rows[w,q,m],strict=True)):
   b=encode(vv);mass=sum(int(h)for t,h in vv);assert n==len(vv) and mass==n+h
   low=0;high=v
   if b in known:low=high=known[b];assert high<=v
   elif n==1:low=high=mass*5;assert high<=v
   cells.append(b);parts.append([vv[0][0],n,mass,v,low,high])
  assert sum(r[3]for r in parts)==localized
  def upper():return min([orig,sum(r[5] for r in parts)]+([]if anchor is None else[anchor]))
  def apply(j,f):
   v=parts[j];l,h=price(cells[j],f);v[4]=max(v[4],l);v[5]=min(v[5],h);assert v[4]<=v[5]
  if upper()>=T:
   for j,v in enumerate(parts):
    if v[4]<v[5] and v[1]<=60 and v[2]-v[1]<10:apply(j,0)
   ids=sorted(range(len(parts)),key=lambda j:Fraction(parts[j][5]-parts[j][4],parts[j][1]**2),reverse=True)
   for j in ids:
    if upper()<T:break
    v=parts[j]
    if v[4]<v[5]and 9<=v[1]<=60 and v[2]-v[1]<10:
     apply(j,1)
     if upper()>=T and v[4]<v[5]:apply(j,2)
  records.append(dict(w=w,q=q,m=m,orig=orig,anchor=anchor,upper=upper(),kids=parts));print('priced',y,w,q,m,upper(),flush=True)
 (O/('reg11.json'if y==11 else f'scoped{y}.json')).write_text(json.dumps(records,sort_keys=True,separators=(',',':'))+'\n');return records
if __name__=='__main__':run(int(sys.argv[1]),int(sys.argv[2]))
