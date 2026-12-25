import json
P=json.load(open('parents14.json'));A=json.load(open('atlas15.json'));E=json.load(open('coverage.json'))
with open('input.txt','w') as f:
 print(len(P),len(A),len(E),file=f)
 for _,p in P: print(*p,file=f)
 for a in A: print(*a,file=f)
 for row in E: print(*row,file=f)
 for n in json.load(open('manifest.json')):
  f.write(open(n).read().strip()+'\n')
