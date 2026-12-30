from input import *
def main():
 A,_=entry();table={}
 for line in Path('work/little').read_text().splitlines():
  i,b,f,n,*c=line.split()
  file=Path('work/patch-'+i+'.json')
  for path in (file,Path('work/extra')/file.name):
   if path.exists():table.setdefault((tuple(c),int(b),int(f)),[]).append((json.loads(path.read_text()),int(i)))
 for mode in ('native','rescue','guaranteed'):
  base=read('inputs/A.'+mode+'.json')
  def visit(C,p,b,u,path):
   kq=p[:2]if p else None
   if p:
    k,q,cs=p;g=split(C,k,q);m={reply(k,q,t):s for t,s in cs};p=[k,q,[]];ids=[]
    for v,gp in g.items():
     out,chk=visit(gp,m.get(v),b-1-(len(q)in u),u|{len(q)},path+[(k,q,v)])
     if out is not None:p[2].append([min(gp),out])
     ids+=chk
   else:ids=[]
   key=tuple(C),b,sum(1<<(w-1)for w in range(1,10)if w not in u)
   if key in table:
    old=deploy(p,C,b,u);os=meas(old)[0];best=(0,None,0,None)
    for cand,id in table[key]:
     v=deploy(cand,C,b,u);inc=meas(v)[0]-os;assert min(v.values())>=1
     if inc>best[0]:best=inc,cand,id,digest(v)
    inc,cand,id,dig=best
    if inc>0:return cand,[(id,inc,len(C),str(path),dig)]
   return p,ids
  full,ids=visit(A,base,8,{8,9},[]);old=deploy(base,A,8,{8,9});new=deploy(full,A,8,{8,9});diff=Counter(new[t]-old[t]for t in A)
  print(mode,meas(old),'=>',meas(new),'digest',digest(new),'delta histogram',sorted(diff.items()))
  print('accepted',ids);assert sum(x[1]for x in ids)==meas(new)[0]-meas(old)[0]
  wr('work/A.'+mode+'.new.json',full)
if __name__=='__main__':main()
