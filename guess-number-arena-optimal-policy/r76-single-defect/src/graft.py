from input import *
import argparse
def job():
 A,_=entry(); table={}
 for ln in Path('work/boards').read_text().splitlines():
  i,b,f,n,*c=ln.split()
  file=Path('cert/patch-'+i+'.json')
  if file.exists():table[(tuple(c),int(b),int(f))]=int(i),json.loads(file.read_text())
 for mode in ('native','rescue','positive'):
  base=read(f'inputs/A.{mode}.json')
  def visit(c,p,b,u,path):
   ids=[]
   if p:
    k,q,ch=p;d=split(c,k,q);h={reply(k,q,t):v for t,v in ch};p=[k,q,[]]
    for v,g in d.items():
     t,kk=visit(g,h.get(v),b-1-(len(q) in u),u|{len(q)},path+[(k,q,v)])
     if t is not None:p[2].append([min(g),t])
     ids+=kk
   key=(tuple(c),b,sum(1<<(w-1) for w in range(1,10) if w not in u))
   if key in table:
    id,r=table[key];z=deploy(r,c,b,u);s=deploy(p,c,b,u);a,bb=meas(s)[0],meas(z)[0]
    assert min(z.values())>=1
    if bb>a:return r,[(id,len(c),a,bb,digest(z),path)]
   return p,ids
  new,ids=visit(A,base,8,{8,9},[]);old=deploy(base,A,8,{8,9});newz=deploy(new,A,8,{8,9});print(mode,meas(old),'=>',meas(newz),digest(newz),'delta hist',sorted(Counter(newz[t]-old[t]for t in A).items()))
  for v in ids:print(' ',v)
  assert sum(bb-a for _,_,a,bb,_,_ in ids)==meas(newz)[0]-meas(old)[0]
  wr(f'work/A.{mode}.new.json',new)
if __name__=='__main__':job()
