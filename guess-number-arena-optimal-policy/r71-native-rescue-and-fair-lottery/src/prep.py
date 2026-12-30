from entry import *
A,T=entry(); old=read('inputs/A.r70.json'); X=deploy(old,A,8,{8,9});bad=sorted(t for t in A if X[t]<=0);I=0;packs=[]
# Identify first actual decision whose remaining board is <=20 and contains every still-unrepaired error on this branch.
def rec(p,C,b,U,path):
 global I
 if not any(t in bad for t in C):return
 if len(C)<=20:
  packs.append(dict(names=sorted(C),b=b,stock=sum(1<<(w-1) for w in range(1,10) if w not in U),path=path,old=p,score={t:X[t]for t in C}));return
 k,q,ch=p;g=split(C,k,q);tbl={reply(k,q,t):h for t,h in ch}
 for z,D in sorted(g.items()):rec(tbl.get(z),D,b-1-(len(q) in U),U|{len(q)},path+[[k,q,z]])
rec(old,A,8,{8,9},[])
Path('work/nodes.json').write_text(json.dumps(packs,separators=(',',':'))+'\n')
for i,d in enumerate(packs):
 Path(f'work/node{i}').write_text(f'{d["b"]} {d["stock"]}\n'+''.join(f'{t} {d["score"][t]}\n'for t in d['names']))
 print(i,d['path'],d['b'],d['stock'],len(d['names']),meas(d['score']))
