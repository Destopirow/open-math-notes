from prep import *
D=json.load(open(d/'work/states.json'))
for tag,(T,p,b,M) in D.items():
 (d/'work'/(tag+'.txt')).write_text(f'{len(T)} {b} {sum(1<<k for k in M)}\n'+' '.join(T)+'\n')
