from input import *
A,_=entry();p,C,b,U=follow(read('inputs/A.native.json'),A,8,{8,9},route[:2]);k,q,_=route[2];assert p[:2]==[k,q] and (len(C),b,U)==(375,6,{6,7,8,9})
maps={reply(k,q,t):s for t,s in p[2]};f=open('work/boards','w');g=open('work/scores','w');out=[]
for i,(r,c) in enumerate(sorted(split(C,k,q).items())):
 V=deploy(maps.get(r),c,5,U|{4});z=meas(V);f.write(f'{i} 5 23 {len(c)} '+' '.join(c)+'\n');g.write(f'native {i} {z[0]}\n');out.append([i,r,len(c),z]);print(out[-1])
wr('work/sites.json',out)
