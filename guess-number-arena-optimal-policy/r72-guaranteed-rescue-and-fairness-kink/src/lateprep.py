from prep import *
late={2:[(133,'8016513',(1,0)),(131,'386264',(1,0)),(130,'1368',(1,1)),(139,'36458',(0,0,0,1))],5:[(133,'8016513',(1,1)),(131,'815164',(0,1)),(131,'6081',(0,0)),(139,'84361',(0,0,1,2))]}
if __name__=='__main__':
 for i,path in late.items():
  p,c,b,u=follow(N,A,8,U,path);z=deploy(p,c,b,u);assert all(wt(t)==1 for t in c);s=sum(1<<(w-1)for w in range(1,10)if w not in u);print(i,len(c),b,s,meas(z))
  Path(f'work/late{i}').write_text(f'{b} {s}\n'+''.join(f'{t} {z[t]}\n'for t in c))
