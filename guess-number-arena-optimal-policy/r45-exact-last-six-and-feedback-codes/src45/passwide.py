"""Prove/exclude optimal first partitions at the actual 311 gate. An early-exit bound is not an exact action value."""
from pathlib import Path
import json,sys,subprocess as S,collections,hashlib
sys.path.insert(0,'src');from facts import obs
W=Path('work');O=Path('output')
def solve():
 tab={};c=[(s,int(h))for s,h in(z.split()for z in (W/'s20.in').read_text().splitlines())];anc={a['q']:a['upper']for a in json.loads(Path('records/scoped20.json').read_text())};anc.update({1345213:308,7345134:310,6345125:311})
 probe=Path('work/tie');probe.mkdir(exist_ok=True)
 assert (O/'r45-seven.txt').read_text().splitlines()[-1].startswith('final 309 rows 16472 ')
 wanted={int(a[2]):int(a[5]) for l in (O/'r45-seven.txt').read_text().splitlines()if len(a:=l.split())==6 and a[0]=='repriced' and int(a[5])>=311 and int(a[3])==2};assert len(wanted)==sum(1 for l in (O/'r45-seven.txt').read_text().splitlines()if len(a:=l.split())==6 and a[0]=='repriced'and int(a[5])>=311)
 cells=[];mapped={}
 for q,u in wanted.items():
  if q in anc:continue
  gs=collections.defaultdict(list)
  for i,(t,h)in enumerate(c):gs[obs(t,7,2,q)].append(i)
  for ix in gs.values():
   name=tuple(ix)
   if name not in mapped:mapped[name]=len(cells)+1;cells.append(ix)
  tab[q]=[mapped[tuple(ix)]for ix in gs.values()]
 p=probe/'masks.in';p.write_text(''.join(' '.join(map(str,[i+1]+[sum(1<<(j%64)for j in ix if j//64==k)for k in range(3)]))+'\n'for i,ix in enumerate(cells)))
 with open(W/'s20.in','rb')as f,open(probe/'broad.txt','wb')as o,open(probe/'broad.log','wb')as e:S.run([str(W/'unionupper'),W/'rank20.txt','20','0',p],stdin=f,stdout=o,stderr=e,check=True)
 bounds={i:u for i,n,h,u in [list(map(int,l.split()))for l in (probe/'broad.txt').read_text().splitlines()]}
 def refine(ix,u,goal,path):
  data=''.join(f'{c[j][0]} {c[j][1]}\n'for j in ix).encode();n=len(ix);mass=sum(c[j][1]for j in ix);floor=max(0,goal)
  if n==1:return 5*mass,'terminal'
  if n>60 or mass-n>=10:return u,'wide'
  path.with_suffix('.words').write_text('');bk=path.with_suffix('.bank');bk.write_bytes(b'');path.with_suffix('.in').write_bytes(data)
  def run(n,*args):
   with open(str(path)+'.log','ab')as e:return S.run(['work/'+n,*map(str,args)],input=data,stdout=S.PIPE,stderr=e,check=True).stdout.decode()
  v=max(int(s.split(' ',4)[3])for s in run('local',path,n+1).splitlines());v=min(u,v)
  if v<=floor or n<9:return v,'local'
  run('localbank',9,bk)
  for depth in (5,4):
   x=run('probe',bk,floor,depth).split();v=min(v,int(x[1]));assert x[0]=='upper'
   if v<=floor:break
  return v,'probed'
 out=[]
 for q,orig in wanted.items():
  if q in anc:
   out.append(dict(q=q,orig=orig,upper=anc[q],reason='fixed H or R44 ceiling'));continue
  idx=tab[q];z=[bounds[i]for i in idx];rows=[[cells[i-1][0],len(cells[i-1]),sum(c[j][1]for j in cells[i-1]),v,v,'broad']for i,v in zip(idx,z)]
  for j in sorted(range(len(rows)),key=lambda j:-rows[j][1]):
   if sum(z)<=310:break
   path=probe/(str(q)+'-'+str(idx[j]));z[j],why=refine(cells[idx[j]-1],z[j],310-(sum(z)-z[j]),path);rows[j][-2:]=[z[j],why]
  out.append(dict(q=q,orig=orig,upper=min(orig,sum(z)),cells=rows))
  print('wide',q,min(orig,sum(z)),flush=True)
 (O/'ties-wide.json').write_text(json.dumps(out,sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__':solve()
