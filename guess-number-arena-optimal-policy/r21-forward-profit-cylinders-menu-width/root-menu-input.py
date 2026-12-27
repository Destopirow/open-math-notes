exec(open('root-curve-input.py').read().split("a=read('cylinders')")[0])
a=read('vectors')
with open('root-menu.in','w') as f:
 print(len(a),file=f)
 for k,(s,o) in sorted(a.items()):
  words=[(q, v, d) for ax,rs in s['vec'] for q,x,ct,d in rs for v in [[x[ax.index(i)] if i in ax else 0 for i in range(3)]]]
  print(k,s['j'],len(s['C']),s['B'],len(words),len(o['w'])-1,len(o['curves']),file=f)
  print(*s['C'],file=f);print(*s['e'],file=f);print(*s['A'],file=f);print(*s['b'],file=f)
  for q,v,d in words: print(*d,q,*v,file=f)
  for d in o['w'][1:]: print(*d,file=f)
  for sense,q,rows in o['curves']:
   print({'free':0,'atLeast':1,'atMost':2}[sense],q,len(rows),file=f)
   for v,ids,c in rows: print(v,len(ids),*ids,file=f)
