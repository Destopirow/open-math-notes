from prep import *
def sites(p,c,b,u,path,ss):
 if len(c)<=1:return
 if b<=3 or len(c)<=14:
  ss.append((p,c,b,u,path));return
 k,q,ch=p;g=split(c,k,q);tbl={reply(k,q,t):v for t,v in ch}
 for v,cc in sorted(g.items()):sites(tbl.get(v),sorted(cc),b-1-(len(q)in u),u|{len(q)},path+[(k,q,v)],ss)
def batch():
 _,c,b,u=follow(R,A,8,U,route[:-1]);out=[]
 for line in Path('inputs/starts').read_text().splitlines():
  rank,score,p=line.split(' ',2);p=json.loads(p);z=deploy(p,c,b,u);assert meas(z)==[int(score),375,0,0];out.append((int(score),p))
 v,p=max(out,key=lambda z:z[0]);ss=[];sites(p,c,b,u,[],ss);return v,p,c,b,u,ss
if __name__=='__main__':
 v,p,c,b,u,ss=batch()
 print('start',v,'sites',len(ss))
 for i,(t,C,B,U,path) in enumerate(ss):
  f=sum(1<<(w-1)for w in range(1,10)if w not in U);z=deploy(t,C,B,U);print(i,len(C),B,f,meas(z))
  assert len(C)<=31;Path(f'work/ref{i}').write_text(f'{B} {f}\n'+''.join(f'{a} {z[a]}\n'for a in sorted(C)))
