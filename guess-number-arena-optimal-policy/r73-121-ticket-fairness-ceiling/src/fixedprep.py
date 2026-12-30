from prep import *
p,C,b,u=follow(N,A,8,U,route);Z=deploy(p,C,b,u);k,q,ch=p;g=split(C,k,q);nextb=b-1-(len(q) in u);nextu=u|{len(q)};S=sum(1<<(w-1)for w in range(1,10)if w not in nextu)
for i,(v,T) in enumerate(sorted(g.items())):
 Path('work/node'+str(i)).write_text(f'{nextb} {S}\n'+''.join(f'{t} {Z[t]}\n'for t in sorted(T)))
 print(i,*v,len(T),sum(map(wt,T)),meas({t:Z[t]for t in T}))
