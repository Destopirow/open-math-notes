from input import *
def main():
 A,_=entry();boards={};rows=[];pats={}
 for mode in ('native','rescue','positive'):
  p=read('inputs/A.'+mode+'.json');values=deploy(p,A,8,{8,9});print(mode,meas(values),digest(values),flush=True)
  def walk(c,p,b,u,path):
   if len(c)<2:return
   s=sum(wt(t)*values[t] for t in c);mass=sum(map(wt,c))
   if 46<=len(c) and s < (b-1)*mass and b>=3:
    key=tuple(c),b,sum(1<<(w-1)for w in range(1,10)if w not in u)
    if key not in boards:boards[key]=len(boards)
    rows.append((mode,boards[key],s));pats[boards[key]]=str(path)
   if p is None:return
   k,q,ch=p;m={reply(k,q,t):v for t,v in ch};w=len(q)
   for v,g in split(c,k,q).items():walk(g,m.get(v),b-1-(w in u),u|{w},path+[(k,q,v)])
  walk(A,p,8,{8,9},[])
 Path('work/boards').write_text(''.join(f'{i} {b} {f} {len(c)} '+' '.join(c)+'\n'for (c,b,f),i in boards.items()))
 Path('work/scores').write_text(''.join(f'{m} {i} {s}\n'for m,i,s in rows))
 Path('work/paths').write_text('\n'.join(f'{i} {x}' for i,x in pats.items())+'\n')
 for (c,b,f),i in boards.items():print(i,len(c),b,f,min(v for m,j,v in rows if j==i))
if __name__=='__main__':main()
