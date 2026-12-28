from pathlib import Path
import sys,json,subprocess as S,hashlib,collections,concurrent.futures as CF,os
sys.path.insert(0,'src');from facts import obs
cc=[(n,int(h))for n,h in (x.split()for x in open('work/s20.in'))]
W=Path('work/witness');W.mkdir(exist_ok=True);O=Path('output')
def work(k):
 w,q,m=k;gs=collections.defaultdict(list)
 for s,h in cc:gs[obs(s,w,m,q)].append((s,h))
 def job(sh):
  g=list(sh);b=''.join(f'{s} {h}\n'for s,h in g).encode();p=W/hashlib.sha256(b).hexdigest()[:24];bk=p.with_suffix('.bank');f=p.with_suffix('.menu')
  def run(n,args,out):
   with open(out,'wb')as o,open(str(out)+'.log','wb')as e:S.run(['work/'+n,*map(str,args)],input=b,stdout=o,stderr=e,check=True)
  if not f.exists():
   p.with_suffix('.in').write_bytes(b);p.with_suffix('.words').write_text('')
   if len(g)>=9:
    t=9;run('localbank',[t,bk],p.with_suffix('.banklog'))
   else:t=len(g)+1;bk.write_bytes(b'')
   run('menu',[p,t],f)
  opts={}
  for x in f.read_text().splitlines():
   _,c,l,u,P=x.split(' ',4);opts[int(c)]=[int(l),int(u),json.loads(P)]
  assert sorted(opts)==[1,2,3,4,5] and all(l<=u for l,u,_ in opts.values())
  return dict(first=g[0][0],n=len(g),mass=sum(h for _,h in g),choices=opts)
 with CF.ThreadPoolExecutor(int(os.getenv('WITJOBS',2)))as pool:kids=list(pool.map(job,gs.values()))
 plan=[137+m if m<=2 else (128 if w==1 else 126+m),str(q).zfill(w),[]];rows=[]
 for x in kids:
  c=max(x['choices'],key=lambda c:x['choices'][c][0]);p=x['choices'][c][2]
  if p:plan[2].append([x['first'],p])
  rows.append([x['first'],x['n'],x['mass'],max(z[0]for z in x['choices'].values()),max(z[1]for z in x['choices'].values())])
 tag=f'{w}-{q}-{m}';(O/(tag+'.plan')).write_text(json.dumps(plan,separators=(',',':'))+'\n')
 (O/(tag+'.menu')).write_text(json.dumps(kids,separators=(',',':'))+'\n')
 print(tag,'LoHi=',[sum(x[-2+i]for x in rows)for i in (0,1)],rows,flush=True)
if __name__=='__main__':
 for arg in sys.argv[1:]:work(tuple(map(int,arg.split('-'))))
