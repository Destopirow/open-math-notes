from input import *
A,_=entry();p,C,b,u=follow(read('inputs/A.native.json'),A,8,{8,9},route);v=deploy(p,C,b,u)
assert (len(C),b,u,meas(v))==(129,5,{4,6,7,8,9},[186,126,0,3])
f=Path('work/parent4');f.write_text('5 23\n'+''.join(f'{t} {v[t]}\n'for t in C));assert hashlib.sha256(f.read_bytes()).hexdigest()=='6ec80f5c848d9a7956a2416e96224936ceed15dd7c2ab658e8491a24467250ff'
