from prep import *
s= json.loads((d/'work/states.json').read_text())['split0']
T,p,b,M=s;assert len(T)==77 and set(M)=={4,6,7,8,9} and b==5 and all(len(t)==9 and set(t)==set('012345678')for t in T)
(d/'work/z.txt').write_text(f'77 5 976\n'+' '.join(T)+'\n');order={}
def visit(p):
 if p:
  order[tuple(p[:2])]=True
  for t,q in p[2]:visit(q)
visit(p);assert (d/'inputs/started.bank').read_text()==''.join(f'{k} {q}\n'for k,q in order)
