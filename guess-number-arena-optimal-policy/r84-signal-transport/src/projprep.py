from board import *
for q,ij in [('162',[85,86]),('758',[30,33])]:
 req=[]
 for p,price in enumerate([(1,0),(2,1),(1,1),(1,2),(0,1)]):
  us=[1]*129
  for i,k in zip(ij,price):us[i]+=1000*k
  for opt in [0,1]:req.append(' '.join(map(str,[p,2,opt]+us)))
 P(f'work/proj-{q}.txt').write_text('\n'.join(req)+'\n')
