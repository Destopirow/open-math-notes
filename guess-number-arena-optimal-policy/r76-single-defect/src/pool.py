from input import *
pool=set()
def go(p):
 if p:
  k,q,ch=p;pool.add((k,q))
  for _,d in ch:go(d)
for mode in ('positive','native','rescue'):go(read('inputs/A.'+mode+'.json'))
for k,q in sorted(pool):print(k,q)
